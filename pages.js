// Содержимое документации. <cfg> — кусок настоящего файла, <k> — имя настройки, <msg> — настоящее сообщение плагина,
// <tg> — настоящее сообщение бота. Всё берётся из defaults.js, поэтому текст на сайте совпадает с плагином буква в букву.
const mc = (title, inner, cls) => `<div class="mc"><div class="bar"><span>${title}</span><i>Minecraft</i></div><div class="scr ${cls || ''}">${inner}</div></div>`;
const M = (f, p, v) => `<msg f="${f}" p="${p}"${v ? ` v="${v}"` : ''}></msg>`;
const Y = t => `<you>${t}</you>`;
const note = t => `<div class="note">${t}</div>`;
const boss = (text, pct) => `<div class="boss">${text}<i><u style="width:${pct}%"></u></i></div>`;
const step = (t, d, skip) => `<div${skip ? ' class="skip"' : ''}><b>${t}</b>${d}</div>`;
const tip = (t, body, kind) => `<div class="callout ${kind || ''}"><b>${t}</b>${body}</div>`;
const card = (id, t, d) => `<a class="card" href="#/${id}"><b>${t}</b><span>${d}</span></a>`;
const SCREEN = 'login/screen.yml', PASS = 'login/password.yml';
/* Интерактивы (widgets.js, lab.js). D берёт значение по умолчанию из настоящего файла, SEC переводит «1m» в секунды. */
const block = (type, text) => `<block type="${type}">${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</block>`;
const D = (file, path) => { const n = YamlTree.load(window.PNAUTH_DEFAULTS[file].text).leaves.find(x => x.path === path); return n ? MiniMessage.unquote(n.head) : '?'; };
const SEC = v => parseInt(v, 10) * ({ s: 1, m: 60, h: 3600, d: 86400 }[v.slice(-1)] || 1);
const SESSION = 'login/session.yml', TOTP = 'login/2fa.yml', RULES = 'protection/passwords.yml';

