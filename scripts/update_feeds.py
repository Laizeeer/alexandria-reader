"""Read explicitly configured public RSS/Atom feeds. Store metadata only."""
import json, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path
from datetime import datetime, timezone
from urllib.parse import urlsplit, urljoin
ROOT = Path(__file__).resolve().parents[1]

def https(url):
    p=urlsplit(url)
    return p.scheme=='https' and bool(p.hostname) and not p.username and not p.password

def read_feed(url):
    if not https(url): raise ValueError('HTTPS required')
    req=urllib.request.Request(url,headers={'User-Agent':'AlexandriaReader/2.0 (RSS metadata only)','Accept':'application/rss+xml,application/atom+xml,application/xml,text/xml'})
    with urllib.request.urlopen(req,timeout=20) as response:
        if not https(response.geturl()): raise ValueError('HTTPS required')
        data=response.read(2_000_001)
    if len(data)>2_000_000: raise ValueError('Feed too large')
    return data

def parse(data, feed):
    if b'<!DOCTYPE' in data.upper() or b'<!ENTITY' in data.upper(): raise ValueError('DTD unsupported')
    root=ET.fromstring(data)
    for el in root.iter(): el.tag=el.tag.rsplit('}',1)[-1]
    items=[]
    for item in root.findall('.//item')+root.findall('.//entry'):
        title=(item.findtext('title') or '').strip()[:250]
        links=item.findall('link')
        link=next((e.get('href') or (e.text or '').strip() for e in links if e.get('rel','alternate')=='alternate'), '')
        if not link or not title: continue
        link=urljoin(feed['url'],link)
        if not https(link): continue
        items.append({'work':feed['work'],'source':feed['source'],'lang':feed['lang'],'title':title,'url':link,'date':item.findtext('pubDate') or item.findtext('published') or item.findtext('updated') or ''})
    return items[:100]

def main():
    feeds=json.loads((ROOT/'sources.json').read_text(encoding='utf-8'))['feeds']
    path=ROOT/'updates.json'; old=json.loads(path.read_text(encoding='utf-8')) if path.exists() else {'entries':[]}
    entries=[]; errors=[]
    for f in feeds[:30]:
        if f.get('enabled',True) is False: continue
        if f.get('lang') not in ('ru','uk','en') or not f.get('work') or not f.get('source') or not f.get('url') or f.get('approved') is not True: continue
        try:
            entries+=parse(read_feed(f['url']),f)
            # Retain previously seen links if an RSS feed only exposes recent items.
            entries += [x for x in old.get('entries',[]) if (x['work'],x['source'],x['lang'])==(f['work'],f['source'],f['lang'])]
        except Exception as e:
            errors.append(f['source']+': '+type(e).__name__)
            entries += [x for x in old.get('entries',[]) if (x['work'],x['source'],x['lang'])==(f['work'],f['source'],f['lang'])]
    unique={}
    for e in entries: unique.setdefault((e['work'],e['lang'],e['url']),e)
    result={'checked':datetime.now(timezone.utc).isoformat(),'configured':sum(f.get('approved') is True and f.get('enabled',True) is not False for f in feeds[:30]),'entries':list(unique.values())[:500],'errors':errors}
    path.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
    print(f'{len(unique)} metadata entries; {len(errors)} feed errors')
if __name__=='__main__': main()
