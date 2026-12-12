'use strict';
const rows=`
Главная|Головна|Home
Библиотека|Бібліотека|Library
Каталог|Каталог|Discover
Закладки|Закладки|Bookmarks
Статистика|Статистика|Stats
ЛИЧНАЯ БИБЛИОТЕКА|ОСОБИСТА БІБЛІОТЕКА|PERSONAL LIBRARY
ПРОСТРАНСТВО|ПРОСТІР|SPACE
ЛИЧНОЕ ПРОСТРАНСТВО|ОСОБИСТИЙ ПРОСТІР|PERSONAL SPACE
ТВОЁ ПРОСТРАНСТВО|ТВІЙ ПРОСТІР|YOUR SPACE
ТВОЁ ЛИЧНОЕ ПРОСТРАНСТВО|ТВІЙ ОСОБИСТИЙ ПРОСТІР|YOUR PERSONAL SPACE
Твоя библиотека, твои правила.|Твоя бібліотека, твої правила.|Your library, your rules.
Без рекламы · Локальное хранение|Без реклами · Локальне зберігання|Ad-free · Local storage
Читай в своём ритме.|Читай у своєму ритмі.|Read at your own pace.
Классика|Класика|Classics
Ранобэ|Ранобе|Light novels
Фантастика|Фантастика|Speculative fiction
Философия|Філософія|Philosophy
Другое|Інше|Other
Все|Усі|All
Читаю|Читаю|Reading
Прочитано|Прочитано|Finished
Избранное|Обране|Favorites
Тёмная|Темна|Dark
Бумага|Папір|Paper
Светлая|Світла|Light
Не удалось сохранить настройки|Не вдалося зберегти налаштування|Could not save settings
Хранилище недоступно. Изменения могут не сохраниться.|Сховище недоступне. Зміни можуть не зберегтися.|Storage unavailable. Changes may not be saved.
Не удалось сохранить книгу. Проверь свободное место.|Не вдалося зберегти книгу. Перевір вільне місце.|Could not save book. Check available storage.
Управление книгой|Керування книгою|Manage book
Здесь пока пусто.|Тут поки порожньо.|Nothing here yet.
Добавь книгу или измени фильтр.|Додай книгу або зміни фільтр.|Add a book or change the filter.
В библиотеке|У бібліотеці|In library
Время чтения|Час читання|Reading time
Время для себя.|Час для себе.|Time for yourself.
Открой книгу. Остальной мир может подождать.|Відкрий книгу. Решта світу може зачекати.|Open a book. The world can wait.
ПРОДОЛЖИТЬ ЧТЕНИЕ|ПРОДОВЖИТИ ЧИТАННЯ|CONTINUE READING
НАЧНИ С ЭТОГО|ПОЧНИ З ЦЬОГО|START HERE
Продолжить|Продовжити|Continue
Читать|Читати|Read
Твоя следующая история ждёт.|Твоя наступна історія чекає.|Your next story awaits.
Добавить книгу|Додати книгу|Add a book
Моя полка|Моя полиця|My shelf
Все книги →|Усі книги →|All books →
Твой ритм|Твій ритм|Your rhythm
Подробнее →|Докладніше →|More →
Все твои истории в одном месте.|Усі твої історії в одному місці.|All your stories in one place.
Название или автор|Назва або автор|Title or author
＋ Добавить|＋ Додати|＋ Add
Сортировка|Сортування|Sort
Недавние|Нещодавні|Recent
По названию|За назвою|By title
Найди следующее произведение.|Знайди наступний твір.|Find your next read.
СВОЯ КОЛЛЕКЦИЯ|ВЛАСНА КОЛЕКЦІЯ|YOUR COLLECTION
Импорт из файлов|Імпорт із файлів|Import from files
Добавляй классические романы и ранобэ, которые у тебя уже есть в EPUB, FB2 или TXT.|Додавай класичні романи та ранобе, які вже маєш у EPUB, FB2 або TXT.|Add classics and light novels you already have in EPUB, FB2 or TXT.
Выбрать файлы →|Вибрати файли →|Choose files →
Открытые библиотеки|Відкриті бібліотеки|Open libraries
Русскоязычная классика, доступные EPUB|Російськомовна класика, доступні EPUB|Russian-language classics, EPUB available
Українська класика та історичні тексти|Українська класика та історичні тексти|Ukrainian classics and historical texts
Мировая классика, бесплатные EPUB|Світова класика, безкоштовні EPUB|World classics, free EPUBs
Оформленные англоязычные издания общественного достояния|Оформлені англомовні видання суспільного надбання|Curated English public-domain editions
Каталог открывает внешние сайты. Скачай доступную книгу, затем импортируй её из приложения «Файлы». Ранобэ можно добавить из легально полученных файлов.|Каталог відкриває зовнішні сайти. Завантаж доступну книгу, а потім імпортуй її з програми «Файли». Ранобе можна додати з легально отриманих файлів.|The catalog opens external sites. Download an available book and import it from Files. Light novels can be added from lawfully obtained files.
Места и мысли, к которым хочется вернуться.|Місця й думки, до яких хочеться повернутися.|Places and thoughts worth returning to.
Удалить закладку|Видалити закладку|Delete bookmark
Пока нет закладок.|Поки немає закладок.|No bookmarks yet.
Открой книгу и нажми на значок закладки.|Відкрий книгу й натисни значок закладки.|Open a book and tap the bookmark icon.
Маленькие шаги складываются в большую историю.|Маленькі кроки складаються у велику історію.|Small steps make a great story.
Коллекции|Колекції|Collections
Настройки|Налаштування|Settings
Настройки чтения|Налаштування читання|Reading settings
Скачать резервную копию|Завантажити резервну копію|Download backup
Восстановить копию|Відновити копію|Restore backup
О книге|Про книгу|About book
Название|Назва|Title
Автор|Автор|Author
Коллекция|Колекція|Collection
Сохранить|Зберегти|Save
Убрать из избранного|Вилучити з обраного|Remove from favorites
В избранное|До обраного|Add to favorites
Отметить непрочитанной|Позначити непрочитаною|Mark unread
Отметить прочитанной|Позначити прочитаною|Mark finished
Удалить|Видалити|Delete
Неизвестный автор|Невідомий автор|Unknown author
Добавлено в избранное|Додано до обраного|Added to favorites
Убрано из избранного|Вилучено з обраного|Removed from favorites
Удалить книгу?|Видалити книгу?|Delete book?
Будут удалены текст и закладки этой книги.|Буде видалено текст і закладки цієї книги.|The book text and bookmarks will be deleted.
Отмена|Скасувати|Cancel
Ошибка удаления|Помилка видалення|Deletion failed
Тема|Тема|Theme
Размер текста ·|Розмір тексту ·|Text size ·
Межстрочный интервал ·|Міжрядковий інтервал ·|Line spacing ·
Шрифт|Шрифт|Font
Книжный (Georgia)|Книжковий (Georgia)|Book (Georgia)
Системный|Системний|System
Ширина текста|Ширина тексту|Text width
Готово|Готово|Done
Назад|Назад|Back
← Назад|← Назад|← Back
Далее →|Далі →|Next →
☰ Главы|☰ Розділи|☰ Chapters
✓ Завершить|✓ Завершити|✓ Finish
Завершить ✓|Завершити ✓|Finish ✓
Книга отмечена прочитанной|Книгу позначено прочитаною|Book marked finished
Закладка сохранена|Закладку збережено|Bookmark saved
Оглавление|Зміст|Contents
Добавить закладку|Додати закладку|Add bookmark
Закрыть|Закрити|Close
Импорт книг…|Імпорт книг…|Importing books…
Результат импорта|Результат імпорту|Import results
Резервная копия создана|Резервну копію створено|Backup created
Восстановить копию?|Відновити копію?|Restore backup?
Восстановить|Відновити|Restore
Копия восстановлена|Копію відновлено|Backup restored
Некорректный XML|Некоректний XML|Invalid XML
Не найден текст книги|Не знайдено текст книги|No book text found
Без названия|Без назви|Untitled
Не удалось открыть архив EPUB|Не вдалося відкрити архів EPUB|Could not open EPUB archive
Многотомный ZIP не поддерживается|Багатотомний ZIP не підтримується|Multi-volume ZIP unsupported
Слишком много файлов в книге|Забагато файлів у книзі|Too many files in book
Повреждённый EPUB|Пошкоджений EPUB|Damaged EPUB
Архив слишком большой|Архів завеликий|Archive too large
Защищённые DRM книги не поддерживаются|Книги із захистом DRM не підтримуються|DRM-protected books unsupported
Неизвестный способ сжатия EPUB|Невідомий спосіб стиснення EPUB|Unknown EPUB compression
Обнови iOS или импортируй FB2/TXT|Онови iOS або імпортуй FB2/TXT|Update iOS or import FB2/TXT
Эта версия браузера не поддерживает EPUB; попробуй FB2/TXT|Ця версія браузера не підтримує EPUB; спробуй FB2/TXT|This browser does not support EPUB; try FB2/TXT
Некорректный размер архива|Некоректний розмір архіву|Invalid archive size
В EPUB нет описания книги|В EPUB немає опису книги|EPUB metadata missing
Размер файла больше 50 МБ|Розмір файлу понад 50 МБ|File exceeds 50 MB
Поддерживаются EPUB, FB2 и TXT|Підтримуються EPUB, FB2 і TXT|EPUB, FB2 and TXT are supported
Некорректная книга|Некоректна книга|Invalid book
Файл слишком большой|Файл завеликий|File too large
Неподходящий формат|Невідповідний формат|Invalid format
Язык интерфейса|Мова інтерфейсу|Interface language
Версия 2.0 · Все книги и прогресс хранятся на этом устройстве. При удалении данных сайта они могут быть потеряны.|Версія 2.0 · Усі книги та прогрес зберігаються на цьому пристрої. Після видалення даних сайту їх можна втратити.|Version 2.0 · Books and progress are stored on this device. Clearing site data may erase them.
Обновления|Оновлення|Updates
Новые главы|Нові розділи|New chapters
Следи за выходом глав в выбранных произведениях.|Стеж за виходом розділів у вибраних творах.|Track new chapters in selected works.
Проверить обновления|Перевірити оновлення|Check updates
Все языки|Усі мови|All languages
Нет подключённых лент. Настрой sources.json по инструкции.|Немає підключених стрічок. Налаштуй sources.json за інструкцією.|No feeds connected. Configure sources.json using the guide.
Нет глав на этом языке.|Немає розділів цією мовою.|No chapters in this language.
Открыть источник ↗|Відкрити джерело ↗|Open source ↗
Не удалось получить обновления. Проверь интернет.|Не вдалося отримати оновлення. Перевір інтернет.|Could not load updates. Check your connection.
Источники: RanobeLIB (RU), Бака (UK), Royal Road (EN).|Джерела: RanobeLIB (RU), Бака (UK), Royal Road (EN).|Sources: RanobeLIB (RU), Baka (UK), Royal Road (EN).
Ленты содержат только названия и ссылки. Тексты книг не копируются.|Стрічки містять лише назви й посилання. Тексти книг не копіюються.|Feeds contain titles and links only. Book text is not copied.
Последняя проверка:|Остання перевірка:|Last checked:
Часть источников недоступна.|Частина джерел недоступна.|Some sources are unavailable.
Пока не проверено|Ще не перевірено|Not checked yet
Режим чтения|Режим читання|Reading mode
Страницы|Сторінки|Pages
Прокрутка|Прокручування|Scroll
Поля ·|Поля ·|Margins ·
Выравнивание|Вирівнювання|Alignment
По левому краю|За лівим краєм|Left aligned
По ширине|За шириною|Justified
Коснись центра текста, чтобы скрыть панели. В режиме страниц коснись края для перелистывания.|Торкнися центру тексту, щоб приховати панелі. У режимі сторінок торкнися краю для гортання.|Tap the center to hide controls. In page mode tap an edge to turn pages.
Предыдущая страница|Попередня сторінка|Previous page
Следующая страница|Наступна сторінка|Next page
Режим фокуса|Режим фокусу|Focus mode
Заметка|Нотатка|Note
Обложка|Обкладинка|Cover
Выбери JPG, PNG или WebP до 5 МБ|Обери JPG, PNG або WebP до 5 МБ|Choose JPG, PNG or WebP up to 5 MB
Не удалось открыть обложку|Не вдалося відкрити обкладинку|Could not open cover
Версия 3.0 · Все книги и прогресс хранятся на этом устройстве. При удалении данных сайта они могут быть потеряны.|Версія 3.0 · Усі книги й прогрес зберігаються на цьому пристрої. Після видалення даних сайту вони можуть бути втрачені.|Version 3.0 · All books and progress are stored on this device. Clearing site data may remove them.
`;
const dict=Object.fromEntries(rows.trim().split('\n').map(r=>{const [ru,uk,en]=r.split('|');return[ru,{uk,en}]}));
let uiLang='ru';try{uiLang=localStorage.getItem('alexandria-language')||'ru'}catch{}if(!['ru','uk','en'].includes(uiLang))uiLang='ru';
function tr(s){if(uiLang==='ru'||typeof s!=='string')return s;let t=dict[s]?.[uiLang];if(t)return t;let m=s.match(/^(\d+)% прочитано$/);if(m)return m[1]+'% '+(uiLang==='uk'?'прочитано':'read');m=s.match(/^(\d+) произведений$/);if(m)return m[1]+' '+(uiLang==='uk'?'творів':'works');m=s.match(/^(Добавлено книг: |Добавлено: )(\d+)$/);if(m)return(uiLang==='uk'?'Додано: ':'Added: ')+m[2];m=s.match(/^Будет добавлено или обновлено (\d+) книг\. Остальные книги останутся на устройстве\.$/);if(m)return uiLang==='uk'?`Буде додано або оновлено книг: ${m[1]}. Решта залишиться на пристрої.`:`${m[1]} books will be added or updated. Other books will remain on this device.`;for(const [ru,uk,en] of [['Ошибка: ','Помилка: ','Error: '],['Ошибка восстановления: ','Помилка відновлення: ','Restore failed: '],['В EPUB отсутствует файл: ','В EPUB немає файлу: ','EPUB file missing: ']])if(s.startsWith(ru))return(uiLang==='uk'?uk:en)+tr(s.slice(ru.length));return s}
const origText=new WeakMap(),origAttr=new WeakMap();
function localize(root){if(!root)return;const skip='.book-title,.book-author,.cover,.hero-info h2,.hero-info p,.toc-row,.quote,#readerText,#readerTitle,#readerChapter,[data-user-text]';const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){if(n.parentElement?.closest(skip))continue;if(n.parentElement?.tagName==='OPTION'&&!n.parentElement.hasAttribute('value'))n.parentElement.value=n.textContent;let base=origText.get(n)||n.nodeValue;origText.set(n,base);let trimmed=base.trim();if(trimmed)n.nodeValue=base.replace(trimmed,tr(trimmed))}for(const el of root.querySelectorAll('[aria-label],[placeholder]')){let original=origAttr.get(el)||{};for(const a of ['aria-label','placeholder'])if(el.hasAttribute(a)){original[a]??=el.getAttribute(a);el.setAttribute(a,tr(original[a]))}origAttr.set(el,original)}}
function applyLanguage(){document.documentElement.lang=uiLang;document.title='Alexandria — '+tr('Библиотека');for(const root of [document.querySelector('#app'),document.querySelector('#reader'),document.querySelector('#modal')])localize(root)}
function setLanguage(lang){if(!['ru','uk','en'].includes(lang))return;uiLang=lang;try{localStorage.setItem('alexandria-language',lang)}catch{}render();applyLanguage()}