const PAGES = [
{ id: 'start', group: 'Начало', title: 'Что такое pnAuth', hero: true,
  html: `
<section class="intro">
  <h1>Вход на сервер,<br>который не стыдно показать</h1>
  <p>pnAuth — плагин авторизации для BungeeCord, Velocity и Paper. Пароль, вход по IP, лицензия, 2FA и подтверждение в мессенджере: каждый способ включается и настраивается отдельно.</p>
  <div class="btns"><a href="#/install">Начать</a><a class="ghost" href="#/settings">Все настройки</a></div>
</section>
<h2>Как проходит игрок</h2>
<div class="flow">
  ${step('Заход', 'Игрок подключается к прокси.')}
  ${step('Сервер входа', 'Пустой встроенный сервер (Limbo) или обычный. Чат и движение закрыты.')}
  ${step('Проверка', 'Пароль, вход по IP, лицензия, код 2FA или подтверждение в мессенджере.')}
  ${step('Игра', 'Игрока переносит на ваш обычный сервер.', true)}
</div>
<h2>Попробуйте сами</h2>
${block('sim', `= Первый заход
@login/screen.yml messages.prompt.unregistered
> /register пароль пароль => В игре
> Ничего не делать => Время вышло
= В игре
@login/screen.yml messages.prompt.authenticated
> Выйти и зайти снова => Возвращение
= Возвращение
@login/screen.yml messages.prompt.unauthenticated
> /login пароль => В игре
= Время вышло
&cПрошло ${D(PASS, 'login.timeout')}: игрока отключает.`)}
<h2>Что умеет</h2>
<div class="cards">
  ${card('password', 'Вход по паролю', 'Регистрация и вход командами, в чат или в окне.')}
  ${card('session', 'Вход по IP', 'Не вводить пароль каждый раз, пока тот же клиент.')}
  ${card('premium', 'Вход по лицензии', 'Купленный аккаунт Minecraft заходит без пароля.')}
  ${card('totp', '2FA', 'Код из приложения вторым шагом.')}
  ${card('messengers', 'Мессенджеры', 'Telegram, VK и Discord: привязка и подтверждение входа.')}
  ${card('protection', 'Защита', 'Пароли, капча, лимиты на IP, перезаходы.')}
  ${card('screen', 'Экран входа', 'Этапы, фигуры, окна и полоса со временем.')}
  ${card('migrate', 'Перенос', 'Аккаунты из BaronessAuth, AuthMe и других.')}
  ${card('limbo', 'Встроенный Limbo', 'Свой сервер входа без отдельной установки.')}
  ${card('network', 'Несколько прокси', 'Один аккаунт — одна игровая сессия на сеть.')}
</div>
${tip('Наведите курсор на настройку', 'В примерах файлов у каждого ключа есть подсказка: что это, какого типа и какое значение по умолчанию. Сообщения в окнах Minecraft и боте — настоящие тексты из плагина, их можно переписать.')}` },

{ id: 'install', group: 'Начало', title: 'Установка и первый запуск',
  lead: 'Два файла в plugins, перезапуск, и плагин сам создаёт все настройки.',
  html: `
<div class="flow">
  ${step('Положите файлы', '<code>pnAuth-…-universal-java17.jar</code> и <code>pnLibrary 0.1.0-dev.14</code> в <code>plugins</code>. Нужна Java 17.')}
  ${step('Запустите сервер', 'pnAuth создаст папку <code>plugins/pnAuth</code> с файлами настроек.')}
  ${step('Проверьте', 'Выполните <code>/pnauth config</code>: плагин скажет, всё ли в порядке.', true)}
</div>
${tip('Нужен интернет при первом запуске', 'Сам jar маленький: драйвер базы, Jackson, Argon2 и остальные библиотеки скачивает pnLibrary при первом обращении, а картинки ботов докачиваются с GitHub. Без сети положите нужные jar в папку pnLibrary вручную.', 'warn')}
<h2>Что появится в папке</h2>
${block('files', 'plugins/pnAuth/ | Папка плагина\n' + (() => { const seen = new Set(); return Object.entries(window.PNAUTH_DEFAULTS).sort(([a], [b]) => a.includes('/') - b.includes('/') || a.localeCompare(b)).map(([file, info]) => { const [dir, name] = file.includes('/') ? file.split('/') : ['', file]; const head = dir && !seen.has(dir) ? (seen.add(dir), `  ${dir}/ | Раздел настроек\n`) : ''; return head + (dir ? '    ' : '  ') + name + ' | ' + info.description; }).join('\n'); })())}
<h2>Какой файл что настраивает</h2>
<table>
<tr><th>Файл</th><th>Что внутри</th></tr>
<tr><td><code>config.yml</code></td><td>Главное: язык, база, сеть и Hub, серверы, встроенный Limbo.</td></tr>
<tr><td><code>login/</code></td><td>Пароль, вход по IP, лицензия, 2FA, внешний вид входа.</td></tr>
<tr><td><code>messengers/</code></td><td>Привязка и боты Telegram, VK, Discord.</td></tr>
<tr><td><code>protection/</code></td><td>Пароли, капча, аккаунты на IP.</td></tr>
<tr><td><code>admin.yml</code></td><td>Ответы и журналы для администраторов.</td></tr>
<tr><td><code>paper.yml</code></td><td>Только Paper/Folia: точка ожидания и запреты до входа.</td></tr>
</table>
<h2>Где хранятся аккаунты</h2>
<p>По умолчанию в файле SQLite: ничего настраивать не нужно. Для нескольких прокси нужна общая база.</p>
<cfg f="config.yml" p="database" hl="database.type" cap="база"></cfg>
${tip('Резервные копии', 'Копии по расписанию включены (<k f="config.yml" p="database.backup.enabled"></k>). В копии лежат хеши паролей, 2FA и привязки, поэтому не выкладывайте её.', 'warn')}
<h2>Применить изменения</h2>
<p>Правка любого файла применяется командой <code>/auth reload</code> без перезапуска прокси.</p>` },

{ id: 'password', group: 'Вход', title: 'Вход по паролю',
  lead: 'Основной способ: игрок регистрируется один раз и дальше входит паролем.',
  html: `
<h2>Как это видит игрок</h2>
<p>Новичку плагин объясняет, что делать, и подсказывает команду. Это настоящие тексты из <code>login/screen.yml</code>:</p>
${mc('Первый заход', M(SCREEN, 'messages.prompt.unregistered') + M(SCREEN, 'messages.prompt.how-command-register') + Y('/register ************ ************') + M(SCREEN, 'messages.prompt.authenticated') + note('Наведите на строку с подсказкой: у некоторых есть всплывающий текст, как в игре.'))}
${mc('Возвращение', M(SCREEN, 'messages.prompt.unauthenticated') + Y('/login ************') + M(SCREEN, 'messages.prompt.authenticated'))}
<p>На клиентах 1.21.6 и новее вместо команд открывается окно с полем для пароля. А если включено <k f="${PASS}" p="login.password-in-chat"></k>, пароль можно просто написать в чат, его никто не увидит:</p>
${mc('Пароль в чат', M(SCREEN, 'messages.prompt.how-chat-register') + Y('мойпароль') + M(SCREEN, 'messages.prompt.repeat-password') + Y('мойпароль') + M(SCREEN, 'messages.prompt.authenticated'))}
<h2>Время и кик</h2>
<cfg f="${PASS}" p="login" hl="login.timeout,login.password-in-chat" cap="время на вход"></cfg>
<p>Не успел за <k f="${PASS}" p="login.timeout"></k> — кик. Когда кикать раньше, решает раздел <k f="${PASS}" p="login.kick"></k>.</p>
${block('timeline', `вопрос: Игрок не вводит пароль
до: ${SEC(D(PASS, 'login.timeout')) + 60}
единица: с
0..${SEC(D(PASS, 'login.timeout'))} | Можно войти | green | Напоминание приходит каждые ${D(PASS, 'login.remind-every')}.
${SEC(D(PASS, 'login.timeout'))}.. | Кик | red | Время на вход вышло.`)}
<h2>Что нельзя до входа</h2>
<cfg f="${PASS}" p="before-login" hl="before-login.block-chat,before-login.block-movement" cap="запреты"></cfg>
<h2>Команды</h2>
<table>
<tr><th>Команда</th><th>Что делает</th></tr>
<tr><td><code>/register</code></td><td>Создаёт аккаунт.</td></tr>
<tr><td><code>/login</code></td><td>Вход.</td></tr>
<tr><td><code>/changepassword</code></td><td>Смена пароля.</td></tr>
<tr><td><code>/logout</code></td><td>Выход из аккаунта.</td></tr>
<tr><td><code>/unregister</code></td><td>Удаление аккаунта.</td></tr>
</table>
<p>У каждой команды есть свои другие имена (<k f="${PASS}" p="commands.login.aliases"></k>), пауза (<k f="${PASS}" p="commands.login.cooldown"></k>) и доступ (<k f="${PASS}" p="commands.login.access"></k>):</p>
<cfg f="${PASS}" p="commands.login" cap="настройки одной команды"></cfg>
<h2>Выход из аккаунта</h2>
<p>После <code>/logout</code> игрока отключает, и он видит такой экран:</p>
${mc('Отключение', '<div class="head">Соединение потеряно</div>' + M(PASS, 'messages.logout.disconnect', '') , 'dc')}` },

{ id: 'screen', group: 'Вход', title: 'Экран входа и полоса',
  lead: 'Что видит игрок, пока не вошёл: сообщение в чате, крупный заголовок и полоса сверху.',
  html: `
<div class="flow">
  ${step('Проверка', 'Плагин смотрит, есть ли аккаунт.')}
  ${step('Пароль', 'Новичок придумывает пароль, остальные вводят свой.')}
  ${step('Повтор', 'При регистрации пароль вводится ещё раз.')}
  ${step('Игра', 'Приветствие и переход на сервер.', true)}
</div>
<h2>Вид полосы</h2>
<table>
<tr><th>style</th><th>Что показывает</th></tr>
<tr><td><code>compact</code></td><td>Задание и оставшееся время: «Придумайте пароль [90 сек.]». Подсказки сменяются каждые <code>rotate-every</code>. Так по умолчанию.</td></tr>
<tr><td><code>stages</code></td><td>Дорожка всех этапов входа.</td></tr>
</table>
<cfg f="login/screen.yml" p="interface.steps.bossbar" hl="interface.steps.bossbar.style,interface.steps.bossbar.rotate-every" cap="полоса"></cfg>
<p>Посмотреть полосу, не выходя из игры: <code>/pnauth bar</code>. Фигуры: <code>/pnauth figures</code>.</p>
<h2>Этапы и фигуры</h2>
<cfg f="login/screen.yml" p="interface.steps" hl="interface.steps.enabled,interface.steps.figure,interface.steps.hurry-at,interface.steps.screen-title" cap="этапы"></cfg>
<h2>Окна на новых клиентах</h2>
<p>На 1.21.6 и новее пароль можно вводить в окне. Старые клиенты видят команды.</p>
<cfg f="login/screen.yml" p="interface.dialogs" hl="interface.dialogs.enabled,interface.dialogs.fallback-to-commands" cap="окна"></cfg>` },

{ id: 'session', group: 'Вход', title: 'Вход по IP (без пароля)',
  lead: 'Игрок вышел и зашёл снова с того же адреса и того же клиента — пароль не нужен.',
  html: `
<div class="flow">
  ${step('Вход паролем', 'Игрок один раз входит, как обычно.')}
  ${step('Выход', 'Сервер запоминает адрес и клиента.')}
  ${step('Возвращение', 'В течение <b>1 часа</b> (<code>lifetime</code>), тот же IP и клиент.')}
  ${step('Сразу в игру', 'Без пароля. Иначе — обычный вход.', true)}
</div>
${mc('Что видит игрок при возвращении', M('login/session.yml', 'messages.session.restored'))}
<p>По умолчанию режим выключен (<k f="login/session.yml" p="session.enabled"></k>: false). Включите его и решите, сможет ли игрок управлять им сам.</p>
<cfg f="login/session.yml" p="session" hl="session.enabled,session.lifetime,session.player-choice" cap="основное"></cfg>
${tip('Игрок управляет сам', 'При <k f="login/session.yml" p="session.player-choice"></k>: true игрок командой <code>/auth session on</code> или <code>off</code> включает и выключает вход по IP для себя. <k f="login/session.yml" p="session.default-on"></k> решает, что у тех, кто ещё не выбирал.')}
<h2>Когда пароль не спросят</h2>
${block('timeline', `вопрос: Прошло после выхода
до: ${SEC(D(SESSION, 'session.lifetime')) / 60 * 2}
единица: мин
0..${SEC(D(SESSION, 'session.lifetime')) / 60} | Вход без пароля | green | Тот же IP и тот же клиент.
${SEC(D(SESSION, 'session.lifetime')) / 60}.. | Нужен пароль | red | Сессия истекла.`)}
${block('build', `флаг on | Вход по IP включён | true
флаг ip | Тот же IP | true
флаг client | Тот же клиент | true
флаг time | Прошло меньше ${D(SESSION, 'session.lifetime')} | true
---
если !on: &eРежим выключен: нужен пароль
если !ip: &eДругой адрес: нужен пароль
если !client: @login/session.yml messages.session.client-changed
если !time: &eСессия истекла: нужен пароль
если on и ip и client и time: @login/session.yml messages.session.restored`)}
<h2>Проверка клиента</h2>
<p>Одного IP мало: у многих игроков адрес общий. Поэтому дополнительно сравнивается клиент: версия игры, название клиента, язык, дальность прорисовки, ведущая рука, слои скина и адрес подключения.</p>
<cfg f="login/session.yml" p="session.client" hl="session.client.allowed-differences" cap="что сравнивается"></cfg>
<p>Если что-то не совпало, игрок увидит:</p>
${mc('Клиент изменился', M('login/session.yml', 'messages.session.client-changed'))}
${tip('Честно о защите', 'Это не защитит от того, кто нарочно копирует чужие настройки клиента. Для надёжности включайте вместе с привязкой мессенджера или 2FA.', 'warn')}
<p>Адреса из <k f="login/session.yml" p="session.ignore-ips"></k> всегда требуют пароль. По умолчанию это <code>127.0.0.0/8</code>: прокси без передачи IP, где у всех игроков один адрес.</p>` },

{ id: 'premium', group: 'Вход', title: 'Вход по лицензии',
  lead: 'Игрок с купленным Minecraft входит без пароля. Включает он сам, и безопасно: режим выключится, если лицензия не подтвердится.',
  html: `
<div class="flow">
  ${step('/premium', 'Игрок просит включить режим.')}
  ${step('/premium confirm', 'Подтверждает, что ник принадлежит ему.')}
  ${step('Перезаход', 'С лицензионного клиента в течение <b>10 минут</b>.')}
  ${step('Вход без пароля', 'Дальше — всегда по лицензии.', true)}
</div>
${mc('Игрок включает режим', Y('/premium') + M('login/premium.yml', 'messages.premium.warning') + Y('/premium confirm') + M('login/premium.yml', 'messages.premium.enabled'))}
<cfg f="login/premium.yml" p="premium" hl="premium.enabled,premium.first-login-within,premium.keep-uuid" cap="настройки"></cfg>
${tip('Если не зашёл вовремя', 'Не вошёл с лицензией за <k f="login/premium.yml" p="premium.first-login-within"></k> — режим выключается сам, и аккаунт не теряется. Игрок снова входит паролем.', 'good')}
${block('scheme', `/premium -> /premium confirm
/premium confirm -> Перезаход
Перезаход -> Без пароля : лицензия есть
Перезаход -> Снова пароль : за ${D('login/premium.yml', 'premium.first-login-within')} не зашёл
/premium: Игрок просит включить режим.
/premium confirm: Подтверждает, что ник его.
Без пароля: Дальше вход всегда по лицензии.
Снова пароль: Режим выключается сам, аккаунт не теряется.`)}
<p>Чтобы разрешить включать режим только с привязанным мессенджером, поставьте <k f="login/premium.yml" p="premium.require-link"></k>: true.</p>
<p><k f="login/premium.yml" p="premium.keep-uuid"></k> оставляет прежний UUID, чтобы не пропали вещи и права. Работает только на Velocity: BungeeCord так не умеет.</p>` },

{ id: 'totp', group: 'Вход', title: '2FA — код из приложения',
  lead: 'Второй шаг входа: шестизначный код из приложения-аутентификатора.',
  html: `
<p>Игрок включает 2FA командой <code>/totp</code>, сканирует код в приложении и подтверждает его в течение <k f="login/2fa.yml" p="totp.setup-time"></k>. Ему выдаются одноразовые запасные коды на случай потери телефона.</p>
${mc('Вход с 2FA', M('login/2fa.yml', 'messages.prompt.totp-pending') + Y('/totp verify 482 913') + M('login/2fa.yml', 'messages.prompt.totp-pending') + note('Если код неверный, игрок увидит сообщение ниже.') + M('login/2fa.yml', 'messages.result.totp-invalid'))}
<cfg f="login/2fa.yml" p="totp" hl="totp.enabled,totp.max-attempts,totp.lockout,totp.recovery-codes" cap="2FA"></cfg>
${tip('Защита от подбора', 'После <k f="login/2fa.yml" p="totp.max-attempts"></k> неверных кодов подряд ввод закрывается на <k f="login/2fa.yml" p="totp.lockout"></k>.')}
${block('totp', D(TOTP, 'totp.issuer'))}
${block('attempts', `что: код
попыток: ${D(TOTP, 'totp.max-attempts')}
блокировка: ${SEC(D(TOTP, 'totp.lockout'))}`)}
<h2>Предложить защиту после регистрации</h2>
<p>Сразу после регистрации можно предложить игроку подключить Telegram, Discord, VK или 2FA. Над хотбаром показывается полоса с оставшимся временем.</p>
<cfg f="login/2fa.yml" p="totp.offer" hl="totp.offer.mode,totp.offer.methods" cap="предложение"></cfg>
<p>По умолчанию предложение выключено: <code>mode: 'off'</code>. Значение <code>register</code> спросит игрока сразу после регистрации.</p>` },

{ id: 'messengers', group: 'Защита', title: 'Telegram, VK и Discord',
  lead: 'Игрок привязывает мессенджер командой /link. Дальше вход можно подтверждать прямо из бота.',
  html: `
<div class="flow">
  ${step('/link', 'В игре игрок получает код или ссылку.')}
  ${step('Бот', 'Игрок отправляет код боту.')}
  ${step('Привязано', 'Аккаунт защищён: вход подтверждается в боте.', true)}
</div>
<h2>Подтверждение входа</h2>
<p>Когда кто-то входит в аккаунт с привязкой, бот присылает запрос. Это настоящий текст и настоящие кнопки из <code>messengers/telegram.yml</code>:</p>
<tg f="messengers/telegram.yml" p="messages.login-request" btn="buttons.approve,buttons.deny"></tg>
<p>Пока бот ждёт ответа, игрок видит в игре:</p>
${mc('Ожидание подтверждения', M('messengers/common.yml', 'messages.verification.still-waiting', 'service=Telegram'))}
<p>Если нажать «Это я», игрок получает:</p>
${mc('Подтверждено', M('messengers/common.yml', 'messages.verification.approved'))}
<p>Если нажать «Не я» — вход отклоняется, а игрок видит причину. Выгнать его можно настройкой <k f="login/password.yml" p="login.kick.on-denied"></k>.</p>
${mc('Отклонено', M('messengers/common.yml', 'messages.verification.denied'))}
<h2>Пройдите сами</h2>
${block('sim', `= Вход с привязкой
&7Кто-то вошёл в аккаунт, бот спрашивает: это вы?
> Это я => Подтверждено
> Не я => Отклонено
= Подтверждено
@messengers/common.yml messages.verification.approved
= Отклонено
@messengers/common.yml messages.verification.denied`)}
<h2>Общие настройки привязки</h2>
<cfg f="messengers/common.yml" p="link" hl="link.remind,link.required-on-servers,link.required-methods" cap="привязка"></cfg>
${tip('Закрыть сервер без привязки', 'Впишите сервер в <k f="messengers/common.yml" p="link.required-on-servers"></k>, и игрока без привязки туда не пустят. Не указывайте серверы из <code>config.yml → servers</code>, только те, куда игроков отправляют другие плагины.')}
<p>Где игрок может отвязать мессенджер, настраивается для каждого отдельно: <code>game</code> — командой <code>/link remove</code>, <code>bot</code> — кнопкой в боте. Пусто — только администратор: <code>/pnauth unlink &lt;ник&gt; &lt;мессенджер&gt;</code>.</p>
<p>Сами боты (токены, тексты, кнопки) настраиваются в <code>messengers/telegram.yml</code>, <code>vk.yml</code> и <code>discord.yml</code>.</p>
${tip('Боты и прокси', 'Если с вашего сервера Telegram или Discord недоступны, задайте исходящий прокси в <k f="config.yml" p="network.proxy.address"></k> и выберите, какие сервисы через него идут.', 'warn')}` },

{ id: 'protection', group: 'Защита', title: 'Пароли, капча и лимиты',
  lead: 'Что не даст поставить слабый пароль, зарегистрировать сотню ботов и подобрать вход.',
  html: `
<h2>Требования к паролю</h2>
<table>
<tr><th>Проверка</th><th>Настройка</th></tr>
<tr><td>Длина</td><td><k f="protection/passwords.yml" p="password.min-length"></k> <k f="protection/passwords.yml" p="password.max-length"></k></td></tr>
<tr><td>Не ник игрока</td><td><k f="protection/passwords.yml" p="password.forbid-username"></k></td></tr>
<tr><td>Не частый пароль</td><td><k f="protection/passwords.yml" p="password.forbid-common"></k></td></tr>
<tr><td>Нужные цифры и буквы</td><td><k f="protection/passwords.yml" p="password.min-digits"></k> <k f="protection/passwords.yml" p="password.min-letters"></k></td></tr>
<tr><td>Не из утёкших</td><td><k f="protection/passwords.yml" p="password.leaks.check-on-register"></k></td></tr>
</table>
${tip('Утёкшие пароли без утечки', 'Проверка по базе Have I Been Pwned отправляет наружу только 5 символов хеша. Сам пароль сервер не покидает. Если сайт недоступен, пароль просто пропускается.', 'good')}
<cfg f="protection/passwords.yml" p="password.leaks" cap="проверка утечек"></cfg>
<h2>Проверьте пароль</h2>
${block('password', `min: ${D(RULES, 'password.min-length')}
max: ${D(RULES, 'password.max-length')}
ник: Steve`)}
<h2>Подбор пароля</h2>
${block('attempts', `что: пароль
попыток: ${D(RULES, 'attempts.max')}
блокировка: ${SEC(D(RULES, 'attempts.lockout'))}`)}
<h2>Ник</h2>
<p>Правило ника задаёт регулярное выражение.</p>
<nick-test></nick-test>
<cfg f="protection/accounts.yml" p="nickname" hl="nickname.require-original-case" cap="ники"></cfg>
<h2>Аккаунты на один IP</h2>
<cfg f="protection/accounts.yml" p="accounts-per-ip" hl="accounts-per-ip.max-online,accounts-per-ip.max-registered" cap="лимиты"></cfg>
<p>Если лимит исчерпан, игрок увидит:</p>
${mc('Отказ', '<div class="head">Соединение потеряно</div>' + M('protection/accounts.yml', 'messages.access.ip-online-limit'), 'dc')}
<p>Администраторы с правом <code>pnauth.admin.alerts</code> получают сообщения о мультиаккаунтах. Выключить себе: <code>/pnauth alerts</code>. Посмотреть адрес: <code>/pnauth ip &lt;адрес&gt;</code>.</p>
<h2>Пауза перед перезаходом</h2>
<cfg f="protection/accounts.yml" p="rejoin-delay" cap="замедляет подбор"></cfg>
<h2>Капча</h2>
<p>Перед паролем можно показывать задание: картинку на карте в руке (боту труднее всего) или рисунок в чате. Выключена по умолчанию.</p>
<cfg f="protection/captcha.yml" p="captcha.protection" cap="блокировка за ошибки"></cfg>
<p>Снять блокировку: <code>/auth unlock &lt;ник или IP&gt;</code>, список: <code>/auth unlock</code>.</p>` },

{ id: 'limbo', group: 'Серверы', title: 'Встроенный Limbo',
  lead: 'Сервер входа внутри прокси: отдельную установку и порт настраивать не нужно.',
  html: `
<h2>Три варианта</h2>
<table>
<tr><th>provider</th><th>Что это</th></tr>
<tr><td><code>pico</code></td><td>PicoLimbo: от 5 МБ памяти, схематики .schem, Java не нужна.</td></tr>
<tr><td><code>nanolimbo</code></td><td>NanoLimbo: около 100 МБ, пустой мир без схематик, отдельная Java.</td></tr>
<tr><td><code>paper</code></td><td>Настоящий Paper: от 1 ГБ, плоский мир, нужен accept-eula.</td></tr>
</table>
${block('matrix', `Что важно | pico | nanolimbo | paper
Память | от 5 МБ | около 100 МБ | от 1 ГБ
Схематики .schem | + | - | +
Нужна Java | - | + | +
Нужно принять EULA | - | - | +`)}
<cfg f="config.yml" p="limbo.provider" cap="что запускать"></cfg>
<h2>Вид лобби</h2>
<p>По умолчанию мир — Nether (<k f="config.yml" p="limbo.world.dimension"></k>): без неба и дождя, тёмный фон, лобби выглядит аккуратнее. Можно поставить схематику, книгу-инструкцию, сообщение при входе, боссбар, заголовок и список игроков. Список игроков выключен по умолчанию.</p>
<cfg f="config.yml" p="limbo.world.boss-bar" cap="полоса над хотбаром"></cfg>
<cfg f="config.yml" p="limbo.world.tab-list" cap="список игроков (выключен)"></cfg>
${tip('Менять можно без перезапуска прокси', 'После правки файла выполните <code>/auth reload</code>. Перезапустится только тот Limbo, чьи настройки изменились. Если у Paper-лобби изменились только правила, не перезапускается и он.', 'good')}
<h2>Правила лобби на Paper</h2>
<p>У Paper-лобби есть свой маленький плагин, который закрывает чат, стройку, урон и всё лишнее. Что разрешить, задаёте вы. Файл агента pnAuth пишет сам, а агент перечитывает его раз в две секунды.</p>
<cfg f="config.yml" p="limbo.rules" cap="что разрешено игрокам"></cfg>
<p>Свои плагины и карту кладите в папку из <k f="config.yml" p="limbo.overlay"></k>: её содержимое копируется поверх сервера при каждом запуске.</p>` },

{ id: 'network', group: 'Серверы', title: 'Несколько прокси и Hub',
  lead: 'Один аккаунт — одна игровая сессия на всю сеть.',
  html: `
<p>Если у вас несколько прокси, им нужна общая база и общий режим сети.</p>
<cfg f="config.yml" p="network.cluster" hl="network.cluster.mode,network.cluster.node-id,network.cluster.single-session" cap="сеть"></cfg>
<table>
<tr><th>Режим</th><th>Когда</th></tr>
<tr><td><code>STANDALONE</code></td><td>Один прокси.</td></tr>
<tr><td><code>SHARED_DATABASE</code></td><td>Несколько прокси с общей SQL-базой.</td></tr>
<tr><td><code>HUB</code></td><td>Центр pnAuth Hub, прокси подключаются к нему.</td></tr>
</table>
${block('draw', `size 480 190
box 10 20 130 46 | Прокси 1 | blue | Принимает игроков и проверяет вход.
box 10 120 130 46 | Прокси 2 | blue | Второй прокси той же сети.
circle 260 94 46 | База | amber | Общая SQL-база: аккаунты и занятые ники.
arrow 140 43 216 82
arrow 140 143 216 106
arrow 306 94 360 94
box 362 70 108 48 | Игра | green | Один аккаунт играет только через один прокси.`)}
<h2>Одна сессия на аккаунт</h2>
<p>При <k f="config.yml" p="network.cluster.single-session"></k> аккаунт может играть только через один прокси: пока он в игре, остальные его не пускают. Если прокси упал, ник освободится через <k f="config.yml" p="network.cluster.session-timeout"></k>. Второй прокси покажет такой экран:</p>
${mc('Отказ входа', '<div class="head">Соединение потеряно</div>' + M(SCREEN, 'messages.access.already-online'), 'dc')}
${tip('После /auth reload не должно быть ложных отказов', 'Игроки, которые уже в игре на этом прокси, при перезагрузке сразу считаются своими: плагин освобождает чужие остатки и записывает текущих игроков заново.', 'good')}
<h2>Серверы</h2>
<cfg f="config.yml" p="servers" hl="servers.auth,servers.backend" cap="куда попадает игрок"></cfg>` },

{ id: 'migrate', group: 'Серверы', title: 'Перенос из других плагинов',
  lead: 'Игроки не регистрируются заново: аккаунты и хеши паролей переносятся из старого плагина.',
  html: `
<div class="flow">
  ${step('Копия', 'Сделайте копию старой базы.')}
  ${step('Пробный прогон', '<code>--check</code> только считает, ничего не пишет.')}
  ${step('Перенос', 'Та же команда без <code>--check</code>.')}
  ${step('Проверка', '<code>/pnauth info &lt;ник&gt;</code> и вход старым паролем.', true)}
</div>
<h2>Собрать команду</h2>
${block('command', `/auth migrate <плагин> <адрес> --check
плагин: baronessauth | authme, limboauth, nlogin, jpremium, librelogin, tiauth, mcauth
адрес: jdbc:sqlite:plugins/old/auth.db | jdbc:h2:file:..., jdbc:mysql://..., jdbc:postgresql://...`)}
<p>Для базы на сервере после адреса добавьте имя пользователя и пароль. Tab подсказывает плагины, начало адреса и <code>--check</code>. Список плагинов с кнопками — просто <code>/auth migrate</code>.</p>
${tip('Что переносится из BaronessAuth', 'Пароли, вход по лицензии и сведения о входах.')}
<h2>Плагина нет в списке</h2>
<p><code>/pnauth scout</code> осматривает незнакомую базу и помогает перенести аккаунты из неё.</p>
${tip('Проверьте на копии', 'Перенос из BaronessAuth, JPremium и LibreLogin ещё не проверялся на настоящих базах. Сначала прогоните его на копии.', 'warn')}` },

{ id: 'commands', group: 'Справочник', title: 'Команды и права',
  lead: 'Что можно вызвать игроку и администратору.',
  html: `
<h2>Игрок</h2>
<table>
<tr><th>Команда</th><th>Что делает</th></tr>
<tr><td><code>/register</code>, <code>/login</code></td><td>Регистрация и вход.</td></tr>
<tr><td><code>/changepassword</code>, <code>/logout</code></td><td>Смена пароля, выход.</td></tr>
<tr><td><code>/link</code></td><td>Привязка мессенджера; <code>/link remove</code> — отвязать.</td></tr>
<tr><td><code>/auth session on|off</code></td><td>Вход по IP для себя.</td></tr>
<tr><td><code>/premium</code></td><td>Вход по лицензии.</td></tr>
<tr><td><code>/totp</code></td><td>2FA.</td></tr>
<tr><td><code>/status</code></td><td>Состояние своего аккаунта.</td></tr>
<tr><td><code>/security</code></td><td>Защита своего аккаунта.</td></tr>
<tr><td><code>/captcha</code></td><td>Ответ на проверку перед паролем.</td></tr>
<tr><td><code>/auth notices</code></td><td>Какие уведомления получать от бота.</td></tr>
</table>
<h2>Частые вопросы</h2>
${block('cards', `Не хочу пароль каждый раз | /auth session on
Есть лицензия | /premium
Хочу защиту телефоном | /totp или /link`)}
<h2>Администратор</h2>
<table>
<tr><th>Команда</th><th>Что делает</th></tr>
<tr><td><code>/pnauth config</code></td><td>Проверка файлов настроек.</td></tr>
<tr><td><code>/auth reload</code></td><td>Применить изменённые файлы без перезапуска.</td></tr>
<tr><td><code>/pnauth info &lt;ник&gt;</code></td><td>Сведения об аккаунте.</td></tr>
<tr><td><code>/pnauth ip &lt;адрес&gt;</code></td><td>Аккаунты с адреса.</td></tr>
<tr><td><code>/pnauth unlink &lt;ник&gt; &lt;мессенджер&gt;</code></td><td>Отвязать мессенджер игрока.</td></tr>
<tr><td><code>/auth unlock</code></td><td>Список и снятие блокировок за подбор.</td></tr>
<tr><td><code>/pnauth backup</code></td><td>Резервная копия базы.</td></tr>
<tr><td><code>/pnauth limbo</code></td><td>Состояние встроенного сервера.</td></tr>
<tr><td><code>/pnauth figures</code></td><td>Фигуры экрана входа.</td></tr>
<tr><td><code>/pnauth bar</code></td><td>Показать себе полосу входа.</td></tr>
<tr><td><code>/pnauth history &lt;ник&gt;</code></td><td>Журнал входов игрока.</td></tr>
<tr><td><code>/pnauth freeze</code>, <code>unfreeze</code></td><td>Заморозить аккаунт и вернуть доступ.</td></tr>
<tr><td><code>/pnauth sessionreset &lt;ник&gt;</code></td><td>Забыть вход по IP.</td></tr>
<tr><td><code>/pnauth forcelogin</code>, <code>forceregister</code></td><td>Пустить или зарегистрировать игрока.</td></tr>
<tr><td><code>/pnauth changepassword</code>, <code>unregister</code></td><td>Новый пароль или удаление аккаунта.</td></tr>
<tr><td><code>/pnauth forcepremium &lt;ник&gt;</code></td><td>Вход по лицензии для игрока.</td></tr>
<tr><td><code>/pnauth forcelink</code></td><td>Привязать мессенджер за игрока.</td></tr>
<tr><td><code>/pnauth broadcast &lt;текст&gt;</code></td><td>Объявление всем.</td></tr>
<tr><td><code>/auth migrate</code></td><td><a href="#/migrate">Перенос аккаунтов</a>.</td></tr>
<tr><td><code>/pnauth downloads</code></td><td>Что скачано для встроенного сервера.</td></tr>
<tr><td><code>/pnauth alerts</code></td><td>Включить или выключить свои оповещения.</td></tr>
</table>
<h2>Собрать команду</h2>
${block('command', `/pnauth unlink <ник> <мессенджер>
ник: Steve | чей аккаунт
мессенджер: telegram | telegram, vk или discord`)}
<p>Каждую команду можно выключить, переименовать, поставить паузу и ограничить правом. Пример для <code>/login</code>:</p>
<cfg f="login/password.yml" p="commands.login" cap="доступ: TRUE — все, FALSE — никто, PERMISSION — по праву"></cfg>
<p>Все остальные настройки с описанием — в <a href="#/cfg-config-yml">списке настроек</a>.</p>` }
];
