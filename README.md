# Сайт документации pnFolder

Статический сайт без сборки: https://pnfolder.github.io. Локально: `python -m http.server 8780` в этой папке и http://127.0.0.1:8780/.

```
index.html              оболочка страницы
css/                    docs.css (основной вид), ext.css (расширения Markdown)
js/core/                движок: md.js, content.js, docs.js, catalog.js, blocks.js, extensions.js, releases.js, airules.js ...
js/widgets/             интерактивные блоки (widgets.js, lab.js, showcase.js)
js/data/                данные: defaults.js (настройки pnAuth), plugins.js (каталог и журнал), site-config.js
content/                страницы: content/<плагин>/<имя>.md и manifest.json
notes/                  описания версий: notes/<плагин>/<версия>.md
img/, fonts/            картинки и шрифт цифр
tools/                  gen-content.py (manifest.json), gen-ai-rules.js (AI-RULES.md)
AI-RULES.md             правила и справочник для нейросети
```

- Как писать страницы: `#/guide`. Все расширения Markdown с примерами: `#/syntax`. Блоки: `#/blocks`. Правила для нейросети: `#/ai` и `AI-RULES.md`.
- После добавления страницы или описания версии: `python tools/gen-content.py`.
- После нового расширения или блока: `node tools/gen-ai-rules.js`.
- Перед публикацией поменяйте число в `?v=` у скриптов и стилей в `index.html`, иначе браузеры покажут старые файлы.
- Приватные репозитории (например pnSeller) на сайт не попадают: ни в данные, ни в примеры, ни в картинки.
- Бренд (название, слоган, логотип, ссылки Telegram, Discord, папка): `js/data/brand.js`. Файл обновляет бот (`brand.apply`), руками не править. В тексте страниц пишите `{brand}` вместо названия. Ссылки, вписанные в `js/data/site-config.js`, главнее ссылок из бренда.
