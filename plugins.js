window.PLUGINS = [
{
"id": "pnAuth",
"kind": "Авторизация",
"platform": "Velocity, BungeeCord",
"text": "Вход, регистрация, сессии, 2FA, боты и лобби для сети. Один jar.",
"docs": true,
"rel": [
{
"v": "",
"date": "2026-12-08",
"items": [
[
"Остальные накопившиеся изменения: тексты справки (HelpLine), настройки команд, конфиги, боты, PacketEvents",
"Сборка и тесты проходят.",
"2f9e0cdc",
"2026-12-08",
26,
517,
507,
true
],
[
"Limbo: настройки PicoLimbo в config, reload без рестарта, фиксы forwarding и single-session",
"- PicoLimbo: forwarding и схематика берутся из папки плагина, а не из .data/limbo\n- Limbo включён по умолчанию, мир по умолчанию nether, tab-список выключен\n- В limbo.world добавлены welcome/action-bar/tab-list/boss-bar/title/boundaries/flying-speed\n- /auth reload перезапускает только Limbo с изменёнными настройками\n- single-session: отметки прошлого запуска снимаются до закрепления ников, иначе после reload игроков выгоняло",
"9d127b6d",
"2026-12-08",
11,
343,
32,
true
],
[
"Агент читает настройки из своего config.yml (спавн, время, книга, схематика), а не из -D; BungeeGuard на встроенном Paper",
"",
"48528f59",
"2026-12-08",
13,
322,
97,
true
],
[
"Исправление: вставки в файлы настроек и тексты стояли не на своих местах (HEAD не собирался)",
"",
"df52ffca",
"2026-12-08",
5,
60,
65,
true
],
[
"Служебные папки в .data/ и несколько встроенных Limbo (limbo.extra); HEAD снова собирается",
"",
"c2eb69cc",
"2026-12-08",
15,
444,
42,
true
],
[
"/link: при закрытых привязках не выдавать код, а сказать об этом",
"",
"c76295bc",
"2026-12-08",
3,
19,
0,
true
],
[
"Lobby-агент на старых Paper (1.8.8, 1.12.2, 1.16.5): один jar под Java 8, книга-инструкция, исправления агента",
"",
"c09e3064",
"2026-12-08",
17,
568,
78,
true
],
[
"BouncyCastle для редких примитивов цепочки LEGACY_COMPOSITE: MD2, MD4, Tiger, BLAKE2b, Whirlpool",
"",
"78af6021",
"2026-12-08",
8,
148,
7,
true
],
[
"Discord: привязка через канал по ролям, закрытие новых привязок, кнопка помощи со ссылкой",
"",
"17c00307",
"2026-12-08",
9,
263,
7,
true
],
[
"Права через API: SessionDecisionEvent (запрет сессии и bypass для аддонов), причина входа BYPASS",
"",
"e24deec1",
"2026-12-08",
7,
178,
7,
true
],
[
"Личные переключатели игрока: вход по сессии и уведомления бота (/auth session, /auth notices)",
"",
"1e97de2b",
"2026-12-08",
15,
288,
4,
true
],
[
"Автоподбор стоимости bcrypt под железо (hashing.bcrypt-target-ms)",
"",
"9560ac7f",
"2026-12-08",
6,
168,
2,
true
],
[
"Админ-команды: история входов, сброс сессии, ручная привязка мессенджера, страницы у /pnauth ip",
"",
"0ae5fd5c",
"2026-12-08",
16,
508,
9,
true
],
[
"Боты: свои слова меню, свой антиспам и обязательная подписка на канал (Telegram) у каждого бота",
"",
"ef17dbff",
"2026-12-08",
9,
185,
6,
true
],
[
"Боты: город и страна по IP (GeoIP, выключено по умолчанию) и уведомление об успешном входе",
"",
"252179eb",
"2026-12-08",
11,
403,
48,
true
],
[
"Embedded Paper: авто-установка WorldEdit с Modrinth под схематику лобби",
"",
"a1651fec",
"2026-12-08",
6,
157,
4,
true
],
[
"Embedded Paper lobby agent: empty world, schematic paste via WorldEdit, player isolation",
"",
"d40d5450",
"2026-12-08",
9,
384,
3,
true
],
[
"Перенос паролей BaronessAuth: новый источник в AuthMigrationService",
"Добавлен Source.BARONESSAUTH (таблицы BARONESSAUTH_PROFILES/_LOGINS,\nсхема найдена в H2 .mv.db) и разбор формата пароля [тег][данные]:\nGENERIC_BCRYPT/INTERNAL_BCRYPT_V1-V2 (MCF-строка), V3-V5 (бинарный\nBouncyCastle-формат, пересобирается в MCF через bcrypt-base64),\nPLAIN_MD5/SHA256, GENERIC_SALTED_SHA256/512, GENERIC_ARGON2 и\nLEGACY_COMPOSITE (цепочка хешей, новый HashAlgorithm.LEGACY_CHAIN\nс проверкой в PasswordHasher).\n\nЧестно: цепочка поддерживает только примитивы на стандартном JCE\n(MD5/SHA-1/SHA-2/SHA-3) — шаги MD2/MD4/SHA-0/Tiger/BLAKE2b/Whirlpool/\nCRC не воспроизводятся, такой аккаунт переносится без пароля.",
"d3fa22ef",
"2026-12-08",
7,
446,
6,
true
],
[
"Разбор BaronessAuth: конфиг-классы, хеши, embedded-серверы, agent.jar_",
"Декомпиляция core.jar_ (CFR/JADX) и байткодовый анализ: полная карта\n187 конфиг-классов с дефолтами и комментариями, точная таблица\nordinal->примитив для LEGACY_COMPOSITE, устройство embedded Limbo/Paper\nсерверов (докачка бинарников, ServerService ищет готовый ServerInfo\nпо имени, а не регистрирует его сам) и находка про agent.jar_ — это\nобычный Bukkit-плагин, а не Java Instrumentation agent.",
"402ede14",
"2026-12-08",
7,
2045,
0,
true
],
[
"Один аккаунт — один прокси: срок от таймаута прокси, самоотключение, уборка следов, ручное снятие, оповещения админам, журнал и диагностика",
"",
"6d7dbc25",
"2026-12-06",
80,
4304,
430,
true
],
[
"Настройки по функциям, /premium, серверы, защита ботов, перенос из JPremium и LibreLogin, копии с заменой, HashAlgorithm",
"",
"8a804772",
"2026-12-05",
141,
2853,
2482,
true
],
[
"Настройки в корне без подпапок, тексты на классах; сверка с BaronessAuth и план новой раскладки",
"",
"80669b7a",
"2026-12-05",
96,
6352,
3607,
true
],
[
"Настройки читаются из классов файлов, промежуточные классы настроек убраны",
"- database, paper, network, servers, config, commands, security, login-methods, messengers и limbo читаются прямо из классов файлов (Config.* и PnAuthYamlConfig)\n- проверки значений переехали в классы файлов, ключи YAML не изменились\n- ошибки расширений и Hub больше не теряются: пишутся в лог\n- боты Hub соблюдают правила отвязки из messengers.yml\n- тесты для проверок настроек и сравнения при /auth reload",
"a950c606",
"2026-12-04",
138,
2274,
3333,
true
],
[
"Настройки и тексты на типизированных классах, команды и запуск разнесены по классам",
"",
"ce5b25a8",
"2026-12-04",
134,
7936,
5756,
true
],
[
"Новая раскладка настроек, режим Hub, боты, защита аккаунтов и запуск «всё или ничего»",
"",
"5f5d37db",
"2026-12-04",
265,
31604,
3333,
true
],
[
"Remove legacy MessageFileGenerator and MessageCatalog",
"",
"daf63e4b",
"2026-12-02",
8,
88,
344,
true
],
[
"Replace reflection in AuthMessagesYamlConfig with direct typed initialization",
"",
"32286708",
"2026-12-02",
2,
446,
383,
true
],
[
"Unify Proxy and Hub configuration with reload-safe messages and addon config helpers",
"",
"e26dc038",
"2026-12-02",
10,
224,
9,
true
],
[
"Manage AuthMessages via pnLibrary ConfigScope in config package and expose AuthMessagesApi",
"",
"ce904666",
"2026-12-02",
10,
568,
8,
true
],
[
"Add binary ClusterMessenger API, reply helpers, and AddonStorage byte support",
"",
"aaa1b471",
"2026-12-02",
16,
499,
6,
true
],
[
"Rename VerificationProvider methods to verify/onClose/waitingMessage and add VerificationStartedEvent",
"",
"4825ee57",
"2026-12-02",
5,
98,
19,
true
],
[
"Add Paper-style VerificationService API across shared and Hub",
"",
"04e3c1ab",
"2026-12-02",
20,
1864,
22,
true
],
[
"Persist Hub events in SQL with per-client cursors, targeted routing, and HubAddon API",
"",
"f04e3ad6",
"2026-12-02",
23,
1314,
112,
true
],
[
"Add AuthChallenge policy flow, AddonStorage, Hub addon API, and custom cluster events",
"",
"decc5b60",
"2026-12-02",
47,
1805,
461,
true
],
[
"O(1) индекс онлайн-IP, очистка слушателя Velocity и английский JavaDoc",
"Реализован OnlineIpIndex для проверки онлайн-аккаунтов по IP за O(1) (бинарные ключи IPv4/IPv6), упрощён VelocityAuthListener.onServerPostConnect и добавлена английская JavaDoc-документация для api, event и extension.",
"56dfb0e6",
"2026-12-02",
47,
522,
45,
true
],
[
"Упрощение архитектуры и реорганизация пакетов",
"Объединены прокси-поток (ProxyAuthFlow) и платформенные слушатели, удалены лишние обёртки и дубли, упорядочены подпакеты hub, message/render, flow/request, display, bungee, velocity, paper.",
"4ab2d94d",
"2026-12-02",
108,
1080,
1816,
true
],
[
"Миграция проекта с Kotlin на чистую Java 17",
"Перенесены все модули (shared, plugin, bungeecord, paper, velocity, hub) и тесты на Java 17, удалены плагины и зависимости Kotlin из Gradle.",
"e5d0e75b",
"2026-12-02",
527,
26933,
19085,
true
],
[
"Рефакторинг структуры: классы сервиса, пакеты и стиль",
"- service: AuthState разбит на классы (SessionService, AccountService,\n  SecondFactorService, AdmissionService, DialogPreferenceService),\n  общие шаги вынесены в service/core (Authenticator, OperationGuard).\n- Файлы с несколькими типами разделены, пакеты разложены по папкам\n  (config/settings, config/yaml, dialog/model, hub/client, security/*,\n  cluster/transport/*, limbo/picolimbo).\n- Добавлен .editorconfig, весь код отформатирован ktlint,\n  импорты без звёздочек, полные имена заменены импортами.",
"d0600e6b",
"2026-12-02",
308,
7917,
9415,
true
]
]
},
{
"v": "1.3.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.3.2",
"items": [
[
"release: 1.3.3, подключение к pnLibrary 0.1.0-dev.10",
"",
"884e41b6",
"2026-12-01",
5,
13,
2,
true
]
]
},
{
"v": "1.3.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.\n- Канал и автозагрузку обновлений плагина теперь решает администратор через pnLibrary.",
"prev": "v1.3.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"ba87b97c",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.3.2: pnLibrary 0.1.0-dev.7",
"",
"746f59e3",
"2026-11-26",
4,
15,
1,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: новые пакеты remote, без channel/automaticDownload/support",
"",
"ec3e4d8f",
"2026-11-26",
2,
3,
8,
true
]
]
},
{
"v": "1.3.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.3.0",
"items": [
[
"release: v1.3.1",
"",
"b53fa3d9",
"2026-11-21",
0,
0,
0,
true
],
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"6031a940",
"2026-11-21",
5,
13,
2,
true
]
]
},
{
"v": "1.3.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.2.3",
"items": [
[
"release: v1.3.0",
"",
"fa02e2f8",
"2026-11-21",
1,
4,
0,
true
],
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"a611f94d",
"2026-11-21",
6,
29,
4,
true
]
]
},
{
"v": "1.2.3",
"date": "2026-11-02",
"notes": "## Главное\n\n- Плагин работает на pnLibrary 0.0.1-dev.6: сам установит её при первом запуске, обновления, диагностика, метрики и удалённая политика идут через библиотеку.\n- Единый логгер: предупреждения и ошибки попадают в журнал и в отчёт диагностики.\n- Планировщик и логирование прокси-версии работают через общий журнал pnLibrary.",
"prev": "v1.2.2",
"items": [
[
"release: v1.2.3",
"",
"c8da6bea",
"2026-11-02",
3,
14,
1,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"79932c86",
"2026-11-01",
15,
156,
38,
true
],
[
"Метрики: подключить fast-stats",
"",
"d9545d1a",
"2026-11-01",
1,
2,
1,
true
],
[
"Метрики: bStats-проекты для BungeeCord и Velocity",
"",
"2871a7f0",
"2026-11-01",
1,
2,
2,
true
],
[
"Метрики: отдельный bStats-проект на каждую платформу",
"",
"93e19ce6",
"2026-11-01",
1,
4,
2,
true
],
[
"Подключить pnLibrary 0.0.1-dev.6: bootstrap, политика, диагностика, обновления, bStats",
"",
"c2c8d0c3",
"2026-11-01",
9,
272,
2,
true
]
]
},
{
"v": "1.2.2",
"date": "2026-09-01",
"notes": "",
"prev": "v1.2.1",
"items": [
[
"release: pnAuth 1.2.2",
"",
"41a1c2be",
"2026-09-01",
10,
360,
274,
true
]
]
},
{
"v": "1.2.1",
"date": "2026-09-01",
"notes": "",
"prev": "v1.2.0",
"items": [
[
"release: pnAuth 1.2.1",
"",
"a8278422",
"2026-09-01",
1,
1,
1,
true
],
[
"fix: load current config without mutating source file",
"",
"774f6d55",
"2026-09-01",
1,
50,
19,
true
],
[
"release: pnAuth 1.2.1 routing configuration fix",
"",
"46c9498e",
"2026-09-01",
7,
214,
34,
true
],
[
"release: pnAuth 1.2.1",
"",
"2c473e69",
"2026-09-01",
1,
12,
0,
true
],
[
"build: separate release title from body",
"",
"bd1e6e78",
"2026-09-01",
1,
5,
3,
true
],
[
"build: publish canonical release artifacts",
"",
"b5282dd4",
"2026-09-01",
1,
2,
2,
true
],
[
"build: use canonical hub artifact name",
"",
"0450e452",
"2026-09-01",
1,
1,
1,
true
],
[
"build: use canonical pnAuth artifact name",
"",
"c4102ff4",
"2026-09-01",
1,
1,
4,
true
],
[
"chore: prepare pnAuth 1.2.1 version",
"",
"bc4e7e5a",
"2026-09-01",
1,
1,
1,
true
],
[
"test: keep current sparse config unchanged",
"",
"462da3ce",
"2026-09-01",
1,
4,
4,
true
],
[
"fix: preserve current pnAuth config on startup",
"",
"4052ff9b",
"2026-09-01",
1,
7,
22,
true
],
[
"release: make pnAuth 1.2.0 publishable from Actions",
"",
"7db4ee17",
"2026-08-26",
1,
2,
2,
true
],
[
"release: pnAuth 1.2.0",
"Publish pnAuth 1.2.0 from the canonical Kotlin main branch and keep workflow_dispatch available as a fallback.",
"56bdc4c6",
"2026-08-26",
0,
0,
0,
true
],
[
"chore: add manual release workflow trigger",
"",
"6d761ce5",
"2026-08-26",
1,
1,
0,
true
],
[
"release: pnAuth 1.2.0",
"Trigger the established build-and-release workflow from the canonical Kotlin main branch.",
"faebd3c1",
"2026-08-26",
0,
0,
0,
true
]
]
},
{
"v": "1.2.0",
"date": "2026-08-26",
"notes": "",
"prev": "v1.1.0",
"items": [
[
"release: promote Kotlin pnAuth 1.2.0 to main",
"Preserve the former Java main as legacy/java and make the Kotlin 1.2.0 codebase canonical on main.",
"0ac26d23",
"2026-08-26",
0,
0,
0,
true
],
[
"release: promote Kotlin codebase to main for pnAuth 1.2.0",
"",
"b91be04c",
"2026-08-26",
500,
22451,
13829,
true
],
[
"chore: preserve current state before Kotlin migration",
"",
"11f74b42",
"2026-08-15",
18,
378,
16,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-08-22",
"notes": "",
"prev": "v1.0.0",
"items": [
[
"release: prepare pnAuth 1.1.0",
"",
"4d25e490",
"2026-08-22",
3,
157,
3,
true
],
[
"fix(ui): route retry actions and show auth results",
"",
"e08a65a2",
"2026-08-22",
10,
229,
22,
true
],
[
"fix(paper): use shared PacketEvents dialog transport",
"",
"4b098799",
"2026-08-22",
11,
75,
465,
true
],
[
"fix(paper): open auth dialogs and render configured components",
"",
"e301445c",
"2026-08-22",
20,
247,
62,
true
],
[
"feat(messages): add portable auth MiniMessage actions",
"",
"19dfbcf4",
"2026-08-22",
18,
229,
95,
true
],
[
"fix(runtime): reload config without restarting limbo",
"",
"51f21247",
"2026-08-22",
14,
144,
46,
true
],
[
"feat(config): add typed formats and title frame animations",
"",
"1cc926d9",
"2026-08-22",
12,
189,
33,
true
],
[
"fix(commands): trust console for config reload",
"",
"d8c7bb81",
"2026-08-22",
4,
23,
3,
true
],
[
"feat(config): add cross-platform reload command",
"",
"1b65aefa",
"2026-08-22",
13,
134,
19,
true
],
[
"fix(dialogs): resolve users through PlayerManager",
"",
"2f2fd21b",
"2026-08-21",
1,
5,
3,
true
],
[
"fix(dialogs): keep protocol policy outside transport",
"",
"4df20743",
"2026-08-21",
3,
4,
44,
true
],
[
"fix(dialogs): pass platform protocol to transport",
"",
"634f222c",
"2026-08-21",
3,
20,
5,
true
],
[
"docs(release): fix pnAuth Hub launch command",
"",
"73ea2f05",
"2026-08-21",
1,
1,
1,
true
],
[
"fix(dialogs): use negotiated Bungee protocol",
"",
"e662cef5",
"2026-08-21",
6,
13,
40,
true
],
[
"fix(bungee): bundle Adventure serializer SPI",
"",
"c6a6c724",
"2026-08-21",
2,
39,
2,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-08-21",
"notes": "",
"prev": "",
"items": [
[
"feat: make security invalidation durable across cluster nodes",
"",
"ba3aff21",
"2026-08-21",
8,
239,
8,
true
],
[
"feat: complete standalone Paper auth routing and integration guide",
"",
"0af8799c",
"2026-08-21",
7,
407,
7,
true
],
[
"feat: add secure multi-node auth hub and cluster sync",
"",
"50c3c4d8",
"2026-08-21",
41,
2222,
26,
true
],
[
"feat: unify message rendering and add external verification",
"",
"6f1ffc20",
"2026-08-21",
14,
610,
249,
true
],
[
"build: restore generated Velocity plugin metadata",
"",
"d1690cbd",
"2026-08-21",
2,
4,
23,
true
],
[
"fix: stabilize native dialogs and Velocity packaging",
"",
"48af76dc",
"2026-08-21",
4,
47,
74,
true
],
[
"merge: security hardening",
"",
"8be22ca9",
"2026-08-18",
0,
0,
0,
true
],
[
"security: harden yaml + downloads; remove debug leaks",
"",
"63e64cf7",
"2026-08-18",
6,
86,
46,
true
],
[
"merge: deduplicate proxy bootstrap",
"",
"d29af2a2",
"2026-08-18",
0,
0,
0,
true
],
[
"refactor: deduplicate proxy bootstrap helpers",
"",
"3c818e6b",
"2026-08-18",
5,
69,
58,
true
],
[
"merge: platform runtime builders",
"",
"06975d09",
"2026-08-18",
0,
0,
0,
true
],
[
"refactor: platform runtimes via builders",
"",
"dc158e7e",
"2026-08-18",
9,
682,
406,
true
]
]
}
],
"readme": ""
},
{
"id": "pnLibrary",
"kind": "Библиотека",
"platform": "Paper, Velocity, BungeeCord",
"text": "Общая основа всех плагинов: обновления, настройки, команды, меню.",
"docs": false,
"rel": [
{
"v": "",
"date": "2026-12-06",
"items": [
[
"Права Access (FALSE/TRUE/PERMISSION), enum в yml без кавычек, имя игрока и права на Velocity/Bukkit",
"",
"f41f8daa",
"2026-12-06",
10,
138,
14,
true
],
[
"Конфиги: к настройке со своим комментарием не дописывается список значений enum",
"",
"d2b2e46f",
"2026-12-04",
1,
2,
1,
true
],
[
"Конфиги: разделы и строки, время в неделях, месяцах и годах, звук на Velocity (0.1.0-dev.14)",
"",
"c9e328d4",
"2026-12-04",
23,
736,
34,
true
]
]
},
{
"v": "0.1.0-dev.13",
"date": "2026-12-02",
"notes": "Конфиги: элементы YAML-списков пишутся с отступом под ключом.",
"prev": "v0.1.0-dev.12",
"items": [
[
"release: 0.1.0-dev.13",
"",
"b27a2a2b",
"2026-12-02",
3,
57,
1,
true
],
[
"Конфиги: отступ у элементов YAML-списков",
"",
"35e27939",
"2026-12-02",
3,
11,
1,
true
]
]
},
{
"v": "0.1.0-dev.12",
"date": "2026-12-02",
"notes": "Свои консольные карточки для плагинов: context.getMessages().card(...), режимы STANDARD, SOLID и ALERT, дерево CardTree; у всех карточек черта по ширине шапки, жирные заголовок и статус, перенос длинных строк.",
"prev": "v0.1.0-dev.11",
"items": [
[
"release: 0.1.0-dev.12",
"",
"ddf28597",
"2026-12-02",
3,
57,
1,
true
],
[
"Свои консольные карточки для плагинов: PluginMessages.card, режимы STANDARD/SOLID/ALERT",
"",
"d560571e",
"2026-12-02",
20,
939,
52,
true
]
]
},
{
"v": "0.1.0-dev.11",
"date": "2026-12-02",
"notes": "Ждущие слушатели событий и PlayerLoginCheckEvent, /pn bus waiting, Kotlin subscribeSuspend; title и bossbar на Bukkit, BungeeCord и Velocity; Maven-публикация spi.",
"prev": "v0.1.0-dev.10",
"items": [
[
"release: 0.1.0-dev.11",
"",
"7c730089",
"2026-12-02",
2,
56,
0,
true
],
[
"События: ждущие слушатели и проверка входа; title и bossbar для pnAuth",
"- Слушатель может вернуть CompletionStage, событие дождётся его без занятого потока.\n- PlayerLoginCheckEvent на Bukkit, BungeeCord и Velocity.\n- /pn bus waiting, кнопка «Сейчас ждут», Kotlin subscribeSuspend.\n- Title, clear, reset и bossbar через аудитории Bukkit, Bungee и Velocity.\n- Maven-публикация modules/spi, версия 0.1.0-dev.11.",
"6ec0fa73",
"2026-12-02",
55,
1194,
96,
true
]
]
},
{
"v": "0.1.0-dev.10",
"date": "2026-12-01",
"notes": "Шина событий: общий EventPublisher (sync, async, executor) в EventService и EventScope, @DispatchOnly; расширения: reload; логгер [плагин@модуль]; настройка плагина при регистрации.",
"prev": "v0.1.0-dev.9",
"items": [
[
"release: 0.1.0-dev.10",
"",
"d090201e",
"2026-12-01",
3,
57,
1,
true
],
[
"События: async-вызовы в EventScope, @DispatchOnly; расширения: reload; тесты и документы",
"",
"f41e61f6",
"2026-12-01",
15,
279,
20,
true
],
[
"Шина событий: общий EventPublisher, убраны register/subscribe с pluginId из EventService; javadoc логгера",
"",
"4cd5dcc2",
"2026-11-30",
5,
24,
45,
true
],
[
"Логгер [плагин@модуль] без дубля, PluginRegistration.getLogger, настройка плагина при регистрации, правки загрузок зависимостей",
"",
"925f8fef",
"2026-11-30",
35,
980,
111,
true
]
]
},
{
"v": "0.1.0-dev.9",
"date": "2026-11-28",
"notes": "Один вызов minecraft { } для версий Minecraft, читаемый ключ модуля плагин@модуль, каналы на Key, плейсхолдеры root/bare, библиотеки модуля через libraries(), карточки консоли.",
"prev": "v0.1.0-dev.8",
"items": [
[
"release: 0.1.0-dev.9",
"",
"d7fefaf9",
"2026-11-28",
3,
57,
1,
true
],
[
"Один вызов minecraft { } для версий, читаемый ключ модуля плагин@модуль, javadoc каналов",
"",
"0e9e5593",
"2026-11-28",
24,
210,
207,
true
],
[
"Слияние feature/placeholder-root-group: root = true, bare = true, выпуски 0.1.0-dev.7 и dev.8",
"",
"6984d5d4",
"2026-11-28",
0,
0,
0,
true
],
[
"Карточки версии Minecraft и раздельный запрет запуска выше проверенной версии",
"- allowForceNewer(boolean): запрет или разрешение ручного запуска только выше проверенной версии.\n- NewerAction.BLOCK больше не ослабляется WARN_ONLY, который относится к старым версиям.\n- Карточки в консоль: новая версия, старая версия при WARN_ONLY, ручной запуск,\n  отключённый модуль (DISABLE_MODULE); последняя строка говорит, остановлен плагин или модуль.",
"e01db1c7",
"2026-11-28",
11,
204,
11,
true
],
[
"Порядок в api/chat и audience, перемещение игроков, карточки консоли и настройки",
"- Модуль обновлений, SPI и прочие плоские папки разложены по подпапкам.\n- Прокси: connect, getPlayers, sendPlayers, команды servers send и sendall.\n- allowForce(false) и карточка остановки по версии Minecraft на модуле console.\n- Единая шапка Плагин@модуль версия и блок поддержки во всех карточках.\n- Напоминание об обновлении одной строкой вместо полной карточки.\n- Автозагрузка зависимостей всегда включена, параметр убран.\n- Убраны настройки journal-foreign-plugins, no-permission-message, downloads.enabled;\n  updates.check-interval ограничен 6 часами.",
"4635841b",
"2026-11-28",
483,
3697,
1643,
true
],
[
"Каналы на Key, серверы на лету, модуль Kotlin, запуск прокси и порядок в платформах",
"- Каналы: имя канала это Key Adventure, общая основа NetworkChannelOf/ServerChannelOf, кодеки (compressed, listOf, split), раскладка по папкам, ошибки слушателей идут в PnLogger\n- NetworkProxy.addServer/removeServer, команда /pnproxy servers add|remove, право pnlibrary.servers.manage\n- Модуль modules/kotlin: расширения для служб, событий, кодеков, команд, каналов и кулдаунов\n- Запуск Velocity и Bungee: ProxyStartup и ProxyLifecycle, VelocityStartup/BungeeStartup, слушатели одним close(), метрики Velocity в трёх классах\n- Описание плагина для меню берётся из одного места (OwnerInfo.of), без дублей в NetworkProxy\n- Документация: docs/channels.md, docs/kotlin.md, docs/network.md, AGENTS.md",
"395e662f",
"2026-11-27",
155,
4898,
524,
true
],
[
"Плейсхолдеры: группа без слова (@Placeholders(root = true)) и предупреждение про _ в слове для PlaceholderAPI",
"",
"60edd15b",
"2026-11-26",
15,
359,
21,
true
]
]
},
{
"v": "0.1.0-dev.8",
"date": "2026-11-26",
"notes": "Аргумент плейсхолдера прямо под группой (@Placeholder(bare = true)): возвращает адреса вида %плагин_группа_значение% без слова-связки.",
"prev": "v0.1.0-dev.7",
"items": [
[
"release: 0.1.0-dev.8",
"",
"5dc60f38",
"2026-11-26",
3,
57,
1,
true
],
[
"Плейсхолдеры: bare = true, аргумент прямо под группой (keys.<кейс>, player.<имя>.<ключ>)",
"",
"5ac963bc",
"2026-11-26",
10,
191,
2,
true
]
]
},
{
"v": "0.1.0-dev.7",
"date": "2026-11-26",
"notes": "API поколения 3: библиотека обновляется всегда, плагин по API; пауза до 5 дней; перезапуск после обновления; отчёт /pn debug на catbox, litterbox, gofile; код на Java 8.",
"prev": "v0.1.0-dev.6",
"items": [
[
"release: 0.1.0-dev.7",
"",
"8ec602aa",
"2026-11-26",
3,
57,
1,
true
],
[
"API поколения 3: перенос PolicyErrorAction ломает бинарную совместимость с dev.6",
"",
"27ed5bc0",
"2026-11-26",
2,
2,
2,
true
],
[
"Правила API при обновлении: библиотека всегда, плагин по API; публикация Maven и CI без Kotlin",
"- Библиотека обновляется до нового релиза даже при подъёме API; плагин ставится только под API библиотеки, иначе помечается «ждёт библиотеку» или «не поддерживает API».\n- Maven: убрана зависимость от Dokka, исправлен javadoc (publishToMavenLocal снова работает).\n- tools/api: проверка поколения API читает PnLibraryApi.java.",
"054b9a37",
"2026-11-26",
27,
595,
90,
true
],
[
"Раскладка по папкам, чистка Java, обновления: пауза до 5 дней, перезапуск, загрузка отчёта",
"- Файлы разложены по папкам по смыслу (core, updates, api/remote на context и result со старыми импортами политик), удалён audienceB2.\n- Java-чистка: проверки null, Locale.ROOT, split с -1, лямбды, diamond.\n- Обновления: подготовленный план не сбрасывается в «доступно», revision растёт, откат без плана, isClosed без умолчания; автозагрузка всегда включена, остаётся пауза до 5 дней.\n- Перезапуск после обновления: настройки auto, max-players, quiet-time, режим «когда игроков не больше N», автоперезапуск, важные объявления с прокси (/pn notices и страница в GUI).\n- Отчёт /pn debug всегда грузится на сайт: catbox, litterbox, gofile; file.io убран.\n- Из настроек убраны таймауты обновлений и разрешения папок загрузок.",
"4ed6056f",
"2026-11-26",
1098,
6166,
5444,
true
],
[
"Перенос библиотеки с Kotlin на Java 8",
"Весь код (common, spi, api, features, updates, platforms, core) переписан на Java в стиле Paper:\nодин тип в файле, геттеры getX/isX, @NotNull/@Nullable, Javadoc, значения по умолчанию через перегрузки.\nИз сборки убраны плагин Kotlin, kotlin-stdlib, spotless/ktlint и Dokka; apiCheck работает без Kotlin-плагина.\nAdventure поднят до 4.21.0. Добавлены docs/java-migration.md, scripts/verify.sh и табло прогресса,\nобновлены AGENTS.md и документы. Черновик audienceB2 на Java пока нигде не подключён.",
"92a7f520",
"2026-11-26",
3476,
187137,
109706,
true
],
[
"API в стиле Paper: реестры, кулдауны, скачивания, compat, плейсхолдеры по папкам, Adventure 4.21.0, черновик audienceB2 на Java",
"",
"944fc12d",
"2026-11-25",
415,
6461,
3541,
true
],
[
"Аудитории: чистка core, общий ForwardingAudience для сендеров, тесты запасного пути 1.8",
"- api.player и api.sender объединены в api.audience (PlayerFeatures, Senders, Delivery)\n- Сендеры Bukkit и прокси наследуют ForwardingAudience.Single\n- Тест доставки без Adventure (сообщение, hex-цвет, титул)\n- Разбиты крупные классы core (плейсхолдеры, справка, каталог обновлений, конфиги)",
"72fca378",
"2026-11-24",
189,
4531,
2230,
true
],
[
"dev: рабочее окружение pnFolder для Windows и Ubuntu",
"Скрипты dev.ps1, menu.ps1 и install.ps1 для Windows, dev.sh и install.sh для Ubuntu, local.init.gradle\nи README. Собрать библиотеку локально, собрать плагины против неё, проверить и показать изменения API,\nвключить защиту от push в main и тегов. Репозитории плагинов лежат рядом с pnLibrary.",
"efacfd08",
"2026-11-23",
9,
1748,
0,
true
],
[
"Аудитории на Adventure Audience, игроки в api.player, чат без подпапки style",
"- Убраны LibraryAudience и AudienceSender: везде обычный Adventure Audience. Имя, права и вид отправителя\n  читаются расширениями из api.sender (name, id, isPlayer, isConsole, hasPermission), платформы отдают\n  их через senderPointers. LibraryAudience.dynamic заменён dynamicAudience.\n- Пакета api.audiences нет: LibraryPlayer, ItemQuery, PlayerEffect, PlayerParticle, PlayerCapability, Delivery\n  и PlayerService лежат в api.player. PnLibrary.audiences стало PnLibrary.players. Адаптеры и сервисы\n  платформ переименованы под Player.\n- Чат: подпапка style убрана, ChatTone, ChatNotice и ConfirmChoice в одном файле ChatMessages.kt.\n- Тесты, apiDump, CHANGELOG и документация обновлены.",
"55576b37",
"2026-11-23",
178,
1012,
1155,
true
],
[
"Плейсхолдеры: владелец, видимость на аннотациях, вложенность; действия с владельцем; без PluginAccess",
"- Плейсхолдеры: движок с деревом, Reply, владелец плагин/модуль, видимость MODULE/PLUGIN/ALL на @Placeholder и @Placeholders,\n  адрес с владельцем (~, ~~, ~~~, плагин/модуль@), вложенные плейсхолдеры до 16 уровней, форматы и конвертеры без видимости.\n- Действия, требования и функции: владелец и видимость, ближайший побеждает, снимаются с модулем.\n- Удалён PluginAccess (валюты, настройки).\n- Команды и меню: /pn placeholders info, /pn actions, право pnlibrary.actions; test видит скрытые плейсхолдеры.\n- Примеры (Example10), документация, CHANGELOG, тесты.",
"2f413daa",
"2026-11-23",
233,
5955,
6108,
true
],
[
"README: как получить pnLibrary для сборки плагина без Maven Central",
"",
"d00b0aa4",
"2026-11-21",
1,
14,
0,
true
]
]
},
{
"v": "0.1.0-dev.6",
"date": "2026-11-21",
"notes": "API поколения 2 (несовместим с dev.5). Зависимости плагинов с вариантами файлов и лимитом размера, меню «Что не хватает», команды /pn deps, кулдауны, конфигурации и меню, много тестов.",
"prev": "v0.1.0-dev.5",
"items": [
[
"release: 0.1.0-dev.6",
"",
"3656ef92",
"2026-11-21",
2,
56,
0,
true
],
[
"Тест часовых поясов не зависит от пояса машины: проверка строки По умолчанию идёт для пояса по умолчанию",
"",
"3fe4691b",
"2026-11-21",
1,
4,
1,
true
],
[
"Влить next в main: ремастер, API поколения 2, версия 0.1.0-dev.6",
"Код взят из next, данные релизов (.pnlibrary) и ссылка поддержки Discord оставлены из main.",
"cff8e915",
"2026-11-20",
0,
0,
0,
true
],
[
"Версия 0.1.0-dev.6, поколение API 2",
"",
"c62b2fae",
"2026-11-20",
4,
4,
3,
true
],
[
"Влить claude/experiment-structure в next",
"",
"cd2758e9",
"2026-11-20",
0,
0,
0,
true
],
[
"Влить claude/structure-cleanup в next",
"",
"4055f80e",
"2026-11-20",
0,
0,
0,
true
],
[
"Ремастер: зависимости с вариантами и maxBytes, меню \"Что не хватает\", кулдауны, тесты, стиль, сборка",
"- Зависимости плагинов: файлы под платформу и версию Minecraft (variant) со своей ссылкой и SHA-256, maxBytes для одного файла, без SHA берётся первая ответившая ссылка.\n- Меню: экран \"Что не хватает\", переключатель автозагрузки; команды /pn deps, /pn deps install, /pn deps auto.\n- Кулдауны: чистка просроченных записей, active и clear(subject), docs/cooldowns.md.\n- ConfigPaths вынесен из ConfigurationServiceImpl; фатальные ошибки больше не глотаются в реестре команд и контроллере модуля.\n- Много новых тестов (команды, меню, ссылки, обновления, зависимости модулей, чат, кулдауны).\n- Исправлен реестр публичных модулей (gradle/public-modules.properties), обновлены дампы API, приведён стиль (порядок импортов, строки до 160 знаков).",
"0321d475",
"2026-11-20",
375,
4186,
1361,
true
],
[
"Библиотеки модулей: источники, область загрузки, платформы, диск плагинов, единый формат плейсхолдеров {...}",
"- ModuleLibrary: список источников source { link | repository } с суммой, именем и описанием, Maven Central в конце, LibraryScope, platforms, title/description\n- Загрузка по источникам с понижением приоритета недавно упавших (в памяти)\n- Диск плагинов: /pn modules disk, экран меню, размер и место библиотек\n- Меню библиотек: выбор плагина, принадлежность, путь от корня сервера\n- Плейсхолдеры в тексте: одни скобки {имя}, {плагин/модуль:путь}, {papi:имя}; квадратные скобки больше не плейсхолдер\n- Исправлены: NPE логгера метрик, владелец журнала RuntimeFeatureSet, слот кнопки Диск и конфликт слота Сеть",
"1c3d477b",
"2026-11-20",
62,
2004,
141,
true
],
[
"Раскладка пакетов API и ядра, задачи с подзадачами и лагом, выбор сборки Java в обновлениях, управление модулями (PluginModule, /pn modules, меню)",
"",
"ab520465",
"2026-11-19",
578,
7456,
4672,
true
],
[
"Reorganize events into subpackages, add listenOnce, tidy scenarios, remove unused imports",
"",
"0d253a1e",
"2026-11-18",
65,
426,
346,
true
],
[
"Новая система действий и требований, удаление Activity API, правки тестов платформ",
"- api.actions переписан: Action.run возвращает ActionResult (Done, Stopped, Failed), откат через onUndo, attempt с обработчиками по коду ошибки, set, call, random.\n- api.checks заменён на api.requirements: Requirement и Verdict, движок выражений Expression, требования expression и ref.\n- Деньги в сценариях: charge, give, balance; слова регистрирует сама библиотека.\n- Определения по имени (define, defineRequirement, defineFunction) на модуль или на библиотеку с политикой конфликтов.\n- Регистрация типов конфигов: ConfigTypeConflict (FAIL, KEEP, REPLACE) и registerEach.\n- Удалён Activity API, его заменяет observability.\n- Убрана заглушка совместимости в DiagnosticsService.\n- Тесты Bukkit и Velocity подогнаны под новые классы.",
"06503b7f",
"2026-11-18",
93,
3167,
4817,
true
],
[
"Bungee: разнесение по пакетам и BungeeNetworkServer, правки Bukkit и Paper, AGENTS.md",
"- bungee: диагностика, ссылки, метрики и сеть разложены по пакетам, добавлен BungeeNetworkServer\n- bukkit и paper: правки команд, меню, задач и Folia-моста\n- velocity: удалён лишний MANIFEST.MF\n- AGENTS.md обновлён",
"f2ebd2b9",
"2026-11-18",
29,
174,
281,
true
],
[
"Слои audiences и proxy, чистка комментариев и правки команд, ссылок и задач",
"- audiences: AudienceSender, PlayerCapability, PlayerEffect и PlayerParticle вынесены в отдельные файлы, у API описания с примерами\n- proxy и CommandSender: описания и примеры, слои Audience -> Sender -> Player -> NetworkPlayer\n- PnLibraryConfig: cooldownMessage и commandFailedMessage\n- core, spi, velocity, bukkit/integration: убраны комментарии, описывающие очевидное, оставлены только причины решений\n- исправления в маршрутизации команд, правах LinkSecret и учёте закрытия в адаптерах",
"264604f3",
"2026-11-18",
46,
317,
608,
true
],
[
"Добавить PnLoggerBuffer и улучшить систему логирования Bukkit",
"- Новый PnLoggerBuffer: один метод log(level, message, error?) с @JvmOverloads;\n  до инициализации библиотеки пишет в нативный логгер и буферизует,\n  после — flush() воспроизводит записи через PnLogger.record() в журнал\n- Новый PnLogger.record(level, message, error?): запись в журнал на оригинальном\n  уровне без вывода в консоль (убирает хак с context[\"level\"])\n- DiagnosticCapture.captureOnly(): внутренний метод для journal-only записи\n- ModuleLogging: переопределяет record() через captureOnly()\n- BukkitAudienceService, PaperCommandSupport: используют PnLoggerBuffer",
"cb792285",
"2026-11-17",
74,
1004,
694,
true
],
[
"refactor: переименование файлов, устранение дублирования, реструктуризация",
"- Переименования: JournalLayout→JournalConstants, BusCommandSettings→BusConstants,\n  MenuLayout→MenuConstants, SecureConfigurationFileReader→SecureConfigReader,\n  Report→ObservabilityReport, LegacyLayoutMigration→LegacyPathsMigration\n- Выделены отдельные файлы: ChatTone, ChatReader, ActivitySeverity\n- Перемещения: ConsoleStyle→core/text, cleanup/*→core/exceptions, ui/layout→paths\n- Переименован модуль minecraft-localization-api→localization-api\n- Создан CoreFormatting.kt: единое место для shortName, nanosText, dayTitle,\n  wrapText, BAR_WIDTH, WRAP_WIDTH, DAY, NANOS_PER_MICRO/MILLI\n- Удалены дублирующиеся реализации из BusChat, MenuText, JournalRows",
"e03a3c34",
"2026-11-16",
131,
240,
247,
true
],
[
"Настройки библиотеки: переключалка как у языка, список всех часовых поясов, русские переключатели, Команды.txt",
"",
"f281669c",
"2026-11-15",
36,
1474,
73,
true
],
[
"Clean up structure, move state into data/, replace config files with a settings registry",
"Structure and code:\n- merge single-file core packages, split flat packages into subfolders\n- remove dead code, duplicates and !! usages; stateless objects become extensions\n- shared proxy adapter, proxy command context and tracking task adapter\n- split UpdateResolver and UpdateServiceImpl.register, share SQL dump writer\n\nStorage:\n- all library state lives in plugins/pnLibrary/data/ (LibraryPaths), with one-time\n  migration of the old layout\n- update choices and pauses share one file, updates/preferences.json\n\nSettings:\n- config.yml and downloads.yml are gone; settings.json is driven by one registry\n- /pn settings list|get|set|reset and a menu screen, also through the proxy menu\n- excluded-paths is removed; @ConfigSecret stays\n- support note no longer written into configuration files\n- Помощь.txt and Настройки.txt are regenerated on every start",
"67e48f6b",
"2026-11-15",
265,
4129,
2354,
true
],
[
"Переименования: модуль spi, пакеты модуля updates",
"- modules/runtime-spi переименован в modules/spi (проект, артефакт, файл spi.api)\n- пакеты модуля updates: org.pnfolder.pnlibrary.core.updates.* стали org.pnfolder.pnlibrary.updates.*\n- меню и команды обновлений остались в core.updates.catalog\n- обновлены Main-Class установщика, документация и скрипты tools/api",
"7dd2431f",
"2026-11-15",
182,
322,
322,
true
],
[
"Стиль: константы меню по экранам, понятные имена функций, английские комментарии",
"- константы MenuLayout перенесены в файлы, где используются; неиспользуемая удалена\n- функции style переименованы: timeLeft, clockTime, clockStamp, progressBar, wrapText, errorReason, menuTitle, menuFrame, nanosText\n- комментарии новых файлов переведены на английский",
"aa2c81e8",
"2026-11-15",
30,
203,
242,
true
],
[
"Чистка структуры: модули в core, подпапки, отправка отчётов выключена по умолчанию",
"- модули upload, link, journal, events, placeholders слиты в core\n- каталог обновлений (меню и команды) перенесён из updates в core\n- крупные пакеты разложены по подпапкам: menu, link, placeholders, downloads,\n  updates/engine, updates/databases, bukkit runtime\n- загрузчики отчётов используют общий UploadHttp, файл отправляется потоком\n- ConfigurationServiceImpl разрезан: OwnedConfig, ManagedConfigFile, runAll\n- upload = false по умолчанию\n- в сообщениях о загрузке зависимостей корень команды pnproxy на прокси",
"51568c1b",
"2026-11-15",
316,
1262,
885,
true
],
[
"Конфигурации в меню, зависимости с зеркалами, команда /pn deps",
"- Меню /pn gui: конфигурации по плагинам, модулям и файлам, фильтры, страницы, полный путь класса.\n- Настройки: @ConfigStep, @ConfigDuration, @ConfigHint, редактор числа, список выбора с листанием.\n- Зависимости: несколько источников без SHA-256 с взаимной сверкой, запоминание хэша, автозагрузка по умолчанию,\n  выбор администратора в данных (не в конфиге), /pn deps install <код>, переключатель в меню.\n- Paper: аргумент-слово читается до пробела (id вида плагин/модуль:файл и значения с «;»).\n- Расширения через extensions { }, каталог конфигов, правка настроек из игры.",
"7320d130",
"2026-11-15",
109,
5395,
586,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"59a6f8c3",
"2026-11-11",
1,
1,
1,
true
],
[
"Support link: https://discord.gg/jfjxY6Q57",
"",
"9a481a28",
"2026-11-11",
1,
1,
1,
true
],
[
"Revert to the repository state of 8 November 2026 (466334f)",
"Restores the tree to 466334ff98032a6953c411a730a9017398e0f81f. History is kept, nothing is rewritten.",
"52631c01",
"2026-11-11",
526,
1997,
10512,
true
]
]
},
{
"v": "0.1.0-dev.5",
"date": "2026-11-10",
"notes": "Исправлена ссылка на Discord поддержки.",
"prev": "v0.1.0-dev.4",
"items": [
[
"release: 0.1.0-dev.5",
"",
"5d78db5a",
"2026-11-10",
3,
57,
1,
true
],
[
"Ссылка поддержки: discord.gg/wYgprUUMhm",
"",
"033be895",
"2026-11-10",
1,
1,
1,
true
]
]
},
{
"v": "0.1.0-dev.4",
"date": "2026-11-10",
"notes": "Исправлен запуск на серверах со старым Adventure (Paper 1.16.5): MiniMessage необязателен. Vault не шумит до загрузки Essentials. Ссылка поддержки читается из библиотеки. Строка поддержки в уведомлении об обновлении.",
"prev": "v0.1.0-dev.3",
"items": [
[
"release: 0.1.0-dev.4",
"",
"ec179f45",
"2026-11-10",
3,
57,
1,
true
],
[
"Changelog: ссылки поддержки и Vault",
"",
"92b26f18",
"2026-11-10",
1,
2,
0,
true
],
[
"Ссылки поддержки читаются из библиотеки, строка поддержки в уведомлении об обновлении, Vault не шумит до загрузки Essentials",
"",
"7b4e1442",
"2026-11-10",
4,
58,
3,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"b38c1483",
"2026-11-10",
1,
1,
1,
true
],
[
"MiniMessage необязателен: на старом Adventure сервера включается упрощённый разбор",
"",
"57863e5b",
"2026-11-10",
6,
263,
10,
true
]
]
},
{
"v": "0.1.0-dev.3",
"date": "2026-11-10",
"notes": "Копии баз только по нужным таблицам, ошибки не теряются молча, права связи проверяет получатель, ускорение журнала, валюты и плейсхолдеров, исправлен запуск лёгкого universal (MiniMessage).",
"prev": "v0.1.0-dev.2",
"items": [
[
"release: 0.1.0-dev.3",
"",
"171e3c96",
"2026-11-10",
3,
57,
1,
true
],
[
"Лёгкий universal: Libby скачивает MiniMessage и plain/gson-сериализаторы Adventure; журнал и changelog",
"",
"045d7ac0",
"2026-11-10",
4,
75,
2,
true
],
[
"Документация: какие модули подключать и локальная сборка без публикации",
"",
"fa935b88",
"2026-11-10",
2,
58,
0,
true
],
[
"Публикация: без ключа подписи артефакты публикуются неподписанными, чтобы работал publishToMavenLocal",
"",
"cc4cf987",
"2026-11-10",
24,
48,
24,
true
],
[
"Скорость: индекс шаблонных плейсхолдеров по владельцу, кеш закодированных транзакций валюты, JournalReader, тесты onRequest и кеша голов",
"",
"7c5ddf1c",
"2026-11-10",
17,
611,
112,
true
],
[
"Ошибки уровня ERROR и выше без исключения тоже уходят в трекер ошибок",
"",
"5d71c9c1",
"2026-11-10",
2,
20,
1,
true
],
[
"Скорость: пакетная запись журнала, быстрый буфер логов, групповой коммит валюты, индекс плейсхолдеров, кеши Wildcards и конфигов, поиск перевода, одна проверка HMAC на кадр; тесты эквивалентности и счётчики",
"",
"1f06ce3d",
"2026-11-10",
49,
3182,
560,
true
],
[
"Ошибки не теряются молча: логирование сбоев в журнале, статистике, задачах, закрытии платформ, валютах, плейсхолдерах; keepFor для записей наблюдений и даты в отчёте поддержки",
"",
"9e7d4f84",
"2026-11-10",
67,
781,
112,
true
],
[
"Безопасность: права проверяет получатель связи, link.key с правами 600, каталог релизов не из jsDelivr первым, битый журнал не блокирует обновления, доверенные хосты скачивания, имя JAR pnLibrary-*, @ConfigSecret в списках и картах, скрытие в неразбираемых файлах, уникальные имена в отчёте",
"",
"a5a0e6ab",
"2026-11-08",
32,
407,
70,
true
],
[
"Копии баз: Postgres возвращается одной транзакцией, enum-типы, параметры последовательностей, внешние ключи вне маски; MySQL: переносы строк в литералах, пачки INSERT по размеру; приватные права на файлы копий",
"",
"36f5fef9",
"2026-11-08",
17,
292,
20,
true
],
[
"Копии баз: Mongo-индексы сохраняют partialFilterExpression и collation, тесты копий и хранилища, KDoc в updates",
"",
"3a911d74",
"2026-11-08",
16,
192,
6,
true
],
[
"KDoc на классах и публичных членах, разбиты длинные методы (журнал, снимки конфигов, Mongo, YAML, локализация), потокобезопасная загрузка драйверов, снимок конфигов не оставляет пустую папку при сбое",
"",
"c68d455c",
"2026-11-08",
280,
1516,
570,
true
],
[
"Документация и комментарии: KDoc публичного API, сверка docs с кодом, исправлены workflows релиза, журнал и changelog",
"",
"bb2ce7d3",
"2026-11-08",
79,
399,
235,
true
],
[
"Конфиг: база описывается на полях, @BackupDatabase на поле с именем базы, без аннотаций на классе",
"",
"53544afb",
"2026-11-07",
3,
48,
15,
true
],
[
"Конфиг: несколько @BackupDatabase на одном классе, поля привязываются к базе через database",
"",
"a02a0d2d",
"2026-11-07",
6,
83,
15,
true
],
[
"Релиз: universal-full попадает в файлы релиза и checksums.sha256",
"",
"8685e7fa",
"2026-11-07",
2,
4,
3,
true
],
[
"Обновления: библиотека обновляется тем же вариантом сборки (universal остаётся universal)",
"",
"1fba263c",
"2026-11-07",
2,
11,
3,
true
],
[
"Обновления: меню копий по плагинам и датам, выдача файлов копии (кнопка и команда files), маски * в tables",
"",
"ebf44591",
"2026-11-07",
20,
184,
16,
true
],
[
"Обновления: копия базы только по указанным таблицам и коллекциям (tables, @BackupTable)",
"",
"913d0b18",
"2026-11-07",
17,
127,
32,
true
],
[
"PostgreSQL: при возврате сначала удаляются все таблицы, потом создаются последовательности (иначе serial ломал возврат поверх существующей базы)",
"",
"279d6f59",
"2026-11-07",
1,
2,
1,
true
],
[
"Обновления: копия и возврат PostgreSQL, общий JdbcConnections и SqlScriptRestore",
"",
"7f863622",
"2026-11-07",
20,
362,
66,
true
],
[
"Обновления: копия и возврат MongoDB; необязательные библиотеки (драйверы, ECJ) грузятся через Libby только при первом использовании",
"",
"d8605507",
"2026-11-07",
26,
351,
102,
true
],
[
"Обновления: копия и возврат баз MySQL/MariaDB (@BackupDatabase, @DatabaseField), экран и команда возврата",
"",
"835f9669",
"2026-11-07",
34,
802,
7,
true
],
[
"Обновления: плагин сам выгружает данные (MySQL) перед обновлением, откат их не восстанавливает",
"",
"d3fe8a87",
"2026-11-06",
8,
87,
2,
true
],
[
"Обновления: резервные копии с типом и именем, хранение 30 дней, удаление, напоминания в чат на прокси",
"",
"f10739c0",
"2026-11-06",
23,
423,
34,
true
],
[
"Обновления: документация без updates.yml, шапка config.yml с командами и правами",
"",
"a33de6a3",
"2026-11-06",
6,
104,
25,
true
],
[
"API: setAutomaticDownloadForAllPlugins",
"",
"87d0441b",
"2026-11-06",
1,
1,
0,
true
],
[
"Обновления: убран updates.yml и список ignored; автообновление по умолчанию включено, set all auto; напоминания по своему интервалу (консоль и чат админам)",
"",
"decae215",
"2026-11-06",
20,
269,
369,
true
]
]
},
{
"v": "0.1.0-dev.2",
"date": "2026-11-06",
"notes": "Политики компилируются без JDK: ECJ грузит Libby. Убран sha256 политики. Сбои среды не уходят в телеметрию.",
"prev": "v0.1.0-dev.1",
"items": [
[
"release: 0.1.0-dev.2",
"",
"466334ff",
"2026-11-06",
3,
57,
1,
true
],
[
"Политики: ECJ для JRE без javac грузится через Libby на старте, а не собственным загрузчиком",
"",
"53df9edc",
"2026-11-06",
18,
138,
190,
true
],
[
"Политики: на JRE без javac библиотека скачивает ECJ и компилирует им; сбой среды не уходит в телеметрию",
"",
"83f7b779",
"2026-11-06",
15,
279,
33,
true
],
[
"Политика: нехватка JDK или интернета на сервере логируется как предупреждение, а не как ошибка в телеметрию",
"",
"2638b699",
"2026-11-06",
3,
23,
3,
true
],
[
"Удалён RemotePolicySettings.sha256 и проверка хеша политики; пример подключения плагина",
"",
"e3234af0",
"2026-11-06",
7,
145,
31,
true
]
]
},
{
"v": "0.1.0-dev.1",
"date": "2026-11-05",
"notes": "New core: layered api/core/platforms, link/events/journal/placeholders/upload modules, unified logger with CRITICAL level, proxy link rollback, more tests.",
"prev": "v0.0.1-dev.6",
"items": [
[
"release: 0.1.0-dev.1",
"",
"7ba801ff",
"2026-11-05",
2,
56,
0,
true
],
[
"AGENTS.md: решения по локализации и пакетам core",
"",
"f71853a0",
"2026-11-05",
1,
1,
0,
true
],
[
"Логгер: уровень CRITICAL и PnLogger.critical; исправлен путь HexColors в тесте соглашений",
"",
"76e0019b",
"2026-11-05",
13,
25,
9,
true
],
[
"Консоль: успех помечается [OK], чтобы его было видно среди info",
"",
"caa8a302",
"2026-11-05",
3,
30,
1,
true
],
[
"DiagnosticCapture.observe: флаг includeJournal заменён методом observeWithoutJournal",
"",
"4e960264",
"2026-11-05",
3,
15,
8,
true
],
[
"AGENTS.md: журнал сессии (логгер, ProxyLink, тесты)",
"",
"a0d12a59",
"2026-11-05",
1,
7,
0,
true
],
[
"Bukkit: меню вынесены в пакет menu; тесты миграции конфигов, связи, отката обновлений, задач и скрытия секретов в отчёте",
"",
"f49d8408",
"2026-11-05",
14,
577,
6,
true
],
[
"Прокси: общая сборка связи ProxyLink, откат при сбое запуска; перезапуск без restart-script не считается проблемой",
"",
"fe696f66",
"2026-11-05",
5,
155,
86,
true
],
[
"Логгер: info/debug с исключением, перезапуск пишет через логгер библиотеки, документация",
"",
"0352829b",
"2026-11-05",
5,
16,
4,
true
],
[
"LibraryConfigFiles: исправлена рекурсия в WarningLogger",
"",
"7d67e991",
"2026-11-05",
1,
2,
2,
true
],
[
"Логи конфигов и интеграций идут через логгер библиотеки: чёрный ящик и журнал; убран мост через java.util.logging",
"",
"204dc57b",
"2026-11-05",
10,
50,
37,
true
],
[
"Документация: регистрация плагина через registerModule; CHANGELOG ветки next",
"",
"11757414",
"2026-11-05",
3,
11,
3,
true
],
[
"Отчёт поддержки: сбой проверки скрывает значение, а не пропускает его",
"",
"6bb1dc47",
"2026-11-05",
1,
3,
3,
true
],
[
"Revert \"FastStats: трекер ошибок не перехватывает чужие ошибки, отправляется только явно переданное\"",
"This reverts commit 9a126af02e453c8d8b4b6c2ea1f0f783bb2939be.",
"e9570581",
"2026-11-05",
1,
1,
5,
true
],
[
"FastStats: трекер ошибок не перехватывает чужие ошибки, отправляется только явно переданное",
"",
"9a126af0",
"2026-11-05",
1,
5,
1,
true
],
[
"Модули placeholders, events, upload, journal вынесены из core; журнал",
"",
"2f68242c",
"2026-11-05",
82,
307,
83,
true
],
[
"Связь с прокси вынесена в модуль link",
"",
"5eef0016",
"2026-11-05",
24,
54,
1,
true
],
[
"Слияние: worktree-agent-ae1e3735a2472e65b",
"",
"f0b85805",
"2026-11-05",
0,
0,
0,
true
],
[
"Слияние: worktree-agent-ae71638f83b128818",
"",
"163d5f12",
"2026-11-05",
0,
0,
0,
true
],
[
"Слияние: worktree-agent-a903e8b6157cf5e50",
"",
"0a003c43",
"2026-11-05",
0,
0,
0,
true
],
[
"Слияние: worktree-agent-ab02d13c916ada2ea",
"",
"be65f0a7",
"2026-11-05",
0,
0,
0,
true
],
[
"Убрать пересказы в комментариях bungee и velocity",
"",
"108bfbfc",
"2026-11-05",
11,
0,
39,
true
],
[
"Убрать пересказы в комментариях bukkit runtime и localization",
"",
"1a22171d",
"2026-11-05",
25,
0,
80,
true
],
[
"Убрать пересказы в комментариях loader и bootstrap",
"",
"50436ab8",
"2026-11-05",
7,
13,
137,
true
],
[
"Убрать пересказы в комментариях bukkit/api",
"",
"1f4041ed",
"2026-11-05",
14,
0,
56,
true
],
[
"Убрать пересказы кода в комментариях: core/remote",
"",
"631d748f",
"2026-11-05",
1,
0,
2,
true
],
[
"Убрать пересказы кода в комментариях: core/link",
"",
"515a1af6",
"2026-11-05",
10,
3,
53,
true
],
[
"Убрать пересказы кода в комментариях: core/placeholders",
"",
"0bc407c5",
"2026-11-05",
2,
0,
2,
true
],
[
"Убрать комментарии-пересказы в bstats и FastStatsBridge",
"",
"5f836c5c",
"2026-11-05",
11,
0,
208,
true
],
[
"Убрать комментарии, пересказывающие код, в core/menu",
"",
"d906e411",
"2026-11-05",
6,
0,
69,
true
],
[
"Убрать комментарии-пересказы в journal, downloads, upload",
"",
"4998b5c7",
"2026-11-05",
7,
0,
11,
true
],
[
"Убрать комментарии, пересказывающие код, в core/ui",
"",
"4780d9d5",
"2026-11-05",
1,
0,
2,
true
],
[
"Убрать комментарии, которые пересказывают код, в runtime, plugin, platform, security, expansions, logging",
"",
"e6e0190f",
"2026-11-05",
44,
0,
54,
true
],
[
"Убрать комментарии, пересказывающие код, в observability",
"",
"3f75a083",
"2026-11-05",
1,
0,
2,
true
],
[
"Убрать комментарии, пересказывающие код, в metrics",
"",
"5c1afa6b",
"2026-11-05",
7,
0,
27,
true
],
[
"Убрать комментарии-пересказы в features runtime, перевести русский KDoc",
"",
"796a3b48",
"2026-11-05",
11,
3,
25,
true
],
[
"Убрать комментарии, пересказывающие код, в diagnostics",
"",
"4cbf7b8c",
"2026-11-05",
4,
0,
17,
true
],
[
"API: убрать KDoc-пересказы и перевести русские комментарии",
"",
"c5a3652a",
"2026-11-05",
40,
3,
182,
true
],
[
"Убрать комментарий, пересказывающий код, в EventHistory",
"",
"cef71874",
"2026-11-05",
1,
0,
1,
true
],
[
"Убрать комментарии, пересказывающие код, в core/commands",
"",
"57a5732c",
"2026-11-05",
7,
0,
23,
true
]
]
},
{
"v": "0.0.1-dev.6",
"date": "2026-10-31",
"notes": "Updates: smart restart after staging (now / in 5 minutes / when empty) with player countdown; backups list with plugin and date filters and sorting; /pn gui rechecks permissions; Tab hides subcommands without permission; structure cleanup.",
"prev": "v0.0.1-dev.5",
"items": [
[
"release: 0.0.1-dev.6",
"",
"8852c78c",
"2026-10-31",
3,
57,
1,
true
],
[
"Updates: restart after staging (now, in 5 minutes, when empty) with player countdown and script check; backups list with plugin/date filters and sorting",
"",
"85c2a8eb",
"2026-10-31",
15,
479,
38,
true
],
[
"Menu: check the permission on every click and every two seconds while /pn gui is open, close it when lost",
"",
"c722e73e",
"2026-10-31",
1,
48,
2,
true
],
[
"Paper: hide subcommands the player has no permission for from Tab completion",
"",
"7651a913",
"2026-10-31",
3,
58,
1,
true
],
[
"Group modules in settings.gradle.kts, add the manual verification checklist (docs/verification.html)",
"",
"ad44bc7e",
"2026-10-31",
4,
766,
6,
true
],
[
"Rename ConfigMigration.kt to ConfigDocument.kt to match the class it holds",
"",
"9b4984c6",
"2026-10-31",
1,
0,
0,
true
],
[
"The network icon in the menu stays while the server is linked to a proxy, and says when the network map has not arrived yet",
"",
"48a58f61",
"2026-10-30",
1,
10,
10,
true
],
[
"Remote policy compilation no longer prints javac notes about Java 8 to the console; its output is kept for the error text",
"",
"215eab27",
"2026-10-30",
1,
10,
8,
true
],
[
"config.yml keeps only what an administrator has a reason to change: privacy, excluded paths with an example, history days from 30, journal switches, time zone, no-permission text",
"",
"a3617a82",
"2026-10-30",
2,
36,
145,
true
],
[
"Test that a command description shows under the usage line",
"",
"2daeab8e",
"2026-10-30",
1,
16,
0,
true
],
[
"The description of a command is taken from the node where the sender stopped, not from the root",
"",
"89edf355",
"2026-10-30",
1,
1,
1,
true
],
[
"Commands can describe themselves: a sender who stops at a command sees what it does under the usage line; group commands and group menu buttons explain themselves",
"",
"d0d1e825",
"2026-10-30",
7,
88,
28,
true
],
[
"Standard command errors and usage lines are marked notices in the library style, with placeholders in the accent and a click to type the command",
"",
"ff51663b",
"2026-10-30",
3,
53,
18,
true
],
[
"Group commands and the group menu answer in the chat style of the library: marked notices instead of plain white lines",
"",
"eb850c09",
"2026-10-30",
3,
36,
24,
true
],
[
"Group commands start with a verb and then name the group, so a group may be called anything; the proxy can be a member of a group as @proxy",
"",
"46a34dfa",
"2026-10-30",
5,
142,
96,
true
],
[
"Server groups: a server may be in many groups and differ from the rest of one, groups are edited in the menu and by clearer commands",
"A group keeps the plugins every server has; one server of it can skip a plugin or carry one more. Groups are read and changed from the menu of a game server through the proxy. Commands: groups <group> servers add|remove, plugins add|remove, server <server> skip|extra|reset, groups of <server>.",
"00244e8e",
"2026-10-30",
13,
546,
53,
true
],
[
"Menu of another server is built by the server the player stands on: servers and proxies only answer data calls and run commands, the viewer prints their output to chat",
"",
"99155fea",
"2026-10-30",
22,
1339,
735,
true
],
[
"Shared menu for every platform: the menu moves to core, the proxy answers menu requests like a game server, buttons run chat commands for the viewer",
"",
"6fa2406b",
"2026-10-30",
16,
2628,
2323,
true
],
[
"Menu of another server as an exact copy: the owning server draws each page, the viewer shows it and sends clicks back through the signed link",
"",
"a2a4adb2",
"2026-10-30",
8,
651,
6,
true
],
[
"Network menu: choosing a server opens its home page laid out like the local one; fix requests to the proxy",
"",
"ffc6e756",
"2026-10-30",
1,
95,
12,
true
],
[
"Proxy control command is /pnproxy (/pnp) so it does not hide /pn of a game server; shared buttons and hints are shown with the proxy name",
"",
"85a5c320",
"2026-10-30",
6,
87,
11,
true
],
[
"Groups in the game server menu: the proxy sends groups in the network map, Network > Groups screens with check and update for a whole group",
"",
"fdf0d7b3",
"2026-10-30",
7,
129,
7,
true
],
[
"Server groups on the proxy: /pn groups with required plugins, comparison with reports, check and update for the whole group",
"",
"a3e00bf4",
"2026-10-30",
8,
383,
0,
true
],
[
"Update controls for another server through the link: /pn servers <name> check|update|auto, buttons in the network menu, also on game servers",
"",
"9b4d4d60",
"2026-10-30",
16,
561,
38,
true
],
[
"Network map: the proxy sends its servers to every game server, /pn gui shows them under Network",
"",
"62c43300",
"2026-10-30",
10,
279,
34,
true
],
[
"Link between proxy and game servers: signed reports over a plugin channel, /pn servers on the proxy",
"",
"b40c0f1f",
"2026-10-30",
16,
519,
0,
true
],
[
"Proxy /pn gets the Bukkit command set: status, check, updates, update, support; works for players and console by permission; tokens and status wording shared",
"",
"bdc69cdb",
"2026-10-30",
11,
330,
174,
true
],
[
"Task filters by date and by state, security wording for the policy task, shared TsvRecords table helper and storage doc, channel command limited to dev",
"",
"982fd39c",
"2026-10-29",
10,
290,
118,
true
],
[
"Task rights tell the truth about the state, closed run and stop show a grey button with the reason, today/older tabs, redesigned /pn tasks pages; the policy check cannot be run by hand",
"",
"758b5935",
"2026-10-29",
3,
185,
69,
true
],
[
"Tasks may hide themselves from the commands and the menu; the remote policy check cannot be stopped by an administrator",
"",
"47814592",
"2026-10-29",
9,
48,
12,
true
],
[
"Events remember when they were last called; the events list shows it, sorts by it and can show only today's",
"",
"6715baf3",
"2026-10-29",
4,
21,
5,
true
]
]
},
{
"v": "0.0.1-dev.5",
"date": "2026-10-26",
"notes": "Documented the public API (KDoc), replaced runCatching with runCatchingNonFatal, removed unused imports.",
"prev": "v0.0.1-dev.3",
"items": [
[
"release: 0.0.1-dev.5",
"",
"3638dc7a",
"2026-10-26",
3,
96,
13,
true
],
[
"Remove imports used only by KDoc links",
"Reference the types by qualified name in KDoc instead.",
"8decf0f8",
"2026-10-26",
6,
15,
29,
true
],
[
"Document remaining public API and use runCatchingNonFatal",
"Add KDoc for every symbol Dokka reported as undocumented, fix unresolved\nKDoc links, and replace the remaining runCatching calls in modules/api with\nrunCatchingNonFatal.",
"3ef5f0e9",
"2026-10-26",
29,
151,
19,
true
],
[
"Add events documentation",
"",
"c7701bce",
"2026-10-26",
2,
93,
0,
true
],
[
"Add tests for CurrencyConfirmationStore",
"",
"abb5e26b",
"2026-10-26",
1,
55,
0,
true
],
[
"Let development versions remove public API without raising the generation",
"",
"b9f288d4",
"2026-10-26",
3,
24,
3,
true
],
[
"Keep configuration scopes working through partial failures in loadAll, saveAll and close",
"",
"bf411b7e",
"2026-10-26",
2,
62,
16,
true
],
[
"Add tests for UpdateGraphResolver",
"",
"7763b9ea",
"2026-10-26",
1,
114,
0,
true
],
[
"Rename ignoreCancelled to ignoreDenied in the event API",
"",
"5ea7520b",
"2026-10-26",
9,
29,
32,
true
],
[
"Add BukkitLocalization to load translations with Bukkit lookups directly",
"",
"1e774261",
"2026-10-26",
4,
100,
2,
true
],
[
"Move module assembly classes into core.plugin.module",
"",
"9f76afcc",
"2026-10-26",
24,
36,
20,
true
],
[
"Add KDoc to undocumented types and runtime SPI members",
"",
"b7608ad1",
"2026-10-26",
27,
106,
0,
true
],
[
"Add tests for RegisteredUpdate and FileCurrencyStorage persistence behavior",
"",
"71a472b4",
"2026-10-26",
2,
305,
0,
true
],
[
"Restore connection transaction settings in JDBC currency storage",
"",
"30ba38c6",
"2026-10-26",
2,
67,
3,
true
],
[
"Harden encrypted report uploader and add upload transport tests",
"",
"a2eab0d4",
"2026-10-26",
3,
169,
4,
true
],
[
"Drop single-implementation internal interfaces in core",
"",
"c58391ad",
"2026-10-26",
15,
40,
90,
true
],
[
"Add runCatchingNonFatal and use it instead of runCatching; log unreadable plugin inventory",
"",
"ee777601",
"2026-10-26",
75,
246,
132,
true
],
[
"Inject remote policy enforcement into PluginRegistryImpl through an interface",
"",
"5db09b24",
"2026-10-26",
5,
30,
14,
true
],
[
"Decouple module resource factories from service implementations",
"",
"9ad14e44",
"2026-10-25",
22,
306,
57,
true
],
[
"Fix currency validation, localization cache recovery, and download rollback",
"",
"0caa4409",
"2026-10-25",
16,
361,
63,
true
],
[
"Split multi-type API files, share fatal-error handling, add localization and expansion docs",
"- Move large public types into files named after them; public API is unchanged.\n- Add Failures.rethrowIfFatal: only VirtualMachineError is fatal, so linkage errors\n  from an incompatible platform fall back instead of crashing.\n- Add BukkitLibraryPlayerTest and FailuresTest.\n- Document localization and expansions; update the changelog.",
"e26b3509",
"2026-10-25",
79,
2091,
1661,
true
],
[
"Remove Kotlin remote policies; policies are Java-only",
"",
"3e4533e5",
"2026-10-24",
17,
30,
141,
true
],
[
"Add ComponentTemplate.renderAsync and render through it",
"",
"413a9f15",
"2026-10-24",
3,
11,
5,
true
],
[
"Return typed Delivery results from audience and player operations instead of Boolean",
"",
"580e6a99",
"2026-10-24",
32,
237,
122,
true
],
[
"Make public builder constructors internal and enforce builder() factories",
"",
"de990361",
"2026-10-23",
11,
16,
14,
true
],
[
"Render placeholder templates asynchronously instead of blocking on join",
"",
"dac2d524",
"2026-10-23",
2,
34,
30,
true
],
[
"Use Duration for public time settings instead of raw numbers",
"Replace expireAfterWriteMillis, expireAfterAccessMillis, cooldownSeconds and\nconfirmationTimeoutSeconds with Duration-typed properties, so the unit is\npart of the type. The config.yml key for the diagnostics cooldown is\nunchanged and converted when the settings are read.",
"37dc90ab",
"2026-10-23",
15,
93,
85,
true
],
[
"Add ResultedEvent.callResult to read the typed result after dispatch",
"callEvent() only reports allowed or denied; callResult() calls the\nlisteners and returns the event's own result type, so callers can read\nextra data such as a denial reason without casting.",
"3184cfa4",
"2026-10-23",
3,
35,
0,
true
],
[
"Add module-bound expansions and a shared, fuzzy-searchable localization",
"Expansions\n- Add Expansion, ExpansionState, AbstractExpansion and ExpansionManager\n  (PnLibrary.expansions) with ordered enable/disable and isolated failures.\n- Add ModuleContext.expansions: expansions a module registers are owned by\n  it and removed when the module closes.\n- Library-owned expansions live in an internal manager that plugins cannot\n  see or control; modules get their own view through the module context.\n- Group placeholderHub/currencyFeature/expansions into SharedFeatures to\n  keep the PluginRegistryImpl constructor at 16 parameters.\n\nLocalization\n- Localization is shared by every plugin and reachable only through\n  ModuleContext.localization; it is created on game servers only and a\n  proxy gets a clear UnsupportedOperationException.\n- Add fuzzy, suggest and best to TranslationIndex (Damerau-Levenshtein plus\n  trigram scoring) and a KeyboardLayout abstraction (13 built-in layouts,\n  custom layouts via KeyboardLayout.of) to fix wrong-layout input.\n- Add a per-library layout registry; layouts a module registers are removed\n  when the module closes.\n\nDistribution\n- Include the Bukkit localization layer in the Bukkit and universal JARs\n  and add verifyLocalizationContents / verifyBukkitLocalizationLoads so a\n  missing or misplaced layer fails the build.",
"57fbd6cd",
"2026-10-23",
42,
2054,
41,
true
],
[
"Split Minecraft localization into neutral API and Bukkit platform modules",
"Move minecraft-localization from modules/features to a neutral\nminecraft-localization-api module plus a platforms/bukkit/localization\nimplementation, so other platforms can add their own localization\nagainst the shared API.\n\n- Add MinecraftLocale enum (typed locales, string input still supported)\n- Add generic translate(TranslatableType<T>, value): Translation and a\n  Translation result type; drop the bare name()/Optional forward methods\n- Centralize vanilla key conventions in neutral TranslationCategory\n- Cover materials, enchantments, entities, effects, biomes, dye colors\n  and game modes with forward + reverse lookups\n- Make key generation cross-version: keysOf emits modern (1.13+) and\n  pre-1.13 legacy candidates, the loaded table selects the right one\n- Keep all reflection in internal packages",
"a953c939",
"2026-10-23",
41,
1469,
320,
true
],
[
"Test journal time formatting and stack trace rendering",
"Covers ago, span, agoColor, traceLine and traceView: Russian unit declension, the fold of framework frames, the chat cut and the console's full view. Checked against deliberate breakage of the 30-day threshold and the chat cut.",
"4b7a6f89",
"2026-10-23",
1,
108,
0,
true
],
[
"Extract the update subsystem into its own module",
"core/updates (53 main files, 27 tests) moves to modules/updates with the same package names, so importers are unchanged. The subsystem no longer imports anything from the rest of core: TextFiles and DisplayZone moved to common, LibraryConfigFiles to config-runtime, and the console theme is passed in by the caller. Only UpdateServiceImpl and TrustedHttpClient became public. The native update verification tasks and the packaged-updater test moved with the module; CI and docs point at :modules:updates. core depends on updates, the updater JAR includes it.",
"fc6e3e5f",
"2026-10-23",
105,
213,
110,
true
],
[
"Enforce the editorconfig style rules with ktlint through Spotless",
"Only the rules named in .editorconfig are enabled: import order, unused and wildcard imports (wildcards stay allowed in tests), trailing spaces, consecutive blank lines, final newline and the 160-character line limit. spotlessCheck runs as part of check; spotlessApply fixes what can be fixed automatically. Brings the code in line: 8 files with misordered imports, extra blank lines at file ends and 39 over-length lines, which were wrapped after commas and logical operators only.",
"25f89be4",
"2026-10-23",
111,
283,
239,
true
],
[
"Add an aggregated JaCoCo coverage report",
"Every module's tests now record coverage. ./gradlew coverageReport runs them and writes build/reports/coverage/html and coverage.xml for the whole project. bStats is excluded. Current baseline: 71% of lines.",
"459a5011",
"2026-10-23",
1,
29,
0,
true
],
[
"Wait for catalog test executors to stop before the temp directory is deleted",
"The catalog client can still be writing its cache file when the test ends, and JUnit then fails to clean the temporary directory. Await both executors after shutdownNow.",
"c69d856e",
"2026-10-23",
1,
5,
0,
true
],
[
"Break package cycles in core and guard against new ones",
"journal, commands and diagnostics imported back from runtime for DisplayZone and the RuntimeResources helpers. Move them to the neutral ui and lifecycle packages, so core packages now form a layered graph with runtime on top. A test fails on any new import cycle between top-level core packages.",
"a4916c10",
"2026-10-23",
18,
79,
28,
true
],
[
"Speed up event dispatch with a lock-free last-lookup and an indexed loop",
"Hot events repeat the same class, so the most recent lookup is read without a lock; it is set and cleared under the same lock as invalidation. Per call: no listeners 34 -> 18 ns, 200 listeners 1256 -> 560 ns, one annotated listener 53 -> 29 ns. Adds a test that a listener subscribed during concurrent dispatch is seen by the next call.",
"3ed00dba",
"2026-10-23",
2,
41,
10,
true
],
[
"Publish portable player join and quit events on all platforms",
"Add PlayerJoinedEvent and PlayerLeftEvent. Bukkit, BungeeCord and Velocity now translate their native join and quit notifications through PlayerLifecyclePublisher, so one listener works everywhere. Additive API only.",
"794a5f37",
"2026-10-23",
9,
218,
2,
true
],
[
"Event bus: per-type cache invalidation, async dispatch, ignoreDenied",
"Subscription changes now drop only the cached listener lists they affect. Add EventService.callEventAsync(event, executor), ListenerBuilder.ignoreDenied() (ignoreCancelled kept, deprecated), and rethrow JVM-fatal errors from listeners instead of logging them. Additive API only.",
"c16a1aaa",
"2026-10-23",
5,
93,
18,
true
],
[
"Cache sorted event listeners per event class",
"callEvent re-filtered and re-sorted every subscription on each call. Listeners are now cached per event class and rebuilt only when a subscription is added or closed. 100k calls with 200 listeners: 1380 ms before, 72 ms after.",
"606a4cc9",
"2026-10-23",
2,
68,
4,
true
]
]
},
{
"v": "0.0.1-dev.3",
"date": "2026-10-22",
"notes": "",
"prev": "v0.0.1-dev.2",
"items": [
[
"release: 0.0.1-dev.3",
"",
"7605db0e",
"2026-10-22",
1,
1,
1,
true
],
[
"Unify the installer and update artifact lists into one UNIVERSAL platform",
"releases.json no longer has a separate installer block. The embedded\ninstaller now reads the same artifacts list the running pnLibrary reads for\nits own updates: an entry whose platform matches its own wins, a\n\"platform\": \"UNIVERSAL\" entry is the fallback, and either can list sha256\nand size. A release can describe several artifacts of one platform for\ndifferent Java versions. artifacts.java is now optional (a UNIVERSAL entry\nneeds no Java restriction of its own).\n\nAlong the way, updates driven by a releases.json catalog now actually carry\ntheir sha256 and size through to the installer instead of always dropping\nthem (RegisteredUpdate.releaseFrom hardcoded both to null), so\nrequireSha256-gated installs can succeed for the first time.",
"aa6566c4",
"2026-10-22",
21,
416,
136,
true
],
[
"Revert API generation back to 1; stop failing the build on a decrease",
"PnLibraryApi.VERSION returns to 1. check-api-generation.ps1 no longer errors\nwhen the generation number drops — it only still blocks removing public ABI\nwithout raising the generation above its prior value, which is the check\nthat matters.",
"1c27c83c",
"2026-10-22",
5,
8,
8,
true
],
[
"Bump API generation to 2 for the vararg-to-hide() lifecycle change",
"The CI API-removal guard correctly flagged that the earlier commit removed\nenabled(vararg LifecycleRow)/disabled(vararg LifecycleRow), which had\nreached main's public ABI, without raising PnLibraryApi.VERSION. Examples\nnow declare pnLibraryApi(1, 2) so they still accept the prior generation.",
"73b0969e",
"2026-10-22",
4,
4,
4,
true
],
[
"Loosen the catalog gateway deadlock test's timeout for CI runners",
"assertTimeoutPreemptively gave the test 3 seconds, tight enough that thread\nscheduling jitter on a loaded CI runner (2 Gradle workers) could trip it\nwithout an actual deadlock; it failed on several unrelated commits. 15\nseconds still catches a real deadlock, which hangs forever, while tolerating\nscheduling delays.",
"7db46433",
"2026-10-22",
1,
3,
1,
true
],
[
"Make hiding a lifecycle card's automatic rows an explicit call",
"enabled(vararg LifecycleRow) read as turning rows on. MessageBox.hide(...)\nsays what it does: lifecycle.enabled().hide(LifecycleRow.IDENTIFIER). The\nautomatic rows are collected up front and replayed before the plugin's own\nrows, so hide() never affects a row the plugin added itself.",
"4b6e5351",
"2026-10-22",
7,
83,
53,
true
],
[
"Let a plugin hide the rows pnLibrary adds to its enabled and disabled cards",
"LifecycleRow names each automatic row; enabled(vararg) and disabled(vararg)\nleave out the chosen ones, and NOT_CONFIGURED drops every \"not configured\"\nrow at once. The bootstrap demo now registers with pnLibrary, starts after it\nand prints the enabled card.",
"f76e48ad",
"2026-10-22",
9,
169,
29,
true
],
[
"Bukkit installer: accept a pnLibrary that is loaded but not yet enabled",
"During onLoad pnLibrary can already be loaded while the server has not\nenabled it yet. The installer reported that as a failed start. It now checks\nthe loaded version, and the demo plugin soft-depends on pnLibrary and checks\nthat it is enabled before it starts.",
"f0ba28ab",
"2026-10-22",
3,
4,
2,
true
],
[
"Console cards: draw group connectors by position, use white labels",
"Rows added with detail, firstDetail or lastDetail, and item or lastItem, now\nget their connector from their place in the group, so a card can no longer\nshow two top corners or a middle branch at the start. A tree without children\ncloses its own group. Labels and section text use the plain text color\ninstead of the lavender accent.",
"c13fe7f6",
"2026-10-22",
4,
83,
23,
true
],
[
"List release 0.0.1-dev.2 in the repository catalog",
"Adds the catalog entry with the installer block (universal JAR, size and\nSHA-256 taken from the GitHub release) and its changelog.",
"44f7805b",
"2026-10-22",
2,
43,
1,
true
],
[
"Take the product name, id and repository from gradle.properties",
"Archive names, update reports, the installer defaults and the placeholder\nnamespace no longer repeat pnLibrary or pnFolder as string literals.",
"9ea443f6",
"2026-10-22",
45,
98,
60,
true
],
[
"Installer: pick the version from the repository list, then GitHub",
"The embedded installer reads .pnlibrary/releases.json first and takes the\nnewest stable release, or the newest of any channel when none is stable.\nGitHub releases are the fallback. A release may carry an installer block\n(file, url, sha256, size) that the installer uses instead of asking GitHub.\nThe minimum version is optional, and a pre-release install is announced in\nthe console. Adds docs/repository.md, a demo plugin that embeds the installer\nand tests for the selection order and the .pnlibrary layout.",
"e5e13d6c",
"2026-10-22",
22,
1005,
42,
true
]
]
},
{
"v": "0.0.1-dev.2",
"date": "2026-10-22",
"notes": "",
"prev": "v0.0.1-dev.1",
"items": [
[
"release: 0.0.1-dev.2",
"",
"742f7c41",
"2026-10-22",
1,
1,
1,
true
],
[
"bStats: одна общая отправка вместо трёх копий по платформам",
"- Удалены три копии Metrics.java (Bukkit, BungeeCord, Velocity). Ядро bStats\n  (MetricsBase) не менялось.\n- BStatsClient в core собирает MetricsBase из того, что даёт платформа;\n  BStatsSettings читает общий файл настроек (config.yml / config.txt),\n  сохраняет отказ и флаги из файла другого плагина.\n- На платформе остаётся BukkitBStats / BungeeBStats / VelocityBStats: название,\n  поля о сервере, планировщик (на Folia без него), лог, путь к файлу.\n- Velocity больше не принимает Metrics.Factory через Guice.\n- Файл настроек, который нельзя прочитать, считается отказом; BungeeCord\n  при ошибке чтения больше не отключает метрики целиком.\n- Тесты файла настроек и запуска клиента при выключенной отправке.",
"7caec2cb",
"2026-10-22",
15,
437,
429,
true
],
[
"Плейсхолдеры в действиях: [значение], {плейсхолдер}, %PlaceholderAPI%, форматы",
"- Три вида записи, у каждого свой источник: [имя] - значение действия,\n  {имя} и {плагин:ключ} - плейсхолдеры pnLibrary, %имя% - только PlaceholderAPI.\n  Запись [[имя]] больше не читается. player и player_name - всегда ник игрока.\n- Подстановка за один проход: текст, который выдал плейсхолдер, второй раз\n  не разбирается. Неизвестные имена остаются в тексте как написаны.\n- Раньше %имя% в тексте сообщений не раскрывалось вовсе; теперь component()\n  подставляет значения сам и не проходит через общий шаблон.\n- Новые встроенные форматы: number:N, group, short, capitalize, trim.\n- PlaceholderBuilder.format(name): формат одного плейсхолдера, значение\n  приходит нужного типа; главнее общего и встроенного с тем же именем,\n  пропускается, если значение в цепочке уже стало текстом.\n- Тесты на три вида, приоритет форматов и пропуск при другом типе; docs/actions.md\n  и CHANGELOG описывают запись и форматы.",
"7abe8dcf",
"2026-10-22",
16,
350,
35,
true
],
[
"Все команды под /pn: events, debug, money, update; единое подтверждение confirm <код>; /pn на прокси",
"",
"50b0012c",
"2026-10-22",
47,
604,
299,
true
],
[
"Подключить bStats рядом с FastStats",
"",
"1193d317",
"2026-10-22",
1,
7,
2,
true
],
[
"CHANGELOG: действия, проверки и новые пакеты",
"",
"2568cd38",
"2026-10-22",
1,
28,
0,
true
],
[
"Разложить пакеты: api.dependencies, api.updates.release/backup, metrics и remote из api.plugin, core.runtime по папкам",
"",
"22d6843a",
"2026-10-22",
123,
637,
562,
true
],
[
"Действия только в виде объектов с type: убрать строки [тег], понятная ошибка с подсказкой записи",
"",
"d1fbad12",
"2026-10-22",
11,
147,
418,
true
],
[
"Проверки отдельно от действий: пакет api.checks, блок checks:, if/require, раскладка действий по папкам",
"",
"05afaf8d",
"2026-10-22",
69,
2352,
1794,
true
],
[
"Действия в стиле DeluxeMenus: строки-теги, обёртки type/do, требования, паузы, заголовки, шаблоны",
"",
"4d5a6d51",
"2026-10-22",
36,
3475,
27,
true
],
[
"Вынести общие проверки обновлений и убрать дубль ExternalBuilder",
"",
"fcc99f73",
"2026-10-22",
11,
70,
89,
true
],
[
"Убрать дубль FastStatsBridge и неиспользуемые скрипты tools",
"- Удалён дубль FastStatsBridge в platforms/velocity/faststats: метрики работают через версию из core\n- Удалены dispatch-github.bat и Invoke-UpdateCatalogProxySmoke.ps1, которые никто не вызывал\n- decode_pnsupport.py перенесён в tools/support; обновлён docs/architecture.md",
"7c24b4c9",
"2026-10-21",
5,
2,
187,
true
],
[
"Удалить неиспользуемые примеры и локальные политики",
"- Удалены examples/demo-bukkit, remote-policy, smoke-bukkit, smoke-bungee, smoke-velocity\n  (остался acceptance-bukkit); пример магазина целиком в docs/commands.md\n- Удалены .pnlibrary/policies и тест, который их компилировал: политика pnLibrary\n  живёт в репозитории pnlibrary-policy\n- Убраны ссылки из сборки и документации",
"3ae9261c",
"2026-10-21",
40,
6,
1193,
true
],
[
"Ссылка на поддержку в карточках, когда плагин не может работать",
"- Карточки политики (отказ, сбой проверки) и установщика (ошибка, устаревшая версия)\n  показывают «Не получается? Напишите в поддержку»\n- По умолчанию Discord pnFolder из gradle.properties; своя ссылка через\n  RemotePolicySettings.support(...) и BootstrapOptions.support(...)",
"6b51c811",
"2026-10-21",
9,
85,
6,
true
],
[
"Подключить политику pnLibrary из репозитория pnlibrary-policy",
"- pnLibrary проверяет себя политикой pnFolder/pnlibrary-policy раз в 2 часа\n- Новый режим PolicyErrorAction.DENY_UNTIL_CHECKED: без успешной проверки\n  при запуске плагин выключается, после неё сбой проверки только предупреждает\n- Режимы DENY и KEEP_RUNNING для политик других плагинов (onError)\n- Понятные причины сбоя: нет интернета, нет компилятора Java, ошибка компиляции;\n  жёлтая карточка «проверку выполнить не удалось» в общем стиле\n- В текстах для людей просто «политика»",
"9ed6f932",
"2026-10-21",
11,
176,
30,
true
],
[
"Встраиваемый установщик pnLibrary для Bukkit, BungeeCord и Velocity",
"- Общая часть в modules/bootstrap, входы platforms/{bukkit,bungee,velocity}/bootstrap\n  с одинаковым PnLibraryBootstrap.ensureInstalled и ensureCompatible\n- Скачивается только universal.jar; релиз теперь публикует его\n- На прокси: необязательный перезапуск с обратным отсчётом (restartCountdown),\n  иначе в консоли готовая команда остановки\n- Понятные карточки для устаревшей версии, сбоя и установки",
"a3dccb1c",
"2026-10-21",
25,
1179,
238,
true
],
[
"Навести порядок в структуре: чистый Bukkit API, модули, имена, документация",
"- Bukkit API содержит только контракты: ItemService и VisualService вместо ItemFactory,\n  HeadUtil, ItemStackCodec и класса VisualEntity; реализации в platforms/bukkit/runtime\n- Предметы: ручная сборка через ItemSpec и свой формат конфига через ItemFormat\n- Сборка запрещает рефлексию в публичных модулях\n- RemotePolicy (настройки) -> RemotePolicySettings, убран второй ObservabilityService,\n  внутренний PnLibraryBootstrap -> PnLibraryLauncher\n- Модули: design/console -> console, bootstrap/bukkit -> platforms/bukkit/bootstrap,\n  internal/faststats-velocity -> platforms/velocity/faststats\n- Удалены неиспользуемые Expansion, ProductReleaseManifest и синонимы методов\n- Журнал: общий RussianText.plural, JournalCommand разделён на три файла\n- Документация переписана на русском: updates, currency, architecture, README модулей и примеров",
"5b8f8089",
"2026-10-21",
89,
1897,
1964,
true
],
[
"chore: remove the unused component-metadata tooling",
"The Gradle plugin, Maven goal and core library under tools/component-metadata wrote\nMETA-INF/pnlibrary/component.json into plugin jars, but nothing in the runtime reads that file: downloaded\njars are verified through the platform descriptor (plugin.yml, bungee.yml, velocity-plugin.json).\n\n- Remove tools/component-metadata (core, gradle, maven) with its tests.\n- Drop the includeBuild and the three includes from settings.gradle.kts, the stale apiValidation entries,\n  the plugin use in examples/acceptance-bukkit and the Maven entries of the version catalog.\n- The descriptor that distribution generates for pnLibrary's own jars is a separate script and stays.",
"00e00eb5",
"2026-10-21",
18,
0,
685,
true
],
[
"refactor: typed command errors instead of problem kinds, plus a full guide",
"Replaces CommandProblemKind / CommandProblemException / onProblem with typed errors that are easier to write and\nread. An error is an ordinary class (CommandError); a handler subscribes to its type and receives it with real\nfields instead of a map of strings. A handler for a base class also answers its subclasses.\n\n- Built-in errors: NoPermission, BadUsage (UnknownArgument, IncompleteCommand, InvalidArgument, PlayerNotFound),\n  PlayerOnly, ConsoleOnly, OnCooldown, CommandFailed. Plugins subclass CommandError for their own, optionally\n  with a default message and placeholders.\n- Raise one from a command with ctx.ensure(condition) { Error() } or ctx.fail(Error()); no throw, no try/catch.\n- onError<T> { ... } on commands and subcommands, onCommandError<T> { ... } on modules and plugins, in Kotlin\n  with the command context as `this`, or with a plain text using {placeholders}; Class based forms for Java.\n- ArgumentType.error(...) lets an argument type report an error of its own.\n- Same five levels as before: subcommand, command, module, plugin, library standard from config.yml.\n- docs/commands.md: one complete guide with the full shop example (examples/demo-bukkit/ShopExamplePlugin).",
"a1a0ac28",
"2026-10-21",
18,
849,
431,
true
],
[
"feat: command problems answered on five levels, with custom kinds",
"A command can fail in many ways, and the answer is no longer fixed text. Every problem has a kind\n(CommandProblemKind) and each kind can be answered by a handler at the most specific level that has one:\nsubcommand, command, plugin module, whole plugin, and last the library standard from config.yml.\n\n- Built-in kinds in small families (a kind without a handler is answered by its parent's): denied, usage\n  with unknown-argument / incomplete / invalid-argument, player-not-found, player-only, console-only,\n  cooldown, failed. Plugins declare their own with CommandProblemKind.custom and raise them from a command\n  with CommandProblemException.\n- onProblem(kind, handler | text with {placeholders}) on commands, subcommands, modules (onCommandProblem) and\n  plugins; onDenied / onUsage / noPermissionMessage stay as short forms. Handlers get the sender, so they can\n  send text, play a sound, notify staff or do nothing.\n- playerOnly() / consoleOnly(), and ArgumentType.player(lookup) which reports player-not-found.\n- A handler that throws is logged and the next level answers.\n- config.yml: standard texts for denied (plus sound), usage, invalid argument, player not found, player only\n  and console only.\n- Full worked example in examples/demo-bukkit (ShopExamplePlugin).",
"b78302b5",
"2026-10-21",
20,
978,
43,
true
],
[
"feat: register commands through Paper's Brigadier API where available",
"- New module platforms:bukkit:paper (Java 21) builds the Brigadier tree of a portable command, so a modern\n  client validates arguments and shows hints. The shared router still does permissions, custom messages,\n  parsing and execution, so behaviour is identical on every platform.\n- Loaded reflectively by the Bukkit runtime only on Paper with the command API and Java 21; any failure,\n  and every command registered after Paper has built its tree, falls back to the classic command map.\n  -Dpnlibrary.native-commands=false turns the native path off.\n- ArgumentType gains spec (ArgumentSpec) plus bounded integer/long/decimal and choice(...), mapped to native\n  types; choice, boolean and enum values are suggested on every platform.\n- Tests for the Brigadier tree: bounds, spellings the portable parser accepts, suggestions, line splitting.",
"95565b90",
"2026-10-21",
15,
564,
12,
true
],
[
"feat: event journal, /pnevents, join digest, custom no-permission messages, display time zone",
"Journal\n- Durable local journal in a binary block format (CRC32, gzip), one file per level and day,\n  per-level retention (config, up to 3650 days), ERROR forced to disk.\n- Library, plugin and platform logs go through the logging service; native logs of plugins\n  that do not use pnLibrary are kept only with journal-foreign-plugins.\n- Full stack traces are stored with their causes.\n- Summary section for the /pndebug report, without message text.\n\n/pnevents\n- List with folded repeats, level filters, pages, event card, repeats timeline and a\n  full stack trace view, coloured like code; copy-report button for the plugin author.\n- Dates in words with exact numbers on hover, relative time in two units.\n\nJoin digest\n- Administrators with pnlibrary.events.view (or OP) get a short summary on joining:\n  24-hour activity strip, startup / just now / recurring events, advice and buttons.\n\nOther\n- Per-command and per-subcommand no-permission messages, global default in config.yml.\n- time-zone in config.yml (defaults to the server zone) for every displayed time.\n- Console colours downsampled to the 16 classic colours.\n- Velocity log observer attributes plugin logs by plugin id.",
"1b855e35",
"2026-10-20",
29,
1601,
29,
true
],
[
"feat: unify chat kit, updates channel choice, config files and /pninfo",
"- Move ChatKit, ChatReader, ChatPalette and ChatNotice into the public API (api.chat).\n- Generate config.yml, updates.yml and downloads.yml from annotated models with comments.\n- Simplify updates.yml to plugins.ignored; channel, auto-download and pause are set by commands.\n- Let plugins supply their release channel from their own configuration; administrator choice\n  overrides it and can be reset with `default`.\n- Run entity tasks on the Velocity proxy scheduler with a warning naming the plugin.\n- Add /pninfo showing the library version, platform and API generation.\n- Diagnostics: report delivery no longer fails on platforms without entity tasks.",
"b3fc97fb",
"2026-10-20",
61,
967,
740,
true
],
[
"build(tools): keep component-metadata tooling out of Maven Central",
"",
"97fdc6e9",
"2026-10-19",
3,
3,
6,
true
],
[
"build(publish): publish only the Dokka javadoc jar to Maven Central",
"",
"2b7704a3",
"2026-10-19",
7,
0,
7,
true
],
[
"ci(release): pass explicit -Path and -Pattern when reading the version",
"",
"cfe56a97",
"2026-10-19",
1,
1,
1,
true
],
[
"fix(release): document result types for Dokka and order javadoc before module metadata",
"",
"8ee09124",
"2026-10-19",
3,
9,
0,
true
]
]
},
{
"v": "0.0.1-dev.1",
"date": "2026-10-19",
"notes": "",
"prev": "",
"items": [
[
"fix(demo): move the Bukkit demo listener to org.pnfolder packages",
"",
"ab5a3df4",
"2026-10-19",
1,
7,
7,
true
],
[
"ci: read release signing key from the same secrets as the Maven Central workflow",
"",
"f1d7488a",
"2026-10-19",
1,
2,
2,
true
],
[
"build: allow api to depend on config-api in the boundary check",
"",
"32c2f85f",
"2026-10-19",
1,
1,
1,
true
],
[
"chore: set developer id, name and organization URL in POM",
"",
"cac5d409",
"2026-10-19",
14,
70,
14,
true
],
[
"refactor(velocity): name the runtime VelocityRuntime like the other platforms",
"",
"0ee16671",
"2026-10-19",
2,
3,
3,
true
],
[
"refactor(bungee): reduce the plugin class to an entry point over BungeeRuntime",
"",
"7d0dfc37",
"2026-10-19",
2,
36,
26,
true
],
[
"refactor(bukkit): reduce the plugin class to an entry point over BukkitRuntime",
"",
"2ff3001e",
"2026-10-19",
2,
72,
63,
true
],
[
"refactor(bukkit): one class per optional integration behind a small interface",
"",
"c3b5c5a5",
"2026-10-19",
4,
99,
65,
true
],
[
"refactor(bukkit): move optional integrations out of the plugin class",
"",
"26f48010",
"2026-10-19",
2,
133,
122,
true
],
[
"refactor(velocity): generate the plugin descriptor and velocity-plugin.json from gradle.properties",
"",
"8fe90445",
"2026-10-19",
3,
96,
43,
true
],
[
"chore: list every author in POM developers and check Velocity authors at build time",
"",
"fe48ad69",
"2026-10-19",
16,
71,
33,
true
],
[
"chore: set product authors to privatenull and inventorytype",
"",
"30af256a",
"2026-10-19",
1,
1,
1,
true
]
]
}
],
"readme": "# pnLibrary\n\nОбщая библиотека плагинов pnFolder для Bukkit/Paper/Folia, BungeeCord и Velocity: одна установка на сервер,\nобщий рантайм для всех плагинов студии.\n\nЧто даёт плагинам:\n\n- **Обновления.** Каталог релизов, каналы (stable, rc, beta, alpha, dev), проверка SHA-256, подготовка к\n  перезапуску, резервные копии и откат, история с автором каждого действия, пауза до 5 дней.\n- **Диагностика.** Журнал событий `/pn events` со стеком вызовов и сводкой ошибок при входе администратора,\n  «чёрный ящик» с удалением секретов, зашифрованный отчёт `/pn debug` для поддержки.\n- **Метрики.** bStats и FastStats через один интерфейс, с уважением настройки отключения bStats.\n- **Инструменты для плагинов.** Команды без `plugin.yml` (на Paper ещё и через Brigadier), задачи (включая Folia),\n  события, конфигурации, плейсхолдеры, кулдауны, сообщения на Adventure, валюта (Vault/PlayerPoints), меню и\n  предметы для Bukkit.\n\nПоддерживаются серверы с 1.8 и Java 8; Velocity требует Java 17.\n\n## Установка на сервер\n\nПоложите `pnLibrary-<версия>-universal.jar` в `plugins/` — один файл работает на Bukkit, BungeeCord и Velocity. Если у сервера нет доступа к репозиториям при старте, возьмите `pnLibrary-<версия>-universal-full.jar`.\n\nКоманды (Bukkit):\n\n| Команда | Что делает |\n|---|---|\n| `/pn` или `/pn updates` | каталог плагинов и обновлений |\n| `/pn updates info <плагин>` | карточка плагина |\n| `/pn updates settings <плагин>` | канал, пауза |\n| `/pn updates history` | история обновлений |\n| `/pn updates backups` | резервные наборы для отката |\n| `/pn check`, `/pn update <плагин>` | проверить, подготовить обновление |\n| `/pn gui` | меню: плагины, обновления, история, откаты |\n| `/pn status` | состояние сервера и плагинов |\n| `/pn events` | журнал событий: ошибки, предупреждения, повторы, стек вызовов |\n| `/pninfo` | версия pnLibrary и платформа, для обращения в поддержку |\n| `/pn money` | управление валютами плагинов |\n| `/pn stats` | почасовая статистика ошибок, задач и событий |\n| `/pn placeholders [test <адрес>]` | список и проверка плейсхолдеров |\n| `/pn registry [вид] [страница]` | всё зарегистрированное: плейсхолдеры, форматы, действия, сервисы, расширения; `find <текст>` ищет по всем |\n| `/pn cooldowns <игрок> [clear]` | что держит игрока в каждом плагине; `clear` сбрасывает |\n| `/pn downloads [now]` | файлы, которые плагины попросили скачать, и их состояние; `now` запускает |\n| `/pn bus`, `/pn tasks` | шина событий, задачи плагинов |\n| `/pn servers`, `/pn notices`, `/pn support` | серверы сети, важные объявления (кому нужен перезапуск), обращение в поддержку |\n| `/pn debug [all\\|плагин]` | отчёт для поддержки |\n\nНа BungeeCord и Velocity команда называется `/pnproxy` (коротко `/pnp`): каталог обновлений, `events`, `bus`, `tasks`, `stats`, `placeholders`, `debug`, `servers`, `channels` и `groups` (группы серверов есть только на прокси). Все команды обновлений и права описаны\nв [docs/updates.md](docs/updates.md).\n\nОстальные права (по умолчанию у операторов):\n\n| Право | Что разрешает |\n|---|---|\n| `pnlibrary.admin` | всё управление pnLibrary |\n| `pnlibrary.events.view` | `/pn events` и сводку ошибок при входе |\n| `pnlibrary.stats` | `/pn stats` и страница статистики в меню |\n| `pnlibrary.channels` | `/pnproxy channels` и `/pn channels`: каналы сообщений, открытые плагинами на прокси и на игровом сервере |\n| `pnlibrary.placeholders` | `/pn placeholders`: список, `info` и проверка плейсхолдеров |\n| `pnlibrary.actions` | `/pn actions`: именованные действия, требования и функции плагинов |\n| `pnlibrary.registry` | `/pn registry`: просмотр реестров с владельцем и видимостью |\n| `pnlibrary.cooldowns` | `/pn cooldowns`: просмотр и сброс кулдаунов игрока |\n| `pnlibrary.downloads` | `/pn downloads`: просмотр и запуск загрузок |\n| `pnlibrary.debug` | `/pn debug` |\n| `pnlibrary.tasks` | `/pn tasks` |\n| `pnlibrary.events.bus` | `/pn bus` |\n| `pnlibrary.groups` | `/pnproxy groups` |\n| `pnlibrary.servers` | `/pn servers` |\n| `pnlibrary.servers.send` | `/pnproxy servers send` и `sendall`: переместить игрока или всех с сервера на другой |\n| `pnlibrary.servers.manage` | `/pnproxy servers add` и `remove`: добавить сервер на прокси до перезапуска или убрать любой |\n| `pnlibrary.currency.list` | список валют в `/pn money` |\n\nПрава обновлений (`pnlibrary.updates.*`) описаны в [docs/updates.md](docs/updates.md).\n\n## Подключение к плагину\n\n```kotlin\ndependencies {\n    compileOnly(\"io.github.pnfolder:pnlibrary-api:<версия>\")\n    // для Bukkit-специфичных возможностей (меню, предметы, визуальные сущности)\n    compileOnly(\"io.github.pnfolder:pnlibrary-bukkit-api:<версия>\")\n}\n```\n\nВ `plugin.yml` плагина: `depend: [pnLibrary]`.\n\nКакие модули подключать и как собрать библиотеку локально, не публикуя, описано в [integration/README.md](integration/README.md).\n\n### Как получить библиотеку для сборки плагина\n\npnLibrary не публикуется в Maven Central. Библиотеку скачивают из исходников нужной версии и ставят в локальный Maven-репозиторий своего компьютера:\n\n```powershell\ngit clone https://github.com/pnFolder/pnLibrary.git\ncd pnLibrary\ngit checkout v0.1.0-dev.6\n./gradlew.bat publishToMavenLocal --no-build-cache\n```\n\nПосле этого в `build.gradle.kts` плагина достаточно `repositories { mavenLocal() }` и зависимости нужной версии (`io.github.pnfolder:pnlibrary-api:0.1.0-dev.6`). Версия в зависимости должна совпадать с тегом, который вы поставили.\nГотовые jar для сервера лежат в [релизах GitHub](https://github.com/pnFolder/pnLibrary/releases). Сборка плагина на GitHub Actions без этого шага не найдёт библиотеку, поэтому плагины собираются и выпускаются локально.\n\n```kotlin\nval library = PnLibraryProvider.get()\nval registration = library.plugins.register(this)\nval context = registration.registerModule(\"main\")   // ModuleContext: tasks, events, configs, placeholders, updates\nval bukkit = library.platform<BukkitPlatform>()   // меню, предметы, визуальные сущности\n```\n\nAPI состоит из интерфейсов, моделей и небольших служебных помощников (билдеры, ключи, сериализаторы); реализация живёт в рантайме. Плагин никогда не зависит от классов\n`core`, а публичный API защищён проверкой бинарной совместимости.\n\n## Сборка\n\n```\n./gradlew build                          # все модули, тесты, проверка API\n./gradlew :distribution:shadowUniversal  # distribution/build/libs/pnLibrary-<версия>-universal.jar\n```\n\nКроме лёгкого `universal` (Adventure скачивается при старте) есть `universal-full` (`shadowUniversalFull`):\nвсё внутри, ничего не скачивается. Он лежит в релизе GitHub как ручная загрузка и в каталог обновлений не входит.\nПлатформенные сборки: `shadowBukkit`, `shadowBungee`, `shadowVelocity`.\n\n## Документация\n\n- [Обзор: весь функционал для людей и ИИ](docs/overview.md)\n- [Архитектура и модули](docs/architecture.md)\n- [Команды: ошибки, уровни ответа, полный пример](docs/commands.md)\n- [События: слушатели, приоритеты, результаты](docs/events.md)\n- [Кулдауны: паузы на игрока и действие](docs/cooldowns.md)\n- [Конфигурации](docs/configuration.md)\n- [Настройки библиотеки и права: `/pn settings`](docs/settings.md)\n- [Обновления: команды, права, откат](docs/updates.md)\n- [Зависимости плагинов: что не хватает, откуда качать, `/pn deps`](docs/dependencies.md)\n- [Сеть: прокси, ключ связи, группы серверов](docs/network.md)\n- [Каналы плагинных сообщений](docs/channels.md)\n- [Kotlin: расширения pnlibrary-kotlin](docs/kotlin.md)\n- [Подключение плагина к pnLibrary: для людей и ИИ](integration/README.md)\n- [Папка `.pnlibrary` в репозитории плагина](docs/repository.md)\n- [Действия и требования](docs/actions.md)\n- [Каталог релизов](docs/releases.md)\n- [Ручная проверка перед выпуском](docs/verification.html)\n- [Плейсхолдеры](docs/placeholders.md)\n- [Хранилища](docs/storage.md)\n- [Задачи](docs/tasks.md)\n- [Диагностика](docs/diagnostics.md)\n- [Метрики](docs/metrics.md)\n- [Валюта](docs/currency.md)\n- [Локализация Minecraft](docs/localization.md)\n- [Расширения](docs/expansions.md)\n- [Черновик API 2](docs/api2-draft.md)\n- [Удалённые политики](docs/remote-policies.md)\n- [Встраиваемый установщик для всех платформ](modules/bootstrap/README.md)\n- [Консольные карточки](modules/console/README.md)"
},
{
"id": "pnClans",
"kind": "Кланы",
"platform": "Paper",
"text": "Кланы, роли, казна и война в одном меню.",
"docs": false,
"rel": [
{
"v": "1.3.0-beta.12",
"date": "2026-12-09",
"notes": "",
"prev": "v1.3.0-beta.11",
"items": [
[
"Поддержка ExcellentEconomy: выбор экономики, команда /clan admin economy",
"",
"708d1579",
"2026-12-09",
10,
234,
41,
true
]
]
},
{
"v": "1.3.0-beta.11",
"date": "2026-12-01",
"notes": "- Переход на pnLibrary 0.1.0-dev.10: нужна эта или более новая версия библиотеки.",
"prev": "v1.3.0-beta.10",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"99267f36",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.3.0-beta.10",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.\n- Плейсхолдеры кланов с `_` в ключе регистрируются через точку, поэтому `%pnclans_battle_wins%` снова находится.\n- Настройки `updateChannel` и `autoUpdate` остались в конфиге, но ни на что не влияют: канал и автозагрузку обновлений теперь решает администратор через pnLibrary.",
"prev": "v1.3.0-beta.9",
"items": [
[
"pnLibrary 0.1.0-dev.9, минимальная версия библиотеки dev.9, urlencoder в libraries()",
"",
"401774a9",
"2026-11-28",
3,
3,
6,
true
],
[
"Модуль pnClans: библиотеки через libraries(), плейсхолдеры классами (root), minecraft { }",
"",
"ba1236c6",
"2026-11-28",
13,
291,
162,
true
],
[
"Версия 1.3.0-beta.10: pnLibrary 0.1.0-dev.7 (API 3)",
"",
"5f773a6a",
"2026-11-26",
3,
12,
1,
true
],
[
"Плейсхолдеры кланов: ключи с _ регистрируются через точку, чтобы %pnclans_battle_wins% находился; тест адресов",
"",
"a5ddc144",
"2026-11-26",
4,
57,
2,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7 (API поколения 3)",
"",
"795893ff",
"2026-11-26",
3,
9,
19,
true
]
]
},
{
"v": "1.3.0-beta.9",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает. Плейсхолдеры клана регистрируются через Java-интерфейсы pnLibrary: исправлен сбой LinkageError при запуске.",
"prev": "v1.3.0-beta.8",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"2c39c82f",
"2026-11-21",
4,
26,
12,
true
]
]
},
{
"v": "1.3.0-beta.8",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.\n- Лёгкий jar и настраиваемый плейсхолдер `%pnclans_clan%` сохранены.",
"prev": "v1.3.0-beta.6",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"534c8eaa",
"2026-11-21",
7,
36,
9,
true
],
[
"Удалён неиспользуемый AutoUpdater (обновления делает pnLibrary), значения плейсхолдеров клана не зависят от плагина и покрыты тестами",
"",
"71932964",
"2026-11-13",
5,
102,
363,
true
],
[
"CI: версия pnLibrary берётся из build.gradle.kts, сборка библиотеки на JDK 21",
"",
"27a933ca",
"2026-11-13",
1,
2,
2,
true
],
[
"CI: собрать pnLibrary из тега и опубликовать в mavenLocal перед сборкой плагина",
"",
"45c48c60",
"2026-11-13",
1,
17,
0,
true
],
[
"Заметки релиза beta.7 убраны из корня: выпуск только после выхода библиотеки 0.1.x в каталог",
"",
"46e23a4e",
"2026-11-13",
1,
0,
11,
true
],
[
"Версия 1.3.0-beta.7: pnLibrary 0.1.0-dev.3 из mavenLocal, раздел сборки в README",
"",
"1a40e7c9",
"2026-11-13",
4,
28,
3,
true
],
[
"Перенос на pnLibrary 0.1.0-dev.1 поверх лёгкого jar и настраиваемых плейсхолдеров",
"",
"afcad144",
"2026-11-13",
68,
1793,
1974,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"decc7c01",
"2026-11-11",
4,
4,
4,
true
],
[
"Ссылка Discord: возвращена прежняя",
"",
"6bb01a7f",
"2026-11-11",
6,
4,
6,
true
]
]
},
{
"v": "1.3.0-beta.6",
"date": "2026-11-11",
"notes": "- Лёгкий jar (около 6,6 МБ): Kotlin скачивается сервером, Gson и Adventure берутся из Paper.\n- Плейсхолдер `%pnclans_clan%` настраивается в `config.yml`.\n- Новая ссылка поддержки в Discord: https://discord.gg/wYgprUUMhm.",
"prev": "v1.3.0-beta.5",
"items": [
[
"Релиз 1.3.0-beta.6",
"",
"4b7ff5b3",
"2026-11-11",
3,
18,
1,
true
],
[
"Плейсхолдер %pnclans_clan% настраивается в конфиге; лёгкий jar: Kotlin, Gson и Adventure не вшиваются; ссылка поддержки",
"",
"63aad1d2",
"2026-11-11",
10,
81,
10,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"23137d1d",
"2026-11-10",
4,
4,
4,
true
]
]
},
{
"v": "1.3.0-beta.5",
"date": "2026-11-02",
"notes": "## Главное\n\n- Плагин работает на pnLibrary 0.0.1-dev.6: сам установит её при первом запуске, обновления, диагностика, метрики и удалённая политика идут через библиотеку.\n- Единый логгер: предупреждения и ошибки попадают в журнал и в отчёт диагностики.\n- Плейсхолдеры кланов зарегистрированы через pnLibrary.",
"prev": "v1.3.0-beta.4",
"items": [
[
"Версия 1.3.0-beta.5",
"",
"3daa953e",
"2026-11-02",
3,
14,
1,
true
],
[
"Плейсхолдеры через pnLibrary",
"",
"090e9499",
"2026-11-01",
4,
43,
27,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"564975a7",
"2026-11-01",
10,
73,
41,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"c29db34f",
"2026-11-01",
28,
182,
106,
true
],
[
"Команда диагностики: /pn debug вместо удалённого /pndebug",
"",
"098df689",
"2026-11-01",
2,
4,
4,
true
],
[
"CI: поправить маску JAR в build.yml (paper-mc1.21.11)",
"",
"d3e91f3f",
"2026-11-01",
1,
1,
1,
true
],
[
"Метрики: подключить fast-stats",
"",
"a4922ad6",
"2026-11-01",
1,
2,
1,
true
],
[
"Перевести pnClans на pnLibrary 0.0.1-dev.6: bootstrap, политика, метрики, свой слой YAML-конфигов",
"",
"3c1ea52a",
"2026-11-01",
11,
182,
358,
true
],
[
"fix: integrate with current pnLibrary runtime",
"",
"e4ac0fcf",
"2026-09-09",
3,
21,
25,
true
]
]
},
{
"v": "1.3.0-beta.4",
"date": "2026-09-06",
"notes": "## Главное\n\n- Подключение к pnLibrary 0.0.1-dev.6: обновления, диагностика, метрики и единый журнал.",
"prev": "v1.3.0-beta.3",
"items": [
[
"feat: integrate pnLibrary runtime and bootstrap",
"",
"403cb6b5",
"2026-09-06",
11,
964,
473,
true
]
]
},
{
"v": "1.3.0-beta.3",
"date": "2026-09-05",
"notes": "",
"prev": "v1.3.0-beta.2",
"items": [
[
"feat: make GUI background configurable",
"",
"bf303e09",
"2026-09-05",
21,
82,
75,
true
]
]
},
{
"v": "1.3.0-beta.2",
"date": "2026-09-04",
"notes": "",
"prev": "v1.3.0-beta.1",
"items": [
[
"release: prepare v1.3.0-beta.2",
"",
"55ea9f3f",
"2026-09-04",
1,
13,
0,
true
],
[
"fix: align release workflow with authoring contract",
"",
"cb55fcb4",
"2026-09-04",
1,
20,
8,
true
],
[
"chore: prepare v1.3.0-beta.2 release metadata",
"",
"4bac50a3",
"2026-09-04",
1,
2,
2,
true
],
[
"fix: require explicit confirmation for clan disband command",
"",
"302eb010",
"2026-09-04",
1,
11,
0,
true
],
[
"feat: add clan disband command",
"",
"9861ae10",
"2026-09-04",
1,
21,
3,
true
],
[
"fix: normalize existing releases to regular GitHub releases",
"",
"cee987f7",
"2026-08-29",
1,
7,
2,
true
],
[
"fix: publish all tagged versions as normal releases",
"",
"c3cb13b5",
"2026-08-29",
1,
1,
12,
true
]
]
},
{
"v": "1.3.0-beta.1",
"date": "2026-08-29",
"notes": "",
"prev": "v1.2.2-beta.2",
"items": [
[
"feat: add points anti-farm and extended admin tooling",
"Prepare v1.3.0-beta.1 with anti-farm rules, expanded admin tooling, canonical release assets, and RC-aware updater support.",
"a63d55ad",
"2026-08-29",
22,
1739,
169,
true
]
]
},
{
"v": "1.2.2-beta.2",
"date": "2026-08-25",
"notes": "",
"prev": "v1.2.2-beta.1",
"items": [
[
"fix: classify update channels by tag only",
"Release pnClans 1.2.2-beta.2 so update channels depend only on semantic version tags, not GitHub's prerelease flag.",
"81c26a9d",
"2026-08-25",
0,
0,
0,
true
],
[
"chore: bump version to 1.2.2-beta.2",
"",
"21e413e9",
"2026-08-25",
1,
1,
1,
true
],
[
"fix: classify update channels only by release tag",
"",
"442920c1",
"2026-08-25",
1,
11,
9,
true
]
]
},
{
"v": "1.2.2-beta.1",
"date": "2026-08-25",
"notes": "",
"prev": "v1.2.1",
"items": [
[
"release: configurable UI hardening and beta update channels",
"Prepare pnClans 1.2.2-beta.1 with config-driven GUI hardening, safe migrations, update channels, treasury configuration, validation, and Java 21/25 release builds.",
"0555c9ed",
"2026-08-25",
26,
2378,
2676,
true
]
]
},
{
"v": "1.2.1",
"date": "2026-08-25",
"notes": "",
"prev": "v1.2.0",
"items": [
[
"fix: stabilize pnClans v1.2.1 systems (#2)",
"Stabilize clan shop purchases, quest reward delivery, Battle Lobby lifecycle, MMR handling, configuration backfill, and Java 21/25 release builds.",
"b129b288",
"2026-08-25",
17,
1860,
1319,
true
],
[
"feat(gui): redesign the no-clan menu",
"",
"5e535908",
"2026-08-22",
1,
55,
26,
true
]
]
},
{
"v": "1.2.0",
"date": "2026-08-12",
"notes": "",
"prev": "v1.1.5",
"items": [
[
"feat: add clan quests battles and stats",
"",
"1f5bea21",
"2026-08-12",
54,
3954,
192,
true
],
[
"Create README.md",
"",
"e7c832d1",
"2026-08-07",
1,
1,
0,
true
],
[
"Update BukkitPlugin.kt",
"",
"1f6ab505",
"2026-08-05",
1,
1,
18,
true
]
]
},
{
"v": "1.1.5",
"date": "2026-08-10",
"notes": "",
"prev": "v1.1.4",
"items": [
[
"security: harden storage gui and update paths",
"",
"c4d7ee7e",
"2026-08-10",
32,
395,
442,
true
]
]
},
{
"v": "1.1.4",
"date": "2026-08-10",
"notes": "",
"prev": "v1.1.3",
"items": [
[
"perf: reduce repeated clan update work",
"",
"e72de2ea",
"2026-08-10",
5,
5,
14,
true
]
]
},
{
"v": "1.1.3",
"date": "2026-08-10",
"notes": "",
"prev": "v1.1.2",
"items": [
[
"build: publish Java 21 and Java 25 jars",
"",
"21d14eff",
"2026-08-10",
3,
10,
7,
true
]
]
},
{
"v": "1.1.2",
"date": "2026-08-10",
"notes": "",
"prev": "v1.0.6",
"items": [
[
"chore: bump version to 1.1.2",
"",
"2074c07b",
"2026-08-10",
3,
4,
4,
true
],
[
"fix: target Paper 1.21.11 with Java 25",
"",
"177fc34b",
"2026-08-10",
5,
14,
10,
true
],
[
"feat: define supported platform policy",
"",
"b8734c2a",
"2026-08-10",
6,
56,
19,
true
],
[
"feat: expand clan shop catalogue and rewards",
"",
"56af6dda",
"2026-08-10",
6,
1012,
134,
true
],
[
"fix: correct gui item rendering and clicks",
"",
"fcb0d886",
"2026-08-10",
2,
29,
9,
true
],
[
"feat: add category shop checkout flow",
"",
"4798138a",
"2026-08-10",
11,
583,
49,
true
],
[
"fix: restore hall of fame and enable shop purchases",
"",
"72c0c8d1",
"2026-08-10",
3,
29,
5,
true
],
[
"feat: add shop and quest menu layouts",
"",
"041643e6",
"2026-08-10",
7,
102,
2,
true
],
[
"feat: add flexible shop and quest configs",
"",
"f6e87b33",
"2026-08-10",
3,
83,
0,
true
],
[
"feat: add config-bound addon GUI items",
"",
"2b2ac0e0",
"2026-08-10",
9,
163,
2,
true
],
[
"feat: organize clan operations API",
"",
"4eab2025",
"2026-08-10",
11,
133,
33,
true
],
[
"feat: add cancellable clan operation events",
"",
"c389fee0",
"2026-08-10",
7,
122,
25,
true
],
[
"fix: persist activity reward limits",
"",
"88fa46ab",
"2026-08-09",
6,
45,
21,
true
],
[
"refactor: normalize cancellable clan events",
"",
"5fa36a30",
"2026-08-09",
4,
40,
16,
true
],
[
"feat: organize clan event API",
"",
"bee0db20",
"2026-08-09",
5,
90,
0,
true
],
[
"feat: add capped activity point rewards",
"",
"2be27c61",
"2026-08-09",
3,
121,
0,
true
],
[
"feat: award clan points for mob kills",
"",
"68b6d6b3",
"2026-08-09",
2,
22,
0,
true
],
[
"feat: award clan points for player kills",
"",
"3886ba32",
"2026-08-09",
2,
10,
1,
true
],
[
"feat: add typed points transaction events",
"",
"d44d0190",
"2026-08-09",
6,
67,
13,
true
],
[
"feat: add clan points service",
"",
"45e2935e",
"2026-08-09",
7,
91,
3,
true
],
[
"feat: add clan reward points",
"",
"e3573a11",
"2026-08-09",
6,
36,
6,
true
],
[
"fix: persist member progress",
"",
"8900c7ec",
"2026-08-09",
2,
31,
5,
true
],
[
"feat: add clan teammate highlighting",
"",
"3362377c",
"2026-08-09",
18,
1105,
10,
true
]
]
},
{
"v": "1.0.6",
"date": "2026-08-07",
"notes": "",
"prev": "v1.0.5",
"items": [
[
"Bump version to 1.0.6",
"",
"ae2e7517",
"2026-08-07",
1,
1,
1,
true
],
[
"Add bStats integration",
"",
"41fb3e80",
"2026-08-07",
2,
21,
0,
true
],
[
"Add configurable clan chat modes",
"",
"0db7588f",
"2026-08-07",
4,
189,
17,
true
]
]
},
{
"v": "1.0.5",
"date": "2026-08-06",
"notes": "",
"prev": "v1.0.4",
"items": [
[
"chore: remove debug commands (testhighlight, packettest)",
"",
"526a9efb",
"2026-08-06",
1,
1,
0,
true
]
]
},
{
"v": "1.0.4",
"date": "2026-08-06",
"notes": "",
"prev": "v1.0.3",
"items": [
[
"feat: securely require clan name in accept/deny commands and update MiniMessage styling",
"",
"acfa238e",
"2026-08-06",
3,
23,
7,
true
],
[
"fix: disable legacy color translation for MiniMessage parsing",
"",
"e2cd345a",
"2026-08-06",
3,
10,
7,
true
],
[
"style: beautify clan invite instructions with MiniMessage",
"",
"52ddf5b2",
"2026-08-06",
1,
3,
2,
true
],
[
"release: bump version to 1.0.3 and add getLeader to Clan interface",
"",
"cf099ee5",
"2026-08-05",
1,
6,
0,
true
],
[
"release: bump version to 1.0.3 for performance optimization update",
"",
"aed0eda1",
"2026-08-05",
1,
1,
1,
true
],
[
"feat: add MiniMessageAction for clickable chat components",
"",
"306562f1",
"2026-08-06",
1,
16,
0,
true
],
[
"release: bump version to 1.0.3 and add getLeader to Clan interface",
"",
"78f304fa",
"2026-08-05",
1,
6,
0,
true
],
[
"release: bump version to 1.0.3 for performance optimization update",
"",
"44bb1718",
"2026-08-05",
1,
1,
1,
true
]
]
},
{
"v": "1.0.3",
"date": "2026-08-05",
"notes": "",
"prev": "v1.0.2",
"items": [
[
"fix(invite): fix lowercase typo senderclan -> senderClan introduced by bulk regex replacement",
"",
"2e07d78c",
"2026-08-05",
1,
1,
1,
true
],
[
"perf(core): replace remaining O(N) users.find scans with getMember in ClanListener, ClanCommand, ClanInviteService, MembersUX",
"",
"a3f1017b",
"2026-08-05",
4,
8,
8,
true
],
[
"perf(ux): cache SimpleDateFormat instances in HistoryUX companion object to avoid per-render object creation",
"",
"085ed020",
"2026-08-05",
1,
6,
2,
true
],
[
"perf(core): replace all O(N) clan.users.find{uuid} scans with O(1) clan.getMember(uuid) across 10+ files",
"",
"be1b5185",
"2026-08-05",
13,
32,
20,
true
],
[
"fix(ux): remove dead isLeader computation with broken logic in UpgradeUX levelPlaceholders",
"",
"873aee8b",
"2026-08-05",
1,
1,
2,
true
],
[
"fix(analytics): remove invalid companion object inside singleton object in ErrorReporter",
"",
"1159423f",
"2026-08-05",
1,
3,
5,
true
],
[
"fix(clan): keep _uuidToClan index in sync on addUser/removeUser across all call sites",
"",
"23eee08d",
"2026-08-05",
4,
25,
3,
true
],
[
"perf(analytics): cache system properties and clean up StringBuilder usage in ErrorReporter",
"",
"ab062c55",
"2026-08-05",
1,
10,
5,
true
],
[
"refactor(command): remove redundant equalsIgnoreCase extension, use Kotlin built-in in ClanCommand",
"",
"1e3eb4c0",
"2026-08-05",
1,
1,
2,
true
],
[
"perf(updater): cache JAR version regex in companion object and disconnect HTTP connection after use",
"",
"452fb276",
"2026-08-05",
1,
6,
2,
true
],
[
"refactor(ux): remove unused animatedStars() dead code from MainUX",
"",
"b9a33369",
"2026-08-05",
1,
0,
5,
true
],
[
"perf(clan): replace O(N) clan scan in PlaytimeTracker with O(1) getClanByUuid lookup",
"",
"2e46f186",
"2026-08-05",
1,
1,
1,
true
],
[
"perf(clan): O(1) UUID->Clan index map and cached name regex in ClanService",
"",
"adcd6409",
"2026-08-05",
1,
16,
7,
true
],
[
"refactor(listener): suppress legacy chat deprecation warning in ClanListener",
"",
"42f35f2a",
"2026-08-05",
1,
1,
0,
true
],
[
"perf(ux): optimize leader check evaluation order in UserPermissionsUX",
"",
"8a07011f",
"2026-08-05",
1,
1,
1,
true
],
[
"fix(ux): remove stale EnumMap GUI caching in RolePermissionsUX for reliable reloads",
"",
"b77de03e",
"2026-08-05",
1,
0,
18,
true
],
[
"fix(teleport): add missing startLocation variable declaration in TeleportService",
"",
"7ef10073",
"2026-08-05",
1,
2,
0,
true
],
[
"fix(gui): guarantee activeGuis memory cleanup on player quit in GuiListener",
"",
"c6ceadaa",
"2026-08-05",
1,
0,
2,
true
],
[
"perf(teleport): allocation-free distance check and async teleport fallback in TeleportService",
"",
"8fd9f9d0",
"2026-08-05",
1,
13,
4,
true
],
[
"perf(ux): cache BarColor and BarStyle enum parsing in TimedBossBarService",
"",
"9e2cd7c0",
"2026-08-05",
1,
8,
2,
true
],
[
"perf(gui): short-circuit empty name/lore and suppress deprecations in ItemBuilder",
"",
"de8ac07c",
"2026-08-05",
1,
6,
0,
true
],
[
"perf(storage): fast empty-chest short-circuit and deprecation suppression in ItemStackSerializer",
"",
"bf037e5b",
"2026-08-05",
1,
3,
0,
true
],
[
"perf(architecture): implement O(1) ConcurrentHashMap for ClanImpl member operations and WAL connection pooling for SQLiteClanStorage",
"",
"141c2845",
"2026-08-05",
2,
133,
128,
true
],
[
"perf(optimization): optimize collection sorting in TopClansUX & MembersUX, short-circuit PlaceholderRegistry & ColorUtil parsing",
"",
"cb57d323",
"2026-08-05",
4,
30,
19,
true
],
[
"refactor(cleanup): audit codebase, clean deprecation suppressions, and optimize imports",
"",
"7ab6d829",
"2026-08-05",
1,
4,
0,
true
]
]
},
{
"v": "1.0.2",
"date": "2026-08-05",
"notes": "",
"prev": "v1.0.1",
"items": [
[
"release: bump version to 1.0.2 with enhanced AutoUpdater downloading and single-jar update atomic swapping",
"",
"3ba24615",
"2026-08-05",
3,
14,
10,
true
],
[
"fix(members): render dynamic lore templates (member, member_self, member_no_permission) depending on viewer permissions and self-view",
"",
"2f392777",
"2026-08-05",
2,
36,
5,
true
],
[
"fix(members): replace middle-click with Shift+LMB for UserPermissionsUX access across all game modes",
"",
"052ea08c",
"2026-08-05",
2,
4,
14,
true
],
[
"feat(reload): implement live config reload with active GUI refresh for all viewing online players and persist standards rules",
"",
"8a4b379f",
"2026-08-05",
4,
36,
3,
true
],
[
"feat(config): make member item templates, click bindings, and lores 100% config-driven in menus.yml",
"",
"5c5614b9",
"2026-08-05",
2,
30,
30,
true
],
[
"feat(ux): implement UserPermissionsUX for editing individual member permission overrides directly from MembersUX via Middle-Click",
"",
"3f18d237",
"2026-08-05",
2,
112,
8,
true
],
[
"fix(members): handle automatic leadership transfer when promoting Deputy to Leader and add Middle-Click role permissions editor access",
"",
"00055057",
"2026-08-05",
2,
44,
18,
true
],
[
"fix(build): ensure runServer task uses shadowJar output for immediate test server updates",
"",
"9b272e05",
"2026-08-05",
1,
6,
0,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-08-05",
"notes": "",
"prev": "v1.0.0",
"items": [
[
"bump: version 1.0.1 with auto-updater and automatic old jar cleanup",
"",
"e54328aa",
"2026-08-05",
6,
320,
0,
true
],
[
"feat(updater): add automatic cleanup of old versioned jar files upon plugin startup",
"",
"678aef9b",
"2026-08-05",
1,
48,
9,
true
],
[
"feat(updater): implement asynchronous GitHub release auto-updater (enabled by default, configurable via autoUpdate and checkUpdates)",
"",
"60e0fe8c",
"2026-08-05",
3,
198,
1,
true
]
]
}
],
"readme": "# pnClans\n\n### Клановая система для Paper, в которой всё важное находится в одном меню\n\n[](https://github.com/pnFolder/pnClans/releases)\n[](https://papermc.io/)\n[](https://adoptium.net/)\n[](https://github.com/pnFolder/pnClans/tree/dev)\n\n  \n\nНажмите на изображение, чтобы открыть его в полном размере.\n\n> **pnClans** объединяет клановое управление, роли, казну, дома, склад, прокачку, PvP и клановый чат в понятный GUI. Плагин рассчитан на серверы Paper и поддерживает расширение через API и аддоны.\n\n[Установка](#установка) | [Команды](#команды) | [Возможности](#возможности) | [Галерея](#галерея) | [Настройка](#настройка) | [PlaceholderAPI](#placeholderapi) | [API](#api-и-аддоны)\n\n## Возможности\n\n| Для игроков | Для лидера клана | Для сервера |\n| --- | --- | --- |\n| Удобное главное меню `/clan` | Роли и права участников | SQLite или JSON-хранилище |\n| Клановые дома и телепортация | Казна и история операций | Vault и PlaceholderAPI |\n| Общий виртуальный склад | Настройки PvP, чата и уведомлений | Настраиваемые GUI и сообщения |\n| Топ кланов и статистика | Прокачка и уровни клана | API, аддоны и внешние подкоманды |\n| Подсветка соклановцев | Цвет и режим отображения подсветки | Проверка обновлений |\n\n### Подсветка соклановцев\n\nНовая система меток делает командную игру удобнее: игроки одного клана могут видеть друг друга через контур или цветную виртуальную броню. Цвет, режим и условие показа выбираются в меню настроек клана.\n\n  \n  \n\n## Галерея\n\nВсе изображения кликабельны и открываются в исходном размере.\n\n  \n  \n\n  \n  \n\n## Установка\n\n1. Скачайте подходящий JAR со страницы [Releases](https://github.com/pnFolder/pnClans/releases): `pnClans-<version>-java21-all.jar` для Java 21 или `pnClans-<version>-java25-all.jar` для Java 25. Для сборки используйте `./gradlew.bat build -PjavaTarget=21` или `./gradlew.bat build -PjavaTarget=25`.\n2. Установите совместимый `pnLibrary-bukkit` в папку `plugins/`.\n3. Поместите JAR pnClans в ту же папку `plugins/`.\n4. Для экономики установите Vault и совместимый экономический плагин.\n5. Перезапустите сервер. Плагин создаст `config.yml`, `menus.yml`, `messages.yml`, `points.yml`, `shop.yml`, `quests.yml` и `battles.yml` в папке `plugins/pnClans`.\n\n<details>\n<summary>**Требования и зависимости**</summary>\n\n| Компонент | Назначение | Обязателен |\n| --- | --- | --- |\n| Paper `1.21.11` | Целевое ядро сборки и проверки релиза | Да |\n| Java `21` или `25` | Среда запуска и версия байткода выбранного JAR | Да |\n| pnLibrary `0.1.x` (собирается локально) | Общий runtime, MBox, bStats и зашифрованная диагностика | Да |\n| Vault + экономика | Стоимость создания клана и казна | Для экономики |\n| PlaceholderAPI | Плейсхолдеры для TAB, чатов и скорбордов | Нет |\n| PlayerPoints | Альтернативная валюта кланового магазина | Нет |\n\n</details>\n\n### Сборка для разработчика\n\npnLibrary больше не публикуется в Maven Central. Перед сборкой плагина скачайте библиотеку, переключитесь на ветку `next` и опубликуйте её в локальный Maven:\n\n```powershell\n./gradlew.bat publishToMavenLocal --no-build-cache\n```\n\nЗатем в папке pnClans выполните `./gradlew.bat build`. Версия библиотеки задаётся в `build.gradle.kts` (`pnLibraryVersion`).\n\n### Диагностика pnLibrary\n\npnClans регистрирует в pnLibrary сведения о хранилище, количестве загруженных\nкланов и участников, подключении экономики, PlaceholderAPI, PacketEvents и\nаддонах. Ошибки из `ErrorReporter` автоматически попадают в общий отчёт без\nимён и UUID игроков. Разрешённые конфигурации очищаются от паролей, токенов,\nключей и webhook перед шифрованием.\n\n```text\n/pn debug pnClans\n/pn debug pnClans --config\n/pn debug pnClans --full\n```\n\nКомандой владеет pnLibrary; отдельная debug-команда в pnClans не регистрируется.\n\n### Автоматические обновления\n\npnClans регистрирует репозиторий `pnFolder/pnClans`, выбранный в конфигурации\nканал и шаблон JAR в общем обновляторе pnLibrary. Текущая версия автоматически\nчитается из `plugin.yml`: отдельная константа версии в исходном коде не нужна.\nНа Java 25 и новее выбирается артефакт `*-java25.jar`, на Java 21–24 —\n`*-java21.jar`. Версия Java и минимальное требование выбранного файла выводятся\nв панели обновления.\npnLibrary проверяет GitHub сразу и каждые 30 минут, сверяет `checksums.sha256`,\nпроверяет `plugin.yml` внутри JAR и кладёт принятый файл в `plugins/update`.\nУстановка выполняется при следующем полном перезапуске сервера.\n\nПараметр `autoUpdate: false` в `config.yml` отключает автоматическую загрузку,\nно сохраняет проверку, уведомления в консоли и администратору при входе, а также\nручное действие `/pn update pnClans`. Общие команды: `/pn status`, `/pn updates`,\n`/pn check`, `/pn update <плагин>` и `/pn support`. Discord-ссылка хранится\nцентрализованно в pnLibrary.\n\n### Поддержка версий Minecraft\n\n- Минимальная заявленная версия: Paper `1.16.5`.\n- Релиз компилируется против Paper API `1.21.11` и проверяется на Paper `1.21.11` с Java `21` и `25`.\n- Код не использует API ниже Paper `1.18` без необходимости, поэтому Paper `1.18` и новее остаётся поддерживаемым диапазоном при запуске на соответствующей Java.\n- Paper `1.16.5`–`1.17.1` работает в режиме best effort; корректная работа всех функций на этих версиях не гарантируется.\n- Если возникнет проблема совместимости, приложите лог запуска и версию Paper в теме форума нашего [Discord-сервера](https://discord.gg/rSxZAVW7uC).\n\n## Команды\n\nГлавная команда: `/clan`. Алиасы: `/c`, `/clans`.\n\n| Команда | Что делает |\n| --- | --- |\n| `/clan` или `/clan menu` | Открывает главное меню клана. |\n| `/clan create <название>` | Создаёт клан. Если не указать название, откроется меню. |\n| `/clan accept <клан>` | Принимает приглашение в клан. |\n| `/clan deny <клан>` | Отклоняет приглашение. |\n| `/clan top` | Открывает топ кланов. |\n| `/clan stats [игрок] [day\\|week\\|month\\|all]` | Показывает убийства, смерти и K/D участника в текущем клане за UTC-период. |\n| `/clan battle` | Открывает поле клановых битв. |\n| `/clan battle <клан>` | Отправляет выбранному клану боевой вызов. |\n| `/clan battle accept <challenge-id>` | Принимает входящий боевой вызов. |\n| `/clan battle decline <challenge-id>` | Отклоняет входящий боевой вызов. |\n| `/clan home [ключ]` | Телепортирует к клановому дому. |\n| `/clan sethome [ключ]` | Устанавливает клановый дом. |\n| `/clan delhome [ключ]` | Удаляет клановый дом. |\n| `/clan deposit` или `/clan withdraw` | Открывает казну. |\n| `/clan chest` | Открывает общий склад клана. |\n| `/clan reload` | Перезагружает конфигурации и открытые GUI. Требует `pnclans.admin`. |\n| `/clan admin help` | Показывает полный набор административных операций. |\n\n<details>\n<summary>**Права Bukkit**</summary>\n\n| Право | По умолчанию | Назначение |\n| --- | --- | --- |\n| `pnclans.use` | Все игроки | Базовый доступ к pnClans. |\n| `pnclans.admin` | OP | Доступ к проверке кланов, MMR, казне, очкам, уровням, участникам, квестам, битвам, сохранению и reload. |\n\nПрава на действия внутри клана выдаются лидером через роли в GUI. Это доступ к казне, приглашениям, домам, складу, улучшениям, PvP, чату, подсветке и организации клановых битв. Отправка, принятие и отклонение боевого вызова требуют права `START_BATTLE`.\n\n</details>\n\n## Настройка\n\n| Файл | Что настраивается |\n| --- | --- |\n| `config.yml` | Модули, хранилище, экономика, роли, клановый чат и подсветка. |\n| `menus.yml` | Внешний вид GUI, слоты, предметы и список клановых домов. |\n| `messages.yml` | Сообщения, звуки, title, action bar и частицы для игровых событий. |\n| `shop.yml` | Категории, редкости, товары, валюты, способы оплаты, награды и внешний вид кланового магазина. |\n| `quests.yml` | Каталог клановых квестов и требования магазина. |\n| `battles.yml` | Арены, правила, лимиты, награды и внешний вид поля клановых битв. |\n\nДекоративный фон GUI настраивается в секции `background` файла `menus.yml`. Можно заменить оба материала, изменить наборы слотов или отключить фон через `enabled: false`. Фон подключается явно только в тех GUI, которым он нужен; функциональные элементы меню имеют приоритет над декоративными слотами.\n\nВ `config.yml` можно отключить отдельные модули: `homes`, `treasury`, `chest`, `upgrades` и `pvp`. Для кланового чата доступны два режима: префикс сообщения, например `!Привет`, или отдельная команда, например `/cc Привет`.\n\n### Награды магазина\n\nКаждый товар в `shop.yml` может комбинировать несколько действий из `rewards`. Стандартные примеры включают команду консоли и зачарованный предмет.\n\n```yaml\nrewards:\n  - !console_command\n    command: \"minecraft:give {player} golden_apple {quantity}\"\n  - !item_reward\n    item: DIAMOND_SWORD\n    amount: 1\n    name: \"&#5EA9FDКлинок клана\"\n    lore:\n      - \"&7Выдан игроку &f{player}\"\n    enchantments:\n      SHARPNESS: 5\n      UNBREAKING: 3\n    unbreakable: true\n```\n\nВ наградах доступны `{player}`, `{player_name}`, `{product}`, `{quantity}` и `{clan}`. Предметы с количеством выше размера стака выдаются несколькими стаками; остаток падает рядом с покупателем.\n\n### Клановые квесты и битвы\n\nКвесты имеют общий прогресс клана и получают прогресс из реальных действий: убийств игроков и мобов, активности, вступления участников, домов, казны, магазина и организованных битв. Квесты могут иметь prerequisites, повторяться ежедневно или еженедельно и выдавать клановые очки и настроенные `Action`-награды.\n\nКлановая битва проходит на арене из `battles.yml`: один клан отправляет вызов, второй подтверждает его, после чего участники телепортируются на две точки. Бой заканчивается достижением лимита убийств, таймером или forfeit. Победитель получает MMR и очки, а убийства, урон, участие и победы двигают боевые квесты. Управление доступно в `/clan` → `Клановые битвы` или через `/clan battle accept <challenge-id>` и `/clan battle decline <challenge-id>`.\n\nМодуль битв по умолчанию выключен. Перед установкой `enabled: true` укажите для каждой арены точный загруженный мир, две безопасные точки появления и `radius`. Арена резервируется за одним матчем, а участники не могут покинуть настроенный радиус до завершения боя.\n\nАктивный бой защищён от разрушения состояния: обычный reload блокируется до завершения матча, удаление клана требует явного подтверждения и завершает бой техническим поражением, а выход последнего бойца означает forfeit. Активные матчи и ожидающие вызовы не сохраняются между перезапусками сервера.\n\n### Администрирование\n\n`/clan admin` работает и от игрока, и из консоли. Изменения журналируются в серверном логе.\n\n- `/clan admin info <clan>` — сводка клана.\n- `/clan admin stats <player> [day|week|month|all]` — статистика любого текущего участника.\n- `/clan admin mmr <add|remove|set> <clan> <amount>` — изменение MMR.\n- `/clan admin bank <add|remove|set> <clan> <amount>` — изменение казны с записью в журнал операций.\n- `/clan admin points <add|remove|set> <clan> <amount>` — изменение клановых очков через событийный сервис.\n- `/clan admin level set <clan> <1..5>` — установка уровня.\n- `/clan admin member remove <player>` — исключение участника; лидер защищён от случайного удаления.\n- `/clan admin quest reset <clan> <quest-id>` — полный сброс одного квеста.\n- `/clan admin battle stop <clan> [winner-clan]` — контролируемое завершение матча.\n- `/clan admin save` и `/clan admin reload` — сохранение и перезагрузка конфигураций и данных.\n\n## PlaceholderAPI\n\nПлейсхолдеры `pnclans` публикуются через pnLibrary автоматически, если PlaceholderAPI установлен. Используйте плейсхолдеры в скорбордах, TAB, чатах и других совместимых плагинах.\n\n| Плейсхолдер | Значение | Без клана |\n| --- | --- | --- |\n| `%pnclans_clan%` или `%pnclans_name%` | Название клана игрока | `Нет` |\n| `%pnclans_tag%` | Цветной тег `[Название]` | Пустая строка |\n| `%pnclans_role%` | Роль игрока | `Нет` |\n| `%pnclans_level%` | Уровень клана | `0` |\n| `%pnclans_balance%` или `%pnclans_bank%` | Баланс казны | `0` |\n| `%pnclans_mmr%` | Рейтинг клана | `0` |\n| `%pnclans_kills%` | Убийства клана | `0` |\n| `%pnclans_deaths%` | Смерти клана | `0` |\n| `%pnclans_battle_wins%` | Победы в организованных битвах | `0` |\n| `%pnclans_battle_losses%` | Поражения в организованных битвах | `0` |\n| `%pnclans_wins%` или `%pnclans_losses%` | Короткие алиасы побед и поражений | `0` |\n| `%pnclans_members%` | Участники в формате `онлайн/всего` | `0/0` |\n\nВ собственных сообщениях pnClans доступны внутренние ключи: `{clan}`, `{clan_name}`, `{clan_tag}`, `{clan_role}`, `{clan_level}`, `{clan_balance}`, `{clan_mmr}`, `{clan_kills}`, `{clan_deaths}`, `{clan_battle_wins}`, `{clan_battle_losses}`, `{clan_members}` и `{player_name}`.\n\n## API и аддоны\n\npnClans предоставляет публичный API для других Bukkit-плагинов. Аддоны могут добавлять свои подкоманды `/clan`, кнопки в главное меню, плейсхолдеры и обработчики событий.\n\nПодробное руководство и готовые примеры: **[ADDON_API.md](ADDON_API.md)**.\n\nДля разработки:\n\n```powershell\n.\\gradlew.bat build\n.\\gradlew.bat runServer\n```\n\n## Лицензия\n\nЛицензия пока не указана. До её добавления условия использования и распространения следует согласовывать с автором проекта.\n\n## Экономика (Vault или ExcellentEconomy)\n\nВклады в казну, создание клана и оплата «Монетами» в магазине идут через одну экономику. Выбор в `config.yml`:\n\n```yaml\neconomy:\n  provider: EXCELLENT    # VAULT (по умолчанию) или EXCELLENT\n  excellentCurrency: coins\n```\n\nПосле правки выполните `/clan reload`. Проверить, что подключено и какие валюты есть: `/clan admin economy`.\nЕсли плагин или валюта не найдены, предупреждение выводится в консоль при старте и после перезагрузки."
},
{
"id": "pnBans",
"kind": "Модерация",
"platform": "Paper",
"text": "Баны, муты, предупреждения и история нарушений.",
"docs": false,
"rel": [
{
"v": "1.1.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.1.2",
"items": [
[
"Версия 1.1.3: подключение к pnLibrary 0.1.0-dev.10",
"",
"65f0aaa1",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.1.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.\n- Канал и автозагрузку обновлений плагина теперь решает администратор через pnLibrary.",
"prev": "v1.1.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"fb5733fa",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.1.2: pnLibrary 0.1.0-dev.7",
"",
"3c5903f7",
"2026-11-26",
3,
10,
1,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: новые пакеты remote, без channel/automaticDownload/support",
"",
"0281d6d7",
"2026-11-26",
2,
3,
8,
true
]
]
},
{
"v": "1.1.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.1.0",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"dacf3fcf",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.0.1",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"8b11ff88",
"2026-11-21",
7,
49,
7,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"f9ef4e83",
"2026-11-11",
1,
1,
1,
true
],
[
"Support link: https://discord.gg/jfjxY6Q57",
"",
"e458e3d3",
"2026-11-11",
1,
1,
1,
true
],
[
"Revert to the repository state of 8 November 2026 (53b3300)",
"Restores the tree to 53b330076bc4ce5eb1a5c2928c39d9db8ea18426. History is kept, nothing is rewritten.",
"4e61338b",
"2026-11-11",
5,
2,
35,
true
],
[
"Ссылка поддержки: https://discord.gg/wYgprUUMhm1.0.3",
"",
"a44015bd",
"2026-11-10",
3,
7,
2,
true
],
[
"Версия 1.0.2: новая ссылка поддержки",
"",
"36465c96",
"2026-11-10",
2,
6,
1,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"8c00930d",
"2026-11-10",
1,
1,
1,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-11-02",
"notes": "## Главное\n\n- Плагин работает на pnLibrary 0.0.1-dev.6: сам установит её при первом запуске, обновления, диагностика, метрики и удалённая политика идут через библиотеку.\n- Единый логгер: предупреждения и ошибки попадают в журнал и в отчёт диагностики.\n- При запуске и остановке в консоль выводится стартовая рамка pnLibrary.",
"prev": "v1.0.0",
"items": [
[
"Версия 1.0.1",
"",
"6cae94a5",
"2026-11-02",
3,
48,
1,
true
],
[
"CI: сборка на каждый push и PR",
"",
"1c9a3332",
"2026-11-01",
1,
24,
0,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"fd400e4a",
"2026-11-01",
9,
174,
30,
true
],
[
"Исправить имя плагина в сообщении об остановке; минимальная pnLibrary dev.6",
"",
"4bb9588b",
"2026-11-01",
1,
2,
2,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"537533d2",
"2026-11-01",
8,
122,
12,
true
],
[
"Команда диагностики: /pn debug вместо удалённого /pndebug",
"",
"0545475e",
"2026-11-01",
1,
2,
2,
true
],
[
"Консоль: блок запуска и остановки pnLibrary",
"",
"69d133f8",
"2026-11-01",
2,
17,
4,
true
],
[
"Метрики: подключить fast-stats",
"",
"c6613be2",
"2026-11-01",
1,
2,
1,
true
],
[
"Migrate to pnLibrary 0.0.1-dev.6: bootstrap, runtime registration, local database and text helpers",
"",
"8b433b0c",
"2026-11-01",
31,
1295,
92,
true
],
[
"Update GitHub links for pnFolder",
"",
"92ac2610",
"2026-09-01",
2,
2,
2,
true
],
[
"Add MIT license",
"",
"2467eb64",
"2026-07-14",
2,
25,
0,
true
],
[
"Rewrite README for server staff",
"",
"79af9b85",
"2026-07-14",
1,
76,
93,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-07-14",
"notes": "Paper 1.21+. Нужен pnLibrary 0.0.1-dev.6 или новее (плагин сам скачает и установит её при первом запуске).\n\n## Главное\n\n- Переход на общую библиотеку pnLibrary: обновления, метрики, диагностика и удалённая политика теперь работают через неё.\n- Поведение команд, наказаний и DupeIP не изменилось.",
"prev": "",
"items": [
[
"Publish pnBans with DupeIP documentation",
"",
"3c0def21",
"2026-07-14",
44,
4614,
0,
true
]
]
}
],
"readme": "# pnBans\n\npnBans — плагин для модерации сервера Paper. Он позволяет выдавать баны, муты и предупреждения, смотреть историю нарушений и быстро разбираться с аккаунтами, которые могут принадлежать одному игроку.\n\n## Что есть в плагине\n\n### Наказания\n\nМодератор может выдать бан, мут, предупреждение или бан по IP. У каждого наказания есть срок и причина.\n\n```text\n/ban Nick 30d Использование читов\n/mute Nick 2h Флуд\n/warn Nick 1d Оскорбления\n/ipban Nick 7d Обход наказания\n```\n\nМожно настроить готовые правила с кодами. Тогда не нужно каждый раз писать срок и причину вручную:\n\n```text\n/ban Nick 1.1\n/mute Nick 2.1\n```\n\nСкрытое наказание добавляется с `-s`. Обычные игроки не увидят сообщение в чате, но персонал и консоль получат уведомление.\n\n```text\n/ban Nick 30d Использование читов -s\n```\n\n### История игрока\n\nКоманда `/history Nick` открывает историю наказаний игрока. Там можно посмотреть, за что и когда он был наказан, кто выдал наказание и активно ли оно сейчас.\n\nТакже есть история действий персонала:\n\n```text\n/history staff\n/history staff NickModeratora\n```\n\n## DupeIP — проверка связанных аккаунтов\n\nDupeIP помогает модератору понять, есть ли у игрока другие аккаунты. При входе игрока система сравнивает его данные с уже известными аккаунтами и при подозрительной связи отправляет сообщение персоналу.\n\nПроверить игрока вручную:\n\n```text\n/dupeip Nick\n```\n\nПроверка ищет не просто одинаковый IP. Она показывает, почему аккаунты связаны:\n\n- один и тот же IP или несколько общих IP;\n- похожие ники;\n- недавнее появление нового аккаунта после бана;\n- быструю смену аккаунтов на одном IP;\n- активные баны и муты на связанном аккаунте.\n\nДля каждой связи выводятся причина, уровень риска, известные IP, страна, время последнего входа и история наказаний. Из GUI можно сразу открыть историю нужного аккаунта.\n\nDupeIP не банит автоматически. Он даёт модератору информацию, а решение всегда остаётся за человеком. Координаты игроков в проверке и уведомлениях не показываются.\n\n### Уведомления для персонала\n\nКогда появляется подозрительная связь, модераторы с правом `pnbans.dupeip.alert` получают уведомление с причиной и кнопкой для открытия `/dupeip`. Чтобы не было спама, одинаковые уведомления имеют настраиваемую задержку.\n\nВ конфиге можно выбрать, на что реагировать: совпадение IP, похожий ник или определённый уровень риска. Также можно добавить IP и игроков в исключения — они останутся в истории, но не будут создавать тревоги.\n\n## Команды\n\n| Команда | Что делает |\n| --- | --- |\n| `/ban <ник> <срок> <причина>` | Выдать бан. |\n| `/unban <ник>` | Снять бан. |\n| `/ipban <ник\\|ip> <срок> <причина>` | Заблокировать IP. |\n| `/unipban <ник\\|ip>` | Снять IP-бан. |\n| `/mute <ник> <срок> <причина>` | Выдать мут. |\n| `/unmute <ник>` | Снять мут. |\n| `/warn <ник> <срок> <причина>` | Выдать предупреждение. |\n| `/unwarn <ник>` | Снять предупреждение. |\n| `/history <ник>` | Открыть историю игрока. |\n| `/history staff [модератор]` | Посмотреть действия персонала. |\n| `/dupeip <ник>` | Проверить связанные аккаунты. |\n| `/pnbans reload` | Перезагрузить настройки и сообщения. |\n\nСроки пишутся так: `30m`, `1h`, `1h30m`, `7d`, `2w`, `1mo`.\n\n## Права\n\n| Право | Для чего нужно |\n| --- | --- |\n| `pnbans.ban`, `pnbans.unban` | Баны. |\n| `pnbans.ban.ip`, `pnbans.unban.ip` | IP-баны. |\n| `pnbans.mute`, `pnbans.unmute` | Муты. |\n| `pnbans.warn`, `pnbans.unwarn` | Предупреждения. |\n| `pnbans.history` | Просмотр истории. |\n| `pnbans.dupeip` | Ручная проверка DupeIP. |\n| `pnbans.dupeip.alert` | Получение уведомлений DupeIP. |\n| `pnbans.dupeip.bypass` | Не проверять игрока через DupeIP. |\n| `pnbans.admin` | Перезагрузка плагина. |\n\n## Установка\n\n1. Поместите JAR-файл в папку `plugins` сервера.\n2. Запустите сервер.\n3. Настройте `plugins/pnBans/config.yml`: причины, сроки, права, уведомления и правила DupeIP.\n4. При необходимости измените тексты в `messages.yml`.\n\nПосле изменения настроек используйте `/pnbans reload`.\n\n## Лицензия\n\nПроект распространяется по [MIT License](LICENSE)."
},
{
"id": "pnCaptcha",
"kind": "Защита",
"platform": "Velocity",
"text": "Объёмная 3D-капча до входа на сервер.",
"docs": false,
"rel": [
{
"v": "1.3.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.3.2",
"items": [
[
"release: 1.3.3",
"",
"3a78b447",
"2026-12-01",
0,
0,
0,
true
],
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"34b9fa71",
"2026-12-01",
4,
13,
2,
true
]
]
},
{
"v": "1.3.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.",
"prev": "v1.3.1",
"items": [
[
"release: 1.3.2",
"",
"0dcea009",
"2026-11-28",
0,
0,
0,
true
],
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"03960fc8",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.3.2: pnLibrary 0.1.0-dev.7 (API 3)",
"",
"c3c3a662",
"2026-11-26",
4,
12,
1,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: новые пакеты remote.result, убраны channel, automaticDownload и support",
"",
"50197460",
"2026-11-26",
2,
2,
6,
true
]
]
},
{
"v": "1.3.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.3.0",
"items": [
[
"release: v1.3.1",
"",
"ad909852",
"2026-11-21",
0,
0,
0,
true
],
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"194fa3eb",
"2026-11-21",
5,
13,
2,
true
]
]
},
{
"v": "1.3.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.2.4",
"items": [
[
"release: v1.3.0",
"",
"c06cb943",
"2026-11-21",
1,
4,
0,
true
],
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"a4cfa23a",
"2026-11-21",
7,
47,
5,
true
]
]
},
{
"v": "1.2.4",
"date": "2026-11-01",
"notes": "Velocity. Нужен pnLibrary 0.0.1-dev.6 или новее: если её нет, pnCaptcha скачает её сама (потребуется перезапуск прокси).\n\n## Изменено\n\n- pnCaptcha переведён на отдельный плагин pnLibrary: обновления, метрики (bStats 35047), диагностика и удалённая политика теперь идут через него.\n- Собственная проверка обновлений и прямое подключение bStats убраны. Обновления: `/pn update`.\n- Капча, маршрутизация и настройки работают как раньше.",
"prev": "v1.2.3",
"items": [
[
"release: v1.2.4",
"",
"1deb2ebd",
"2026-11-01",
1,
15,
0,
true
],
[
"Добавить Gradle wrapper",
"",
"9d738e34",
"2026-11-01",
4,
348,
0,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"cc0432c1",
"2026-11-01",
6,
81,
53,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"2b3a4797",
"2026-11-01",
6,
116,
46,
true
],
[
"Метрики: подключить fast-stats",
"",
"a08719d9",
"2026-11-01",
1,
2,
1,
true
],
[
"Метрики: bStats 35047",
"",
"4aa68f0e",
"2026-11-01",
3,
4,
4,
true
],
[
"Перевод на pnLibrary 0.0.1-dev.6: bootstrap, политика, метрики, диагностика, обновления",
"",
"42390de6",
"2026-11-01",
10,
165,
321,
true
]
]
},
{
"v": "1.2.3",
"date": "2026-10-02",
"notes": "",
"prev": "v1.2.2",
"items": [
[
"release: pnCaptcha 1.2.3",
"",
"3e005374",
"2026-10-02",
4,
17,
3,
true
],
[
"fix: cancel delayed session work on cleanup",
"",
"10109c18",
"2026-10-02",
2,
18,
2,
true
],
[
"fix: purge verification cache and align plugin version",
"",
"da32ed28",
"2026-10-02",
1,
8,
1,
true
]
]
},
{
"v": "1.2.2",
"date": "2026-10-02",
"notes": "",
"prev": "v1.2.1",
"items": [
[
"release: pnCaptcha 1.2.2",
"",
"30e9f648",
"2026-10-02",
8,
90,
49,
true
]
]
},
{
"v": "1.2.1",
"date": "2026-09-01",
"notes": "",
"prev": "v1.2.0",
"items": [
[
"release: pnCaptcha 1.2.1",
"",
"4df2f8fe",
"2026-09-01",
8,
236,
54,
true
],
[
"release pnCaptcha 1.2.0 title fix",
"",
"43f5ee6d",
"2026-08-30",
1,
13,
7,
true
]
]
},
{
"v": "1.2.0",
"date": "2026-08-30",
"notes": "",
"prev": "v1.1.1",
"items": [
[
"release pnCaptcha 1.2.0",
"Merge mosaic visuals, full configuration documentation, examples and canonical 1.2.0 release metadata.",
"2db1760e",
"2026-08-30",
0,
0,
0,
true
],
[
"ci: make 1.2.0 release trigger merge-safe",
"",
"3dbcf78c",
"2026-08-30",
1,
1,
1,
true
],
[
"release: configure pnCaptcha 1.2.0 publishing",
"",
"7f8b1aaa",
"2026-08-30",
1,
14,
26,
true
],
[
"ci: verify canonical 1.2.0 release jar",
"",
"3f055792",
"2026-08-30",
1,
1,
1,
true
],
[
"release: set pnCaptcha version to 1.2.0",
"",
"548f7fa3",
"2026-08-30",
1,
1,
1,
true
],
[
"release: prepare pnCaptcha 1.2.0 build metadata",
"",
"bb98bc34",
"2026-08-30",
1,
2,
2,
true
],
[
"test: align config documentation assertion",
"",
"1e85f6d5",
"2026-08-30",
1,
2,
2,
true
],
[
"test: cover mosaic font fill and config",
"",
"8279b927",
"2026-08-30",
1,
59,
6,
true
],
[
"config: document mosaic captcha style",
"",
"a302f1b2",
"2026-08-30",
1,
224,
488,
true
],
[
"feat: render porous clustered mosaic captcha",
"",
"d128b9ba",
"2026-08-30",
1,
182,
55,
true
],
[
"feat: add ornate mosaic font preset",
"",
"c4fbec66",
"2026-08-30",
1,
107,
0,
true
],
[
"feat: parse mosaic visual settings",
"",
"d0856689",
"2026-08-30",
1,
16,
1,
true
],
[
"feat: add mosaic visual configuration",
"",
"68169c75",
"2026-08-30",
1,
76,
31,
true
]
]
},
{
"v": "1.1.1",
"date": "2026-08-28",
"notes": "",
"prev": "v1.1.0",
"items": [
[
"release pnCaptcha 1.1.1",
"",
"3bb1ed62",
"2026-08-28",
1,
12,
27,
true
],
[
"ci: verify pnCaptcha 1.1.1 artifact",
"",
"bc88ed3b",
"2026-08-28",
1,
1,
1,
true
],
[
"build: bump pnCaptcha to 1.1.1",
"",
"366374e0",
"2026-08-28",
1,
1,
1,
true
],
[
"fix: use correct Velocity bStats project",
"",
"8bee55ff",
"2026-08-28",
1,
2,
2,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-08-28",
"notes": "",
"prev": "v1.0.0",
"items": [
[
"release pnCaptcha 1.1.0",
"",
"7bc2aeff",
"2026-08-28",
0,
0,
0,
true
],
[
"ci: fix 1.1.0 release trigger",
"",
"ccfaa823",
"2026-08-28",
1,
1,
1,
true
],
[
"release: pnCaptcha 1.1.0",
"",
"4b7fcc4e",
"2026-08-28",
0,
0,
0,
true
],
[
"feat: add interactive bossbar actions and documented config",
"",
"d83d6430",
"2026-08-28",
13,
1160,
257,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-08-28",
"notes": "",
"prev": "",
"items": [
[
"release: pnCaptcha 1.0.0 retry",
"",
"c4293d45",
"2026-08-28",
1,
1,
1,
true
],
[
"release: pnCaptcha 1.0.0",
"",
"d44d71b8",
"2026-08-28",
1,
114,
5,
true
],
[
"ci: verify pnCaptcha 1.0 runtime",
"",
"e4f44fe6",
"2026-08-28",
1,
8,
1,
true
],
[
"chore: set pnCaptcha 1.0.0",
"",
"3a962608",
"2026-08-28",
1,
1,
2,
true
],
[
"config: expand routing actions and visual controls",
"",
"0c3d4cab",
"2026-08-28",
1,
221,
71,
true
],
[
"feat: initialize routing actions and extended metrics",
"",
"cf73248b",
"2026-08-28",
1,
44,
7,
true
],
[
"feat: wire routing actions and input controls",
"",
"79e19a30",
"2026-08-28",
1,
118,
28,
true
],
[
"refactor: decouple action components from chat toggle",
"",
"6a4776b0",
"2026-08-28",
1,
1,
1,
true
],
[
"feat: parse routing actions and advanced settings",
"",
"625201a2",
"2026-08-28",
1,
127,
12,
true
],
[
"feat: expand 1.0 configuration model",
"",
"ba322e9a",
"2026-08-28",
1,
112,
9,
true
],
[
"feat: add configurable action pipelines",
"",
"bdf54e27",
"2026-08-28",
1,
194,
0,
true
],
[
"feat: add smart multi-server routing",
"",
"888dfa76",
"2026-08-28",
1,
98,
0,
true
]
]
}
],
"readme": "# pnCaptcha\n\n`pnCaptcha` — настраиваемый 3D CAPTCHA-шлюз для Velocity. Непроверенный игрок попадает в персональный LimboAPI `VirtualWorld`, видит объёмный voxel-код и только после успешной проверки маршрутизируется на доступный backend.\n\n## Требования\n\n- Java 21+\n- Velocity 3.5.x\n- LimboAPI 1.1.26+\n\nPacketEvents не требуется.\n\n## Основное\n\n- Реальная 3D voxel CAPTCHA внутри LimboAPI `VirtualWorld` без Paper/backend для проверки.\n- Персональный VirtualWorld создаётся и полностью заполняется блоками до появления игрока.\n- Полная настройка расстояния, позиции, yaw/pitch/roll, размеров voxel, глубины, front/back-слоёв и расстояния между символами.\n- Встроенные шрифты `classic-5x7` и `ornate-9x12`, плюс пользовательский bitmap-шрифт из `0/1` прямо в `config.yml`.\n- `porous` fill с настраиваемой плотностью, сохранением связности, защитой концов штрихов и контролем внешнего контура.\n- `clustered` palette mode для цветовых пятен из нескольких Minecraft-материалов внутри одного символа.\n- Отдельная outline-палитра для более читаемого внешнего силуэта porous-символов.\n- Weighted-палитры front/side/back, accent-блоки, прозрачные glass-помехи и отдельные параметры рандомизации.\n- Recovery при падении, слишком большой высоте и выходе за горизонтальный радиус.\n- Многострочные MiniMessage-сообщения, HEX, gradients, hover и click.\n- Actions: `message`, `actionbar`, `title`, `sound`, `command`, `disconnect`, `connect`, `teleport`, `gamemode`, `bossbar`.\n- BossBar Actions поддерживают create/update, countdown/countup-анимацию, set/add progress, pause/resume, hide/remove и динамические placeholders времени/процента.\n- Несколько backend-серверов с `priority`, `least-players`, `random`, `weighted-random`, `round-robin` и `first-available`.\n- Общий лимит сети, резервные слоты и отдельные лимиты/резервные слоты каждого backend.\n- IP rate-limit, TTL cache проверенных UUID/IP, bypass permission и лимит одновременно активных CAPTCHA-миров.\n- Асинхронная проверка GitHub Releases при запуске.\n- Метрики bStats (id `35047`) идут через pnLibrary; глобальное отключение в `plugins/bStats/config.txt` и `metrics.enabled` в config.yml имеют приоритет.\n\n## Новый mosaic-визуал\n\nНовая визуальная система ориентирована на крупную CAPTCHA, расположенную дальше от камеры. Буквы остаются одним статическим объектом внутри Limbo, но перед входом игрока каждая сцена может получить собственную геометрию, пустоты и распределение материалов.\n\nОсновные параметры:\n\n```yaml\nscene:\n  distance-blocks: 42.0\n  rotation:\n    yaw-degrees: 8.0\n\nfont:\n  preset: \"ornate-9x12\"\n\ngeometry:\n  depth-blocks: 4\n  fill:\n    mode: \"porous\"\n    density: 0.78\n    preserve-connectivity: true\n    protect-endpoints: true\n    outline-preserve-percent: 78.0\n\npalette:\n  mode: \"clustered\"\n  cluster-size-min: 2\n  cluster-size-max: 5\n  outline:\n    enabled: true\n    chance-percent: 86.0\n```\n\n`porous` не просто случайно удаляет любые блоки: при включённом `preserve-connectivity` алгоритм старается не разваливать символ на независимые части, а `protect-endpoints` бережёт окончания штрихов.\n\n`clustered` распределяет материалы небольшими группами, поэтому внутри одного символа появляются участки stained glass, terracotta, copper и тёмных блоков вместо полностью независимого цветного шума.\n\n## Конфигурация\n\nВся runtime-настройка находится в одном файле:\n\n```text\nplugins/pncaptcha/config.yml\n```\n\nСхема конфигурации сейчас `config-version: 3`.\n\nСтандартный `config.yml` намеренно большой: он является встроенной документацией. Для каждого параметра указано назначение, допустимые значения, специальные значения вроде `0` и практические примеры. Все Action types и BossBar operations также расписаны прямо в конфиге.\n\nПосле изменения конфигурации требуется полный restart Velocity.\n\n## Готовые примеры\n\nВ каталоге [`examples/`](examples/) находятся копируемые наборы настроек:\n\n- `visual-mosaic-reference.yml` — основной mosaic/reference стиль;\n- `visual-classic-dense.yml` — прежний плотный `classic-5x7`;\n- `visual-frost-glass.yml` — холодный стеклянный стиль;\n- `visual-copper-industrial.yml` — медный industrial;\n- `visual-neon-void.yml` — тёмный neon/void;\n- `visual-hard-readable.yml` — более сложный, но сохраняющий читаемость вариант;\n- `visual-minimal-clean.yml` — чистый вариант для диагностики;\n- `font-custom-example.yml` — пример собственного bitmap-шрифта;\n- `actions-bossbar-showcase.yml` — большая BossBar-демонстрация;\n- `actions-admin-feedback.yml` — примеры разных Action types;\n- `routing-multi-lobby.yml` — пример нескольких lobby и резервного backend.\n\nПримеры сделаны как фрагменты секций: копируй нужные блоки в основной `config.yml`, а не заменяй документационный конфиг вслепую.\n\n## Быстрый возврат к прежнему визуалу\n\nНовая система не требует удаления старого стиля. Для возврата к более плотной CAPTCHA достаточно примерно таких значений:\n\n```yaml\nscene:\n  distance-blocks: 30.0\n  rotation:\n    yaw-degrees: 28.0\n\nfont:\n  preset: \"classic-5x7\"\n\ngeometry:\n  pixel-width: 2\n  pixel-height: 2\n  depth-blocks: 3\n  fill:\n    mode: \"solid\"\n    density: 1.0\n\npalette:\n  mode: \"per-block\"\n  outline:\n    enabled: false\n```\n\n## BossBar Actions\n\nПример таймера, автоматически использующего `general.timeout-seconds`:\n\n```yaml\nactions:\n  enabled: true\n  triggers:\n    challenge-start:\n      - type: \"bossbar\"\n        bossbar-id: \"captcha-timer\"\n        bossbar-operation: \"animate\"\n        text: \"<aqua>Проверка</aqua> <gray>• {bossbar_seconds}s</gray>\"\n        bossbar-color: \"blue\"\n        bossbar-overlay: \"progress\"\n        bossbar-start-progress: 1.0\n        bossbar-end-progress: 0.0\n        bossbar-duration-ms: 0\n        bossbar-update-interval-ms: 100\n```\n\nУменьшение той же полоски после неверного ответа:\n\n```yaml\nwrong-answer:\n  - type: \"bossbar\"\n    bossbar-id: \"captcha-timer\"\n    bossbar-operation: \"add-progress\"\n    bossbar-progress-delta: -0.12\n    bossbar-color: \"red\"\n```\n\nОперации: `show`, `update`, `animate`, `set-progress`, `add-progress`, `pause`, `resume`, `hide`, `remove`.\n\n## Routing\n\n```yaml\nrouting:\n  strategy: \"least-players\"\n  network-max-players: 0\n  network-reserve-slots: 0\n\n  servers:\n    - name: \"lobby\"\n      enabled: true\n      priority: 10\n      weight: 5\n      max-players: 0\n      reserve-slots: 0\n```\n\nДобавляй любое количество Velocity `RegisteredServer`. Сервер, достигший своего `max-players - reserve-slots`, автоматически исключается из выбора.\n\n## Actions\n\nTriggers:\n\n```text\nchallenge-start\nwrong-answer\npassed\nexhausted\ntimeout\nrecovery\nrate-limited\nbusy\nnetwork-full\nunavailable\nroute-unavailable\n```\n\nОсновные placeholders: `{player}`, `{uuid}`, `{ip}`, `{online}`, `{attempt}`, `{max}`, `{remaining}`, `{timeout}`, `{reason}`, `{server}`, `{captcha}`.\n\nBossBar-анимация дополнительно даёт `{bossbar_progress}`, `{bossbar_percent}`, `{bossbar_seconds}`, `{bossbar_millis}`.\n\n## Build\n\n```bash\ngradle clean build\n```\n\nГотовый официальный shaded JAR:\n\n```text\nbuild/libs/pnCaptcha-1.2.3-velocity-java21.jar\n```"
},
{
"id": "pnCases",
"kind": "Кейсы",
"platform": "Paper",
"text": "Кейсы с анимацией открытия и виртуальными ключами.",
"docs": false,
"rel": [
{
"v": "1.6.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.6.2",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"147b1a36",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.6.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.8 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.",
"prev": "v1.6.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"39f3fca4",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.6.2: pnLibrary 0.1.0-dev.8 (API 3)",
"",
"cd92ef6f",
"2026-11-26",
3,
8,
1,
true
],
[
"Плейсхолдер ключей: адрес keys_<кейс> через bare, pnLibrary 0.1.0-dev.8",
"",
"39455c5e",
"2026-11-26",
3,
6,
5,
true
],
[
"Адаптация плейсхолдеров и версии под API поколения 3",
"",
"d674a2d1",
"2026-11-26",
2,
30,
16,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: новые пакеты remote.result, убраны channel, automaticDownload и support",
"",
"71213910",
"2026-11-26",
2,
3,
7,
true
]
]
},
{
"v": "1.6.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.6.0",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"7702eb93",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.6.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.5.6-remaster",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"c4fb8bdc",
"2026-11-21",
6,
49,
7,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"2667172f",
"2026-11-11",
4,
5,
5,
true
],
[
"Support link: https://discord.gg/jfjxY6Q57",
"",
"abd21c36",
"2026-11-11",
4,
5,
5,
true
],
[
"Revert to the repository state of 8 November 2026 (f73c79c)",
"Restores the tree to f73c79cd8480f1020ff719928d3687b171e1ce94. History is kept, nothing is rewritten.",
"0084c4cd",
"2026-11-11",
8,
6,
39,
true
]
]
},
{
"v": "1.5.6-remaster",
"date": "2026-11-10",
"notes": "## Главное\n\n- Исправлена ссылка на поддержку в Discord.",
"prev": "v1.5.4-remaster",
"items": [
[
"Ссылка поддержки: https://discord.gg/wYgprUUMhm1.5.6-remaster",
"",
"0b7714ca",
"2026-11-10",
6,
11,
6,
true
],
[
"Версия 1.5.5-remaster: новая ссылка поддержки",
"",
"2e5cbd9e",
"2026-11-10",
2,
6,
1,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"62dd0b47",
"2026-11-10",
4,
5,
5,
true
],
[
"Update manifest to 1.5.4-remaster",
"",
"f73c79cd",
"2026-11-02",
1,
2,
2,
true
],
[
"Update catalog hash and date for the 1.5.4-remaster release",
"",
"6a12aa42",
"2026-11-02",
1,
2,
2,
true
]
]
},
{
"v": "1.5.4-remaster",
"date": "2026-11-02",
"notes": "Paper 1.16.5–26.x. После замены JAR нужен полный перезапуск сервера.\n\n## Главное\n\n**1. Сцены при подходе к кейсу.** Когда игрок подходит к кейсу, вокруг него меняется местность, только для этого игрока, в мире ничего не ломается.\n- Осенняя: пугало, клёны, тыквы, грибы, сено, корзина с урожаем вместо блока кейса, музыка и частицы.\n- Зимняя (новогодняя): снег, ёлки, снеговики, Дед Мороз, северное сияние в небе, подарок вместо блока кейса.\n- Сцену можно повернуть (0, 90, 180, 270 градусов) и настроить в Machine.\n\n**2. Новые анимации открытия кейса.**\n- «Осенний клён»: вырастает клён, светлячок перелетает от плода к плоду и садится на выигрышный.\n- «Новогодняя ёлка»: на месте кейса растёт ёлка, огонёк бежит по лампочкам-наградам и замирает на выигрышной.\n- «Сани Деда Мороза»: под звон бубенцов по небу пролетают сани с оленями. Над кейсом с них падает подарок, плюхается в снег и дрожит, ленты загораются цветом редкости, крышка слетает, и появляется приз.\n- «Ледяная глыба»: иней бежит по земле, кейс вмерзает в лёд, вокруг вырастают сосульки. Удар за ударом по льду расходятся трещины, глыба светится цветом редкости, затем разлетается на осколки и выпускает приз.\n- Все четыре лежат в группе «Сезонные» и доступны сразу, без привязки к дате.\n- Новые анимации поворачиваются к открывающему игроку, поэтому награда всегда показывается перед ним, а не сбоку.\n\n**3. Gift: передача ключей.** `/pncases gift <игрок>`: подарить другому игроку 1, 5 или все свои ключи. Право `pncases.gift`.\n\n**4. Открытие сразу несколько раз.** Shift + ПКМ: 1, 3, 5 или 10 кейсов за раз, одна анимация на всю серию и общее окно с наградами.\n\n**5. Machine переделан.** Редактор кейсов прямо в игре, без YAML: создание кейса, добавление наград кликом по предмету, шансы, проверка «что мешает кейсу работать», симулятор шансов на 100 000 открытий, откат правки, привязка блока.\n\n**6. Кейс-контейнер.** Несколько кейсов в одном блоке: игрок открывает блок, выбирает нужный кейс из меню (например, Железный или Золотой) и открывает его. Настраивается в `bundle.cases` или в Machine.\n\n**7. Готовые примеры кейсов.** В `plugins/pnCases/examples/` лежат образцы всех типов наград (предметы, деньги, поинты, LuckPerms, консольные команды) и список всех плейсхолдеров. Сервером они не загружаются, их копируют в `cases`.\n\n**8. Крафт ключей в обычном верстаке.** Ключ кейса теперь можно не только выдать или купить, а сделать самим: игрок раскладывает предметы в обычном верстаке Minecraft, и если раскладка совпала с рецептом, ключ сразу попадает на его счёт. Рецепты вы собираете сами, прямо в игре. Для рецепта подойдут и обычные предметы Minecraft, и особые предметы из других плагинов. На один кейс можно сделать несколько разных рецептов.\n\n## Как сделать рецепт ключа\n\nРецепты есть у каждого кейса отдельно. По умолчанию их нет, пока вы их не добавите.\n\n**Где настроить.** Два способа, оба открывают одно и то же:\n- `/pncases machine` → нужный кейс → «Дополнительно» → «Крафт ключа»;\n- `/pncases workbench` (список кейсов) или `/pncases workbench <кейс>` (сразу нужный кейс). Команда только для администраторов.\n\n**Как добавить рецепт.**\n1. В списке рецептов нажмите «Добавить рецепт». На кейс можно сделать до 14 рецептов, то есть до 14 разных способов получить один и тот же ключ.\n2. Откроется сетка 3×3, как в верстаке. Возьмите нужный предмет в руку (он окажется на курсоре) и нажмите на слот сетки. Предмет в руке при этом не пропадёт.\n3. Так заполните нужные слоты. Правый клик по слоту очищает его.\n4. «Ключей за крафт» задаёт, сколько ключей получит игрок за один крафт.\n5. Кнопкой «Рецепт включён» рецепт включается и выключается. В списке то же делает правый клик по рецепту. Выключенный рецепт не работает.\n\n**Какие предметы можно положить в рецепт.**\n- **Любой обычный предмет Minecraft:** алмазы, золото, звезда Незера, книги и так далее. Название и описание у такого предмета не важны.\n- **Особые предметы из других плагинов.** Если плагин помечает свои предметы тегом вида `namespace:key` (например, `myplugin:key_shard`), положите такой предмет в слот как образец. Плагин сам прочитает его теги и в игре будет принимать только предметы с этими тегами. Название и описание при этом снова не важны. В подсказке слота видно, какие теги запомнены.\n- **Сколько нужно предметов.** Берётся столько, сколько лежит в стопке в вашей руке в момент нажатия. Положите в руку 3 алмаза, и в этом слоте рецепта будет нужно 3 алмаза.\n\n**Что важно знать.**\n- Обычный слот не принимает предмет с особыми тегами: особый предмет за обычный не сойдёт. А для особого слота нужны все запомненные теги.\n- Рецепт работает строго по слотам, как кастомный рецепт верстака: каждый предмет лежит на своём месте, и в остальных слотах сетки должно быть пусто.\n- Работает в обычном верстаке 3×3. В малой сетке 2×2 в инвентаре ключи не создаются.\n- Если те же предметы подходят и под обычный рецепт Minecraft, сработает ключ.\n\n**Как это выглядит у игрока.** Игрок раскладывает предметы в верстаке. Когда рецепт собран, в окне результата появляется ключ с названием кейса. Клик по нему списывает предметы и зачисляет виртуальный ключ на счёт, в чат приходит сообщение. Shift + клик создаёт ключи, пока хватает предметов. Сам предмет-ключ игроку в руки не попадает.\n\n**В файле кейса** (`plugins/pnCases/cases/<кейс>.yml`) рецепты лежат в разделе `workbench`. Слоты считаются от 0 до 8 слева направо и сверху вниз:\n\n```yaml\nworkbench:\n  recipes:\n    1:\n      enabled: true\n      result-amount: 1\n      slots:\n        0: { material: DIAMOND, amount: 2 }\n        4: { material: NETHER_STAR, amount: 1, tags: ['myplugin:key_shard'] }\n    2:\n      enabled: true\n      result-amount: 3\n      slots:\n        3: { material: GOLD_INGOT, amount: 8 }\n```\n\n## Как настроить сцену при подходе к кейсу\n\nСцена по умолчанию выключена. Всё меняется под себя, и в игре, и в файле кейса.\n\n**В игре (Machine):** `/pncases machine` → нужный кейс → «Дополнительно» → «Ближняя анимация». Включаешь сцену и выбираешь, какую: осеннюю или зимнюю. Изменения применяются сразу, без перезагрузки.\n\nЧто можно менять:\n- **Общее:** радиус, на каком расстоянии сцена появляется, насколько декор разбросан вокруг, плавность появления и исчезновения, поворот сцены (0, 90, 180, 270 градусов).\n- **Звук:** музыка и звуки, громкость, пауза между повторами музыки.\n- **Частицы:** падающие листья или снег, вихрь, искры, северное сияние (в зимней сцене), их количество.\n- **Декор:** сколько деревьев, куч, тыкв, грибов, снеговиков, гирлянд и подарков.\n- **Пугало / Дед Мороз:** вкл/выкл, цвет одежды, фразы, которые он говорит.\n- **Мир:** вид кейса вблизи (корзина или подарок, снежный шар, кристалл, обычный блок или без изменений), цвет, земля вокруг (какие блоки и как часто), оставлять ли вид кейса во время открытия.\n\n**В файле кейса** (`plugins/pnCases/cases/<кейс>.yml`) то же самое лежит в разделе `proximity-animation`. Готовый образец с комментариями: `plugins/pnCases/examples/07-proximity.yml`.\n\n```yaml\nproximity-animation:\n  enabled: true\n  scene: AUTUMN        # AUTUMN или WINTER\n  radius: 8            # с какого расстояния появляется сцена\n  rotation: 90         # поворот сцены: 0, 90, 180 или 270\n  music:\n    enabled: true\n    volume: 0.3\n```\n\n**Что важно знать:**\n- Игрок видит сцену, только когда стоит рядом. Блоки меняются только на его экране, в мире ничего не ломается.\n- Сцену видит каждый игрок отдельно, остальные ничего не замечают.\n- Когда игрок уходит, всё плавно исчезает.\n- Если выключить в сцене музыку, звуки или частицы, остальное продолжит работать.\n\n## Ещё добавлено\n\n- Избранные анимации для каждого кейса: при открытии выбирается случайная из набора.\n- Гарант редкости: если долго не выпадает, награда выпадет гарантированно.\n- Несколько команд в одной награде (`commands`); срок LuckPerms-награды и сообщение настраиваются в Machine.\n- Плейсхолдеры PlaceholderAPI: `%pncases_keys_<кейс>%`, `%pncases_cases%`, `%pncases_opening%`, `%pncases_version%`.\n- Команда `/pncases copycase <откуда> <куда>`.\n- Резервная копия настроек в `plugins/pnCases/backups/` при каждом обновлении (5 последних).\n- Историю открытий можно отключить (`features.history` в `config.yml`).\n- События для других плагинов: `CaseOpenEvent`, `CaseRewardGrantEvent`, `CaseKeyGiveEvent`.\n\n## Изменено\n\n- Файл плагина стал меньше (около 3,6 МБ вместо 10 МБ): драйверы MySQL и MongoDB сервер скачивает сам при первом запуске, нужен интернет. SQLite и Redis работают как раньше.\n- Подарок ключей и серия открытий на MongoDB работают только с репликой (replica set): одиночный сервер MongoDB их не поддерживает, чтобы ключи не терялись. На SQLite, MySQL и Redis ограничений нет.\n- Мобовые анимации проверяют место кейса (сложность мира, запрет спавна). Если нельзя, играет «Круг фортуны», а в меню причина.\n- «Призма»: над крутящимися наградами больше нет подписей, название показывается только у выигранной награды.\n- Быстрая серия показывает одно сообщение с итогом, а не по сообщению на каждую награду.\n- Постоянная группа LuckPerms заменяет временную такую же.\n- pnLibrary теперь `0.0.1-dev.5`. Если её нет, pnCases скачает сама (около 7 МБ). Старую pnLibrary 2.x нужно удалить.\n\n## Исправлено\n\n- Цифры после цвета пропадали: версия сервера `26.3` показывалась как `.3`, а числа в меню (страницы, суммы, сроки) могли исчезать.\n- Правка суммы награды стирала её сообщение (Vault, PlayerPoints).\n- Сообщение награды-предмета и `{amount}` работали неправильно.\n- Подписи голограмм FancyHolograms обновлялись с задержкой.\n- Ошибка анимаций на Paper 1.20 / 1.20.1.\n- Частицы и AnvilGUI на Paper 1.21.11.\n- Ошибка при нехватке ключей на SQLite.\n\n## Благодарности\n\nСпасибо за ваши сообщения и идеи: **lolsawq**, **lipsy**, **Секретно**, **𝐅𝐎𝐁𝐙𝐄𝐒**, **𝖋𝖗𝖆𝖟𝖇𝖎𝖐**.\n\nЧасть имён тех, кто писал нам, к сожалению, потерялась, поэтому здесь они не указаны. Большое спасибо и вам, и всем остальным за фидбэк: мы видим каждое сообщение, и с вами плагин становится лучше!\n\n## Поддержка\n\nЕсли возникнут проблемы, ошибки или идеи, пишите в наш [Discord](https://discord.gg/SZxPP9surw). Вам всегда помогут, и не только по pnCases, а по любым вопросам, связанным с плагинами и серверами.",
"prev": "v1.5.3",
"items": [
[
"Merge origin/master: pnLibrary dev.6, CI and release workflows",
"",
"2fd59d79",
"2026-11-02",
0,
0,
0,
true
],
[
"feat: winter animations, aurora, smaller jar",
"- New opening animations: Santa's Sleigh and Ice Block\n- Northern lights in the winter scene (particles.aurora)\n- Winter scene is always available, the December gate is removed\n- MySQL and MongoDB drivers are downloaded by the server (libraries),\n  the jar is about 3.6 MB instead of 10 MB\n- ItemStackCodec falls back to the Bukkit object stream on old Paper\n- Redis: skip a corrupt UUID in the pending batch set\n- Release notes and update catalog refreshed",
"96d8729d",
"2026-11-02",
29,
951,
160,
true
],
[
"Релиз: ручной запуск сборки и публикации GitHub Release",
"",
"978786bb",
"2026-11-01",
1,
40,
0,
true
],
[
"CI: сборка на каждый push и PR",
"",
"b67def0e",
"2026-11-01",
1,
24,
0,
true
],
[
"Исправить имя плагина в сообщении об остановке; минимальная pnLibrary dev.6",
"",
"1a69df13",
"2026-11-01",
1,
1,
1,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"3b928d63",
"2026-11-01",
27,
224,
129,
true
],
[
"Команда диагностики: /pn debug вместо удалённого /pndebug",
"",
"f04b25b1",
"2026-11-01",
3,
3,
3,
true
],
[
"Консоль: блок запуска и остановки pnLibrary",
"",
"c2e51196",
"2026-11-01",
3,
39,
15,
true
],
[
"Обновить pnLibrary до 0.0.1-dev.6",
"",
"bc609484",
"2026-11-01",
1,
1,
1,
true
],
[
"feat: 1.5.4-remaster",
"- Proximity scenes (autumn, winter) around the case\n- New opening animations (maple, new year tree), Prism, Star Carousel\n- Gift keys, bulk opening, case bundle, Machine rework\n- Key crafting in the workbench\n- Move to pnLibrary 0.0.1-dev.5: bootstrap, remote policy, tasks,\n  hybrid localization, FastStats, update catalog\n- Relocate HikariCP to avoid clashes with other plugins",
"78ec6f7b",
"2026-10-28",
254,
38921,
2318,
true
],
[
"chore: remove old release jars, covers and stub docs",
"",
"c7f89b7c",
"2026-10-26",
19,
0,
313,
true
],
[
"fix: support flash particles on Paper 1.21.11",
"",
"84299cc4",
"2026-08-24",
5,
29,
9,
true
],
[
"fix: preserve configured reward messages",
"",
"15badfdb",
"2026-08-24",
5,
33,
4,
true
],
[
"fix: remap AnvilGUI wrapper for Paper 1.21.11",
"",
"a4dcde64",
"2026-08-24",
8,
271,
170,
true
],
[
"fix: use Paper anvil API on 1.21.11",
"",
"f187f197",
"2026-08-24",
3,
223,
5,
true
]
]
},
{
"v": "1.5.3",
"date": "2026-08-24",
"notes": "",
"prev": "v1.5.2",
"items": [
[
"fix: survive PlugManX classloader restarts",
"",
"8dff2f12",
"2026-08-24",
9,
201,
19,
true
],
[
"fix: mark AnvilGUI jar for Paper remapping",
"",
"bcd3bea2",
"2026-08-23",
2,
4,
1,
true
],
[
"fix: update AnvilGUI support for Paper 1.21.11",
"",
"11950f75",
"2026-08-23",
2,
5,
1,
true
],
[
"release: pnCases 1.5.3",
"",
"50e54497",
"2026-08-23",
127,
7786,
6160,
true
],
[
"fix: dragon breath particles on Paper 1.21.11",
"",
"5aae83cf",
"2026-08-11",
2,
12,
7,
true
]
]
},
{
"v": "1.5.2",
"date": "2026-08-10",
"notes": "",
"prev": "v1.5.1",
"items": [
[
"release: pnCases 1.5.2",
"",
"ab88490e",
"2026-08-10",
53,
2000,
1004,
true
]
]
},
{
"v": "1.5.1",
"date": "2026-07-30",
"notes": "",
"prev": "v1.5.0",
"items": [
[
"release: pnCases 1.5.1",
"",
"cff477e7",
"2026-07-30",
128,
6803,
7332,
true
]
]
},
{
"v": "1.5.0",
"date": "2026-07-19",
"notes": "",
"prev": "v1.4.9",
"items": [
[
"release: publish pnCases 1.5.0 sources",
"",
"19eb6318",
"2026-07-19",
36,
517,
1026,
true
],
[
"release: finalize pnCases 1.5.0",
"",
"cdb8fddd",
"2026-07-15",
61,
2960,
661,
true
],
[
"fix: use reward icons in animations",
"",
"a4b78e6f",
"2026-07-15",
3,
52,
10,
true
],
[
"release: pnCases 1.5.0",
"",
"9b618519",
"2026-07-15",
84,
2988,
2294,
true
],
[
"release: pnCases 1.4.9",
"",
"77bb73e3",
"2026-07-11",
105,
7391,
6157,
true
],
[
"release: pnCases 1.4.8",
"",
"023fc213",
"2026-07-10",
42,
3620,
358,
true
],
[
"fix: rewrite givekey flag parsing and remove debug logs",
"",
"d201d4cb",
"2026-07-06",
1,
15,
27,
true
],
[
"fix: add debug logging and trim() for -s flag parsing in givekey",
"",
"d971de41",
"2026-07-06",
1,
12,
2,
true
],
[
"feat: release 1.4.7 - add silent key giveaway flag",
"",
"ee91f562",
"2026-07-06",
7,
49,
8,
true
],
[
"Remove GitHub Pages site",
"",
"7fb9b610",
"2026-07-06",
1,
0,
2116,
true
],
[
"Update README.md",
"",
"2e80bb2e",
"2026-07-06",
1,
3,
0,
true
],
[
"Update README.md",
"",
"fa66979d",
"2026-07-06",
1,
647,
45,
true
],
[
"Connect README to GitHub Pages site",
"",
"8fd9d52f",
"2026-07-06",
1,
50,
170,
true
],
[
"Add GitHub Pages landing page",
"",
"6dfeac18",
"2026-07-06",
1,
2116,
0,
true
],
[
"Point README to new cover",
"",
"2c0b6507",
"2026-07-06",
2,
1,
1,
true
],
[
"Update README cover assets",
"",
"6d2a0c5a",
"2026-07-06",
2,
0,
0,
true
],
[
"Delete assets/ChatGPT Image 5 июл. 2026 г., 18_53_42.png",
"",
"7b957c0f",
"2026-07-06",
1,
0,
0,
true
],
[
"Add files via upload",
"",
"29228fba",
"2026-07-06",
1,
0,
0,
true
],
[
"Release pnCases 1.4.6 GlobalVersion",
"",
"9061f9da",
"2026-07-06",
23,
768,
183,
true
],
[
"Hide case block during fortune ring animation",
"",
"2af6d158",
"2026-07-06",
2,
50,
0,
true
],
[
"Fix dragon breath particle compatibility",
"",
"289a215e",
"2026-07-05",
2,
9,
1,
true
],
[
"Organize release notes",
"",
"6b4ec26b",
"2026-07-05",
10,
16,
0,
true
],
[
"Release pnCases 1.4.5",
"",
"b289c0e7",
"2026-07-05",
21,
1039,
18,
true
],
[
"Release pnCases 1.4.4 hotfix",
"",
"f594428d",
"2026-07-02",
10,
179,
59,
true
],
[
"Point 1.4.3 links to GitHub release",
"",
"4f8d38bd",
"2026-07-02",
3,
4,
4,
true
],
[
"Use repository download links for 1.4.3",
"",
"64103056",
"2026-07-02",
3,
4,
4,
true
],
[
"Update 1.4.3 release notes",
"",
"b84772c2",
"2026-07-02",
2,
36,
15,
true
],
[
"Release pnCases 1.4.3",
"",
"7700f80b",
"2026-07-02",
29,
3156,
609,
true
],
[
"Fix case loading when worlds are missing",
"",
"7af8fe54",
"2026-06-30",
7,
53,
20,
true
],
[
"Release pnCases 1.4.2 hotfix",
"",
"92533825",
"2026-06-30",
17,
386,
141,
true
],
[
"Add MIT license",
"",
"703840c1",
"2026-06-30",
4,
45,
0,
true
],
[
"Use refreshed README cover",
"",
"025336db",
"2026-06-30",
2,
1,
1,
true
],
[
"Update GitHub cover",
"",
"2f7a7be6",
"2026-06-30",
1,
0,
0,
true
],
[
"Fix virtual currency reward display",
"",
"669ea51c",
"2026-06-30",
8,
62,
30,
true
],
[
"Release pnCases 1.4",
"",
"8074b502",
"2026-06-29",
39,
3881,
1066,
true
],
[
"Add README action buttons",
"",
"7fc3a4d3",
"2026-06-29",
1,
6,
5,
true
],
[
"Use generated README cover",
"",
"258c626c",
"2026-06-29",
5,
4,
84,
true
],
[
"Improve README cover links",
"",
"e70706ab",
"2026-06-29",
4,
88,
21,
true
],
[
"Use release asset download link",
"",
"24f46e08",
"2026-06-29",
3,
3,
3,
true
],
[
"Release pnCases 1.3",
"",
"7a79a97a",
"2026-06-29",
35,
2475,
498,
true
]
]
},
{
"v": "1.4.9",
"date": "2026-07-11",
"notes": "",
"prev": "v1.4.8",
"items": [
[
"release: pnCases 1.4.9",
"",
"4465af0f",
"2026-07-11",
105,
7391,
6157,
true
]
]
},
{
"v": "1.4.8",
"date": "2026-07-10",
"notes": "",
"prev": "v1.4.7",
"items": [
[
"release: pnCases 1.4.8",
"",
"3e478de4",
"2026-07-10",
42,
3620,
358,
true
],
[
"fix: rewrite givekey flag parsing and remove debug logs",
"",
"555567dc",
"2026-07-06",
1,
15,
27,
true
],
[
"fix: add debug logging and trim() for -s flag parsing in givekey",
"",
"c64468ab",
"2026-07-06",
1,
12,
2,
true
]
]
},
{
"v": "1.4.7",
"date": "2026-07-06",
"notes": "",
"prev": "v1.4.6",
"items": [
[
"feat: release 1.4.7 - add silent key giveaway flag",
"",
"dd364394",
"2026-07-06",
7,
49,
8,
true
],
[
"Remove GitHub Pages site",
"",
"9c3b9e02",
"2026-07-06",
1,
0,
2116,
true
],
[
"Update README.md",
"",
"711cb6b7",
"2026-07-06",
1,
3,
0,
true
],
[
"Update README.md",
"",
"9f77b46d",
"2026-07-06",
1,
647,
45,
true
],
[
"Connect README to GitHub Pages site",
"",
"76c7cdd2",
"2026-07-06",
1,
50,
170,
true
],
[
"Add GitHub Pages landing page",
"",
"3312101a",
"2026-07-06",
1,
2116,
0,
true
],
[
"Point README to new cover",
"",
"7eb912fb",
"2026-07-06",
2,
1,
1,
true
],
[
"Update README cover assets",
"",
"e8e2d98b",
"2026-07-06",
2,
0,
0,
true
],
[
"Delete assets/ChatGPT Image 5 июл. 2026 г., 18_53_42.png",
"",
"d55ec001",
"2026-07-06",
1,
0,
0,
true
],
[
"Add files via upload",
"",
"7d96e068",
"2026-07-06",
1,
0,
0,
true
]
]
},
{
"v": "1.4.6",
"date": "2026-07-06",
"notes": "",
"prev": "v1.4.5",
"items": [
[
"Release pnCases 1.4.6 GlobalVersion",
"",
"c2ad43dd",
"2026-07-06",
23,
768,
183,
true
],
[
"Hide case block during fortune ring animation",
"",
"c84ba004",
"2026-07-06",
2,
50,
0,
true
],
[
"Fix dragon breath particle compatibility",
"",
"11f5ad5b",
"2026-07-05",
2,
9,
1,
true
],
[
"Organize release notes",
"",
"da3d64f5",
"2026-07-05",
10,
16,
0,
true
]
]
},
{
"v": "1.4.5",
"date": "2026-07-05",
"notes": "",
"prev": "v1.4.4",
"items": [
[
"Release pnCases 1.4.5",
"",
"e4acbb82",
"2026-07-05",
21,
1039,
18,
true
]
]
},
{
"v": "Helping",
"date": "2026-07-02",
"notes": "",
"prev": "v1.4.3",
"items": [
[
"Release pnCases 1.4.4 hotfix",
"",
"e740d51f",
"2026-07-02",
10,
179,
59,
true
],
[
"Point 1.4.3 links to GitHub release",
"",
"092d7084",
"2026-07-02",
3,
4,
4,
true
],
[
"Use repository download links for 1.4.3",
"",
"7e91186c",
"2026-07-02",
3,
4,
4,
true
],
[
"Update 1.4.3 release notes",
"",
"9e411347",
"2026-07-02",
2,
36,
15,
true
]
]
},
{
"v": "1.4.3",
"date": "2026-07-02",
"notes": "",
"prev": "v1.4.2",
"items": [
[
"Release pnCases 1.4.3",
"",
"b5c320b6",
"2026-07-02",
29,
3156,
609,
true
],
[
"Fix case loading when worlds are missing",
"",
"cc6c623c",
"2026-06-30",
7,
53,
20,
true
]
]
},
{
"v": "1.4.2",
"date": "2026-06-30",
"notes": "",
"prev": "v1.4.1",
"items": [
[
"Release pnCases 1.4.2 hotfix",
"",
"36b785e2",
"2026-06-30",
17,
386,
141,
true
],
[
"Add MIT license",
"",
"9a008a8e",
"2026-06-30",
4,
45,
0,
true
],
[
"Use refreshed README cover",
"",
"af5db98f",
"2026-06-30",
2,
1,
1,
true
],
[
"Update GitHub cover",
"",
"b164da52",
"2026-06-30",
1,
0,
0,
true
]
]
},
{
"v": "1.4.1",
"date": "2026-06-30",
"notes": "",
"prev": "v1.4",
"items": [
[
"Fix virtual currency reward display",
"",
"61a3044d",
"2026-06-30",
8,
62,
30,
true
]
]
},
{
"v": "1.4",
"date": "2026-06-29",
"notes": "",
"prev": "v1.3",
"items": [
[
"Release pnCases 1.4",
"",
"2637769b",
"2026-06-29",
39,
3881,
1066,
true
]
]
},
{
"v": "1.3",
"date": "2026-06-29",
"notes": "",
"prev": "update",
"items": [
[
"Add README action buttons",
"",
"7f2d5739",
"2026-06-29",
1,
6,
5,
true
],
[
"Use generated README cover",
"",
"773dfb66",
"2026-06-29",
5,
4,
84,
true
],
[
"Improve README cover links",
"",
"9ec1df9e",
"2026-06-29",
4,
88,
21,
true
],
[
"Use release asset download link",
"",
"1f093571",
"2026-06-29",
3,
3,
3,
true
],
[
"Release pnCases 1.3",
"",
"e9c9dd2d",
"2026-06-29",
35,
2475,
498,
true
],
[
"Add GitHub update checker",
"",
"ddb5f17d",
"2026-06-29",
4,
338,
3,
true
],
[
"1.1 Update",
"",
"6e0363ab",
"2026-03-22",
9,
578,
427,
true
]
]
},
{
"v": "pncases",
"date": "2026-03-14",
"notes": "",
"prev": "",
"items": [
[
"Update CaseManager.java",
"",
"16c04b5b",
"2026-03-14",
1,
0,
496,
true
],
[
"Create README.md",
"",
"1d2b01bb",
"2026-03-14",
1,
290,
0,
true
],
[
"Initial commit",
"",
"7110fdc5",
"2026-03-14",
25,
3391,
0,
true
]
]
}
],
"readme": "Кейсы для Minecraft-сервера: красивые анимации открытия, виртуальные ключи \n  и удобная настройка прямо в игре, без правки файлов.\n\n  \n    \n  \n  \n    \n  \n\n  \n  \n  \n\n## Что это\n\npnCases добавляет на сервер кейсы. Игрок получает ключ, нажимает на блок кейса, смотрит анимацию и получает награду.\nКейс создаётся и настраивается в игре через окно **Machine**: награды добавляются кликом по предмету, шансы меняются\nкнопками, а плагин сам подскажет, если что-то мешает кейсу работать.\n\n## Возможности\n\n**Для игроков**\n- 14 анимаций открытия: Наковальня, Динамит, Портал, Круг фортуны, Дыхание дракона, Голодный мимик, Призма и другие.\n  Можно выбрать любимую или собрать набор избранных, тогда анимация будет выпадать случайно.\n- Открытие сразу нескольких кейсов (Shift + ПКМ): одна анимация и общее окно со всеми наградами.\n- Предпросмотр содержимого кейса и история последних выпавших наград.\n- Передача своих ключей другому игроку: `/pncases gift <игрок>`.\n\n**Для администраторов**\n- **Machine** в игре: создание кейса, награды из инвентаря, шансы кликами, привязка к блоку, ключ для проверки,\n  откат правки, симуляция 100 000 открытий.\n- Награды: предметы и головы, деньги (Vault), поинты (PlayerPoints), группы и права (LuckPerms),\n  любые консольные команды.\n- Редкости, гарант редкости, свои сообщения и объявление на весь сервер для каждого кейса.\n- Голограммы над кейсом (FancyHolograms или DecentHolograms) и частицы-витрины.\n- Один виртуальный ключ на кейс. Данные хранятся в SQLite, MySQL, MongoDB или Redis.\n- Плейсхолдеры PlaceholderAPI и события для других плагинов.\n- Копия настроек при каждом обновлении, проверка кейса и `/pn debug` для поддержки.\n\n## Установка\n\n1. Скачайте JAR со страницы [релизов](https://github.com/PnFolder/pnCases/releases/latest) и положите в `plugins/`.\n2. Установите [ProtocolLib](https://github.com/dmulloy2/ProtocolLib) и один из плагинов голограмм:\n   FancyHolograms или DecentHolograms.\n3. Запустите сервер. Если нужной библиотеки pnLibrary нет, pnCases скачает её сам (около 66 МБ).\n4. Выполните `/pncases machine`, нажмите «Новый кейс» и введите название.\n5. В разделе «Награды» кликайте по предметам в своём инвентаре: они станут наградами.\n6. Посмотрите на нужный блок и нажмите «Блок кейса».\n7. «Ключ для проверки» выдаст вам ключ, чтобы сразу попробовать открыть кейс.\n\nОбновляйте плагин полным перезапуском сервера, а не через PlugManX.\n\n## Что нужно для работы\n\n| Плагин | Нужен ли | Зачем |\n|---|---|---|\n| Paper или Purpur 1.16.5+ | да | Сервер |\n| ProtocolLib | да | Анимации и обновление меню |\n| FancyHolograms или DecentHolograms | да, один из двух | Голограммы |\n| Vault | нет | Денежные награды |\n| PlayerPoints | нет | Награды-поинты |\n| LuckPerms | нет | Группы и права |\n| PlaceholderAPI | нет | Плейсхолдеры `%pncases_*%` |\n| WorldGuard | нет | Мобы в анимациях появляются даже в защищённых регионах |\n\n## Команды\n\n| Команда | Что делает |\n|---|---|\n| `/pncases machine [кейс]` | Открыть Machine: список кейсов или настройку выбранного |\n| `/pncases createcase <id>` | Создать кейс |\n| `/pncases copycase <откуда> <куда>` | Скопировать настройки кейса |\n| `/pncases setcase <кейс>` | Привязать кейс к блоку, на который вы смотрите |\n| `/pncases delcase <кейс>` | Удалить кейс и его ключ |\n| `/pncases givekey <игрок> <кейс> <число> [-s]` | Выдать ключи (`-s` без уведомления) |\n| `/pncases takekey <игрок> <кейс> <число>` | Забрать ключи |\n| `/pncases gift <игрок>` | Подарить свои ключи другому игроку |\n| `/pncases reload` | Перезагрузить настройки |\n\n**Права:** `pncases.admin` для администраторов, `pncases.gift` для передачи ключей (по умолчанию никому не выдан).\n\n## Пример кейса\n\nКаждый кейс лежит в отдельном файле `plugins/pnCases/cases/<id>.yml`. Всё это можно сделать и в Machine,\nфайл нужен, если удобнее править текстом:\n\n```yaml\ndisplay-name: '&#429F91Донат-кейс'\n\nhologram:\n  enabled: true\n  lines:\n    - '{display-name}'\n    - '&7ПКМ &8— &fоткрыть'\n\nrewards:\n  - type: ITEM\n    chance: 70\n    rarity: COMMON\n    item:\n      material: DIAMOND\n      amount: 3\n      name: '&b3 алмаза'\n    message: '&aВы получили {reward}&a!'\n\n  - type: PERSONAL\n    chance: 5\n    rarity: LEGENDARY\n    commands:\n      - 'give {player} golden_apple 1'\n    name: '&eЗолотое яблоко'\n    visual:\n      material: GOLDEN_APPLE\n```\n\n| Тип награды | Что выдаёт |\n|---|---|\n| `ITEM` | Предмет или голову |\n| `VAULT` | Деньги |\n| `PLAYERPOINTS` | Поинты |\n| `LUCKPERMS` | Группу или право, можно на срок |\n| `PERSONAL` | Одну или несколько консольных команд |\n\n## Плейсхолдеры и события\n\nДля PlaceholderAPI:\n\n| Плейсхолдер | Значение |\n|---|---|\n| `%pncases_keys_<кейс>%` | Ключи игрока |\n| `%pncases_cases%` | Сколько кейсов загружено |\n| `%pncases_opening%` | `true`, пока игрок открывает кейс |\n| `%pncases_version%` | Версия плагина |\n\nДля разработчиков есть события `CaseOpenEvent` (можно отменить), `CaseRewardGrantEvent` и `CaseKeyGiveEvent`\nв пакете `ru.privatenull.pncases.api.event`.\n\n## Настройка\n\n```text\nplugins/pnCases/\n├── cases/<id>.yml     # каждый кейс отдельно\n├── config.yml         # база данных, язык, функции\n├── gui.yml            # тексты меню\n├── messages.yml       # сообщения\n└── backups/           # копии настроек при обновлении\n```\n\nТип базы данных выбирается в `config.yml` (`database.type`: `SQLITE`, `MYSQL`, `MONGODB` или `REDIS`), смена требует\nперезапуска. При обновлении плагина новые поля добавляются в ваши файлы сами, ваши значения не затираются.\n\n## Поддержка\n\nЕсли что-то не работает или есть идея, пишите в [Discord](https://discord.gg/rSxZAVW7uC) или заведите\n[issue](https://github.com/PnFolder/pnCases/issues). Список изменений по версиям: [релизы](https://github.com/PnFolder/pnCases/releases).\n\nЛицензия: [MIT](LICENSE)."
},
{
"id": "pnChat",
"kind": "Чат",
"platform": "Paper",
"text": "Локальный и глобальный чат, отдельный чат администрации.",
"docs": false,
"rel": [
{
"v": "1.2.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.2.2",
"items": [
[
"release: 1.2.3",
"",
"f6d0d34b",
"2026-12-01",
0,
0,
0,
true
],
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"b7d955e2",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.2.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.",
"prev": "v1.2.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"933f3891",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.2.2: pnLibrary 0.1.0-dev.7 (API 3)",
"",
"00d73745",
"2026-11-26",
3,
8,
1,
true
],
[
"Адаптация команды pnchat под API поколения 3: игрок из указателя Identity.UUID",
"",
"4bc951e2",
"2026-11-26",
1,
3,
7,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: новые пакеты remote.result, убраны channel, automaticDownload и support",
"",
"140d21eb",
"2026-11-26",
2,
3,
7,
true
]
]
},
{
"v": "1.2.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.2.0",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"05f8a7c5",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.2.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.1.0",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"af84409f",
"2026-11-21",
8,
53,
11,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"86e70a8e",
"2026-11-11",
1,
1,
1,
true
],
[
"Support link: https://discord.gg/jfjxY6Q57",
"",
"aca1793e",
"2026-11-11",
1,
1,
1,
true
],
[
"Revert to the repository state of 8 November 2026 (10e415c)",
"Restores the tree to 10e415c90ac62441817fe5118b85236de09facb1. History is kept, nothing is rewritten.",
"17827400",
"2026-11-11",
5,
2,
35,
true
],
[
"Ссылка поддержки: https://discord.gg/wYgprUUMhm1.1.2",
"",
"346bb3e9",
"2026-11-10",
3,
7,
2,
true
],
[
"Версия 1.1.1: новая ссылка поддержки",
"",
"e5a51f31",
"2026-11-10",
2,
6,
1,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"d9375a85",
"2026-11-10",
1,
1,
1,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-11-01",
"notes": "## Главное\n\n- Подключение к pnLibrary 0.0.1-dev.6: обновления, диагностика, метрики и единый журнал.",
"prev": "v1.0.3",
"items": [
[
"Релиз: ручной запуск сборки и публикации GitHub Release",
"",
"39bcb65d",
"2026-11-01",
1,
40,
0,
true
],
[
"CI: сборка на каждый push и PR",
"",
"952af64a",
"2026-11-01",
1,
24,
0,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"4288d08e",
"2026-11-01",
10,
208,
105,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"fade2aa4",
"2026-11-01",
6,
120,
12,
true
],
[
"Команда диагностики: /pn debug вместо удалённого /pndebug",
"",
"128a89b8",
"2026-11-01",
1,
2,
2,
true
],
[
"Консоль: блок запуска и остановки pnLibrary",
"",
"2759c723",
"2026-11-01",
2,
23,
6,
true
],
[
"Удалить update-manifest.json: обновления теперь через pnLibrary",
"",
"93832538",
"2026-11-01",
1,
0,
4,
true
],
[
"Метрики: подключить fast-stats",
"",
"3d50bb6a",
"2026-11-01",
1,
2,
1,
true
],
[
"releases.json: записи релизов появятся при настоящем релизе",
"",
"f08e66bb",
"2026-11-01",
2,
1,
38,
true
],
[
"releases.json: актуальные sha256 и размер",
"",
"3c0fbfbf",
"2026-11-01",
1,
1,
1,
true
],
[
"Перевод на pnLibrary 0.0.1-dev.6: отдельный плагин-рантайм, политика, метрики, диагностика, обновления",
"",
"056b9649",
"2026-11-01",
10,
234,
47,
true
],
[
"Update GitHub links for pnFolder",
"",
"c8c237d2",
"2026-09-01",
2,
2,
2,
true
]
]
},
{
"v": "1.0.3",
"date": "2026-07-13",
"notes": "",
"prev": "v1.0.2",
"items": [
[
"feat: add chat commands and console logging",
"",
"5af54e98",
"2026-07-13",
15,
549,
512,
true
]
]
},
{
"v": "1.0.2",
"date": "2026-07-12",
"notes": "",
"prev": "v1.0.1",
"items": [
[
"feat: add chat style commands and release 1.0.2",
"",
"e21a4fd1",
"2026-07-12",
9,
255,
7,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-07-09",
"notes": "",
"prev": "v1.0.0",
"items": [
[
"chore: bump version to 1.0.1",
"",
"c812ddcc",
"2026-07-09",
1,
1,
1,
true
],
[
"feat: add legacy hex color support",
"",
"d4bdd429",
"2026-07-09",
1,
16,
1,
true
],
[
"Update LICENSE copyright to pnChat",
"",
"bd2af44d",
"2026-07-06",
1,
1,
1,
true
],
[
"fix: support chat placeholders and block links",
"",
"c3baa4cb",
"2026-07-05",
5,
105,
81,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-07-05",
"notes": "",
"prev": "",
"items": [
[
"feat: improve mentions and release metadata",
"",
"d7ee24a9",
"2026-07-05",
9,
139,
36,
true
],
[
"chore: add .gitignore, remove build artifacts from tracking",
"",
"2ce45d5a",
"2026-07-05",
46,
3,
374,
true
],
[
"chore: initial pnChat",
"",
"a7c72d9b",
"2026-07-05",
67,
2572,
0,
true
],
[
"Initial commit",
"",
"611dc094",
"2026-07-05",
2,
22,
0,
true
]
]
}
],
"readme": "# pnChat\n\npnChat - плагин для чата на Minecraft-сервере. Он делает общение удобнее: обычные сообщения видят только игроки рядом, важные сообщения можно отправить всему серверу, а у администрации есть отдельный чат.\n\nПлагин рассчитан на обычный сервер: поставил файл в `plugins`, перезапустил сервер и настроил поведение чата под себя.\n\n## Как работает обычный чат\n\nКогда игрок просто пишет сообщение, pnChat отправляет его не всему серверу, а только игрокам рядом.\n\nРадиус задаётся в настройках. Например, если радиус стоит `100`, сообщение увидят только те, кто находится не дальше 100 блоков от игрока. Игроки в другом мире или далеко от отправителя сообщение не увидят.\n\nТакой чат удобен для выживания, ролевых серверов и любых проектов, где не нужно, чтобы каждую локальную переписку видел весь онлайн.\n\n## Как написать всему серверу\n\nЧтобы сообщение увидели все игроки, нужно поставить `!` в начале.\n\nИгрок пишет:\n\n```text\n!Всем привет\n```\n\nВ чат уйдёт глобальное сообщение для всего сервера. Сам знак `!` нужен только для выбора глобального чата.\n\n## Как работает админ-чат\n\nАдмин-чат нужен для общения администрации прямо в игре.\n\nАдминистратор пишет:\n\n```text\n/pnchat ac\n```\n\nПосле этого его обычные сообщения будут видеть только игроки с правом `pnchat.admin`. Повторная команда выключает админ-чат.\n\nЭто удобно, когда модераторы или админы хотят быстро обсудить ситуацию, не выходя из игры и не показывая сообщения игрокам.\n\n## Как работают упоминания\n\npnChat умеет упоминать игроков в сообщениях.\n\nМожно написать ник через `@`:\n\n```text\n@Steve подойди сюда\n```\n\nМожно написать ник без `@`:\n\n```text\nSteve подойди сюда\n```\n\nЕсли игрок с таким ником сейчас онлайн, pnChat выделит его ник как упоминание и проиграет ему звук. Регистр не важен: `Steve`, `steve` и `STEVE` будут считаться одним и тем же ником.\n\nЕсли автоупоминания без `@` мешают, их можно выключить в настройках.\n\n## Защита чата\n\npnChat проверяет сообщения перед отправкой.\n\nПлагин может блокировать:\n\n- спам;\n- слишком много CAPS LOCK;\n- слишком длинные сообщения;\n- повторяющиеся символы;\n- запрещённые слова;\n- нежелательные ссылки.\n\nРазрешённые ссылки указываются отдельно. По умолчанию список пустой, поэтому обычные ссылки вроде `www.youtube.com` будут блокироваться. Если какой-то домен на сервере можно писать в чат, добавьте его в `allowed-links.txt`.\n\n## Поддержка других плагинов\n\npnChat может работать вместе с другими популярными плагинами.\n\nЕсли установлен LuckPerms, pnChat может показывать донатный префикс игрока прямо в строке чата. В стандартном формате он стоит после `[L]` и `[G]`, чтобы сначала было видно тип чата, а потом группу игрока.\n\nЕсли установлен PlaceholderAPI, в формате чата можно использовать свои плейсхолдеры. Например, можно добавить мир игрока, баланс, клан или другой текст из плагинов, которые поддерживает PlaceholderAPI.\n\nЕсли игрок замьючен через Essentials, LiteBans, AdvancedBan или CMI, pnChat не даст ему писать в чат.\n\nЕсли этих плагинов нет, pnChat всё равно будет работать.\n\nКаждое доставленное локальное, глобальное или административное сообщение также выводится в консоль сервера ровно один раз. Заблокированные модерацией сообщения в консоль не попадают.\n\n## Команды\n\n```text\n/pnchat reload\n```\n\nПерезагружает настройки без перезапуска сервера.\n\n```text\n/pnchat ac\n```\n\nВключает или выключает админ-чат для вас.\n\n```text\n/pnchat adminchat\n```\n\nТо же самое, что `/pnchat ac`.\n\n```text\n/chatcolor <игрок> <цвет|none>\n```\n\nУстанавливает постоянный цвет сообщений игрока. Доступны только русские названия: `черный`, `темно-синий`, `темно-зеленый`, `темно-бирюзовый`, `темно-красный`, `темно-фиолетовый`, `золотой`, `серый`, `темно-серый`, `синий`, `зеленый`, `голубой`, `красный`, `розовый`, `желтый`, `белый`. Также поддерживается HEX, например `#42a5f5`. `none` сбрасывает цвет.\n\nСтарый порядок `/chatcolor <цвет> <игрок>` сохранён для совместимости.\n\n```text\n/chatfont <игрок> <стиль...|none>\n```\n\nУстанавливает постоянные стили: `жирный`, `курсив`, `подчеркнутый`, `зачеркнутый`, `магический`. Можно передать несколько стилей через пробел или запятую, например `/chatfont Steve жирный курсив`. `none` сбрасывает все стили. Старый порядок со стилями перед игроком также поддерживается.\n\n```text\n/nick <игрок> <новый ник|none>\n```\n\nМеняет отображаемый ник только в сообщениях pnChat. Можно использовать цвета и пробелы. Настройка хранится по UUID и работает для ранее заходивших офлайн-игроков. Если Essentials занял команду `/nick`, используйте `/pnick` или `/pnchat:nick`.\n\n```text\n/prefix <игрок> <префикс|none>\n```\n\nУстанавливает собственный префикс pnChat. Он заменяет префикс LuckPerms; после `none` снова используется LuckPerms. Для гарантированного вызова доступен псевдоним `/pprefix`.\n\n## Права\n\n```text\npnchat.admin\n```\n\nДоступ к командам плагина, админ-чату и уведомлениям об обновлениях.\n\n```text\npnchat.color\n```\n\nРазрешение на цветной чат, если в настройках включена проверка права на цвета.\n\n```text\npnchat.chatcolor\npnchat.chatfont\npnchat.nick\npnchat.prefix\n```\n\nДоступ к командам управления цветом, стилями, ником и префиксом других игроков.\n\n## Установка\n\n1. Скачайте готовый файл `pnChat-1.0.3.jar` со страницы релиза.\n2. Откройте папку вашего сервера.\n3. Перенесите `pnChat-1.0.3.jar` в папку `plugins`.\n4. Перезапустите сервер.\n5. После запуска появится папка `plugins/pnChat`.\n6. Настройте чат под свой сервер.\n7. Если меняли настройки на включённом сервере, используйте `/pnchat reload`.\n\n## Что можно настроить\n\nВсе основные настройки лежат в папке:\n\n```text\nplugins/pnChat\n```\n\nГлавные файлы:\n\n```text\nconfig.yml\nmessages.yml\nallowed-links.txt\nblocked-words.txt\nchat-styles.yml\n```\n\nВ `config.yml` настраивается поведение чата: радиус локального чата, формат сообщений, звук упоминаний, цвета, антиспам и фильтр ссылок.\n\nВ `messages.yml` можно изменить текст сообщений, которые видят игроки.\n\nВ `allowed-links.txt` добавляются ссылки, которые разрешено отправлять в чат. Если файл пустой, ссылки запрещены. Строки с `#` считаются комментариями и не разрешают домены.\n\nВ `blocked-words.txt` добавляются слова и фразы, которые нужно блокировать.\n\nВ `chat-styles.yml` pnChat автоматически хранит назначенные игрокам цвета, стили, ники и префиксы. Редактировать этот файл вручную обычно не требуется.\n\n## Анонимная статистика\n\nВ pnChat встроены `pnLibrary` и bStats с ID проекта `32607`. bStats отправляет только анонимную техническую статистику; отключить её можно глобально в `plugins/bStats/config.yml`.\n\n## Формат сообщений\n\nВ настройках можно изменить внешний вид локального, глобального и админ-чата.\n\n```yaml\nlocal-format: '&8[&aL&8] %luckperms_prefix%&7{player} &8» &f{message}'\nglobal-format: '&8[&dG&8] %luckperms_prefix%&f{player} &8» &f{message}'\nadmin-format: '&8[&cADMIN&8] %luckperms_prefix%&f{player}&7: &f{message}'\n```\n\n`{player}` - назначенный через `/nick` ник либо настоящее имя игрока.\n\n`{real_name}` - настоящее имя аккаунта без замены.\n\n`{prefix}`, `{luckperms_prefix}` и `%luckperms_prefix%` - назначенный через `/prefix` префикс либо префикс LuckPerms.\n\n`{message}` - текст сообщения.\n\nПрефикс можно поставить куда угодно. Например, если хотите видеть донат после знака локального или глобального чата, оставьте `%luckperms_prefix%` сразу после `[L]` и `[G]`.\n\nВ эти строки можно добавлять и другие плейсхолдеры PlaceholderAPI. Главное, чтобы нужный плейсхолдер был установлен и работал на сервере.\n\nЦвета пишутся через обычные Minecraft-коды с `&`."
},
{
"id": "pnMarket",
"kind": "Аукцион",
"platform": "Paper",
"text": "Аукцион с несколькими валютами, комиссиями и наборами.",
"docs": false,
"rel": [
{
"v": "1.2.8",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.2.7",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"6af5f522",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.2.7",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.\n- Канал и автозагрузку обновлений плагина теперь решает администратор через pnLibrary.",
"prev": "v1.2.6",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"00437185",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.2.7: pnLibrary 0.1.0-dev.7",
"",
"a99c0374",
"2026-11-26",
3,
10,
1,
true
],
[
"Команды pnMarket: отправитель через указатели Adventure (новое API pnLibrary)",
"",
"c5ea11b5",
"2026-11-26",
1,
5,
2,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: новые пакеты remote, без channel/automaticDownload/support",
"",
"f2e129f0",
"2026-11-26",
2,
3,
7,
true
]
]
},
{
"v": "1.2.6",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.2.5",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"115ed15f",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.2.5",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.2.3",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"3dd1809b",
"2026-11-21",
7,
36,
11,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"9858ded4",
"2026-11-11",
2,
3,
3,
true
]
]
},
{
"v": "1.2.3",
"date": "2026-11-10",
"notes": "## Главное\n\n- Исправлена ссылка на поддержку в Discord.",
"prev": "v1.2.2",
"items": [
[
"Ссылка поддержки: https://discord.gg/wYgprUUMhm1.2.3",
"",
"44566be3",
"2026-11-10",
4,
9,
4,
true
]
]
},
{
"v": "1.2.2",
"date": "2026-11-10",
"notes": "## Главное\n\n- Исправлен запуск на серверах со старым Adventure (Paper 1.16.5): текст разбирается через pnLibrary.\n- Исправлена ошибка при сравнении голов в окнах аукциона (NullPointerException на 1.16.5).\n- Исправлены «прыгающие» предметы и кнопки: неверные пакеты слотов на 1.16.5, мерцание кнопок страниц, нестабильный порядок лотов с равной ценой.\n- Исправлен перекос рамки в окне покупки.\n- Драйверы баз данных (SQLite, MySQL, MongoDB) скачиваются сервером, размер плагина уменьшился с 23,5 до 2,6 МБ.\n- Обновлена ссылка на поддержку в Discord.",
"prev": "v1.2.1",
"items": [
[
"Workflow релиза: исправлено чтение версии",
"",
"e44ae991",
"2026-11-10",
1,
1,
1,
true
],
[
"Релиз 1.2.2: исправления окон, пакетов слотов и сравнения голов",
"",
"c4261ef8",
"2026-11-10",
6,
61,
54,
true
],
[
"Сравнение предметов не падает на головах (Paper 1.16.5); версия 1.2.3",
"",
"3497e76c",
"2026-11-10",
8,
82,
8,
true
],
[
"Драйверы баз грузятся сервером из libraries, jar 23,5 МБ -> 2,6 МБ; версия 1.2.2",
"",
"2c7d4d5b",
"2026-11-10",
2,
8,
4,
true
],
[
"ColorUtil берёт разбор текста из pnLibrary (ComponentService) вместо собственного MiniMessage",
"",
"9dddf041",
"2026-11-10",
4,
16,
156,
true
],
[
"ColorUtil: MiniMessage необязателен, на старом Adventure (Paper 1.16.5) включается упрощённый разбор",
"",
"8ad9a9b6",
"2026-11-10",
3,
159,
2,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"4bf1ab25",
"2026-11-10",
2,
3,
3,
true
]
]
},
{
"v": "1.2.1",
"date": "2026-11-02",
"notes": "## Главное\n\n- Плагин работает на pnLibrary 0.0.1-dev.6: сам установит её при первом запуске, обновления, диагностика, метрики и удалённая политика идут через библиотеку.\n- Единый логгер: предупреждения и ошибки попадают в журнал и в отчёт диагностики.\n- Метрики и логирование через pnLibrary.",
"prev": "v1.2.0",
"items": [
[
"Версия 1.2.1",
"",
"e123d967",
"2026-11-02",
4,
23,
10,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"c1b434fb",
"2026-11-01",
17,
200,
100,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"4df22488",
"2026-11-01",
18,
172,
63,
true
],
[
"Удалить update-manifest.json: обновления теперь через pnLibrary",
"",
"415442a5",
"2026-11-01",
1,
0,
4,
true
],
[
"Метрики: подключить fast-stats",
"",
"f9da3625",
"2026-11-01",
1,
2,
1,
true
],
[
"Переход на pnLibrary 0.0.1-dev.6: отдельный плагин-рантайм, bootstrap в jar, политика, метрики, диагностика и обновления",
"",
"4d0860bf",
"2026-11-01",
50,
18957,
161,
true
]
]
},
{
"v": "1.2.0",
"date": "2026-09-05",
"notes": "",
"prev": "v1.1.1",
"items": [
[
"feat: customize delivery decorations for v1.2.0",
"",
"3c04ebf9",
"2026-09-05",
7,
41,
16,
true
]
]
},
{
"v": "1.1.1",
"date": "2026-09-05",
"notes": "",
"prev": "v1.1.0",
"items": [
[
"fix: render GUI decorations before opening",
"Fixes the v1.1.0 GUI decoration regression while preserving existing GUI animations.",
"1db1a849",
"2026-09-05",
7,
95,
56,
true
],
[
"chore: remove temporary hotfix marker",
"",
"1f25430c",
"2026-09-05",
1,
0,
1,
true
],
[
"chore: prepare v1.1.1 hotfix",
"",
"bd80b95b",
"2026-09-05",
1,
1,
0,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-09-05",
"notes": "",
"prev": "v1.0.5",
"items": [
[
"feat: chat favorites and reusable GUI decorations",
"Adds chat favorites, reusable GUI decoration layouts, sorting fixes, release metadata updates, and build automation.",
"8784d119",
"2026-09-05",
13,
357,
23,
true
],
[
"Align pnMarket 1.0.5 release notes with publishing contract",
"",
"2fc8673d",
"2026-09-03",
1,
11,
12,
true
]
]
},
{
"v": "1.0.5",
"date": "2026-09-03",
"notes": "",
"prev": "v1.0.4",
"items": [
[
"Fix offline favorite notifications for pnMarket 1.0.5",
"",
"9eecebf1",
"2026-09-03",
5,
129,
3,
true
],
[
"Fix Leaf 1.21.4 GUI opening",
"",
"f8ec0e56",
"2026-08-22",
9,
32,
20,
true
]
]
},
{
"v": "1.0.4",
"date": "2026-08-15",
"notes": "",
"prev": "v1.0.3",
"items": [
[
"Release pnMarket 1.0.4",
"",
"dc491f5d",
"2026-08-15",
47,
2956,
9049,
true
]
]
},
{
"v": "1.0.3",
"date": "2026-08-12",
"notes": "",
"prev": "v1.0.2",
"items": [
[
"Add layout editor screenshot",
"",
"255283e4",
"2026-08-12",
3,
16,
4,
true
],
[
"Release pnMarket 1.0.3",
"",
"43ac6195",
"2026-08-12",
60,
12759,
4214,
true
]
]
},
{
"v": "1.0.2",
"date": "2026-07-27",
"notes": "",
"prev": "v1.0.1",
"items": [
[
"Release pnMarket 1.0.2",
"",
"9d430ac1",
"2026-07-27",
22,
1280,
159,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-07-18",
"notes": "",
"prev": "v1.0.0",
"items": [
[
"Release pnMarket 1.0.1",
"",
"e30e89d1",
"2026-07-18",
32,
3468,
1260,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-07-11",
"notes": "",
"prev": "",
"items": [
[
"Restore concise startup version line",
"",
"8516cfab",
"2026-07-11",
1,
1,
1,
true
],
[
"Show Discord support in startup banner",
"",
"d2ada78b",
"2026-07-11",
1,
4,
2,
true
],
[
"Prepare pnMarket 1.0.0 release",
"",
"6385472d",
"2026-07-11",
6,
24,
56,
true
],
[
"Clarify experimental 1.16.5 support",
"",
"b3ae5594",
"2026-07-11",
2,
24,
6,
true
],
[
"Add runtime GUI icon fallbacks",
"",
"288b0e93",
"2026-07-11",
6,
54,
31,
true
],
[
"Add Paper 1.16.5 compatibility",
"",
"c89c5ab1",
"2026-07-11",
11,
72,
161,
true
],
[
"Release pnMarket 1.0.0",
"",
"cd9b621c",
"2026-07-11",
50,
5085,
0,
true
]
]
}
],
"readme": "# pnMarket\n\n  Современный GUI-аукцион для Minecraft-серверов Paper. \n  Несколько валют, уведомления о товарах, комиссии, наборы и полностью настраиваемый интерфейс.\n\n  \n  \n  \n\n  \n  \n  \n  \n\n  Возможности ·\n  Скриншоты ·\n  Команды ·\n  Настройка ·\n  Установка\n\n---\n\n## Возможности\n\n| Раздел | Возможности |\n| --- | --- |\n| Аукцион | Страницы, категории, сортировка, поиск, просмотр продавца и частичная покупка стака. |\n| Продажа | Обычные лоты, наборы предметов, автоматическая оценка `/ah sell auto` и перевыставление истёкших товаров. |\n| Уведомления | GUI-каталог всех предметов и интерактивные сообщения о подходящих активных лотах, найденных в том числе во время отсутствия игрока. |\n| Зачарования | Один профиль может требовать несколько совместимых чар нужного уровня на одном предмете. |\n| Зелья | Обычные, усиленные, длительные, взрывные и туманные зелья, а также стрелы со всеми эффектами. |\n| Валюты | Независимая настройка `/ah` и `/dah` через Vault, PlayerPoints или ExcellentEconomy. |\n| Цены | Полный и сокращённый формат чисел: `K`, `M`, `B`, `T`, `Q`. |\n| Комиссии | Отдельный процент за выставление и продажу, включая скидки для групп привилегий. |\n| Интерфейс | Контекстные переходы GUI, локализация предметов RU/EN, настраиваемые Base64-текстуры, lore и расположение слотов. |\n| Хранилище | SQLite без отдельного сервера, MySQL, MongoDB и Redis через общий router pnLibrary. |\n\n## Скриншоты\n\n  \n    \n      **Каталог предметов**  \n      \n\n![Каталог предметов pnMarket](img/pnMarket/notification-catalog.png)\n\n    \n    \n      **Выбор категории**  \n      \n\n![Категории уведомлений pnMarket](img/pnMarket/notification-categories.png)\n\n    \n  \n  \n    \n      **Управление уведомлениями**  \n      \n\n![Описание меню уведомлений pnMarket](img/pnMarket/notification-menu-lore.png)\n\n    \n    \n      **Описание категории**  \n      \n\n![Описание категории pnMarket](img/pnMarket/notification-category-lore.png)\n\n    \n  \n  \n    \n      **Редактор разметки**  \n      \n\n![Редактор разметки pnMarket](img/pnMarket/layout-editor.png)\n\n    \n  \n\n## Каталог уведомлений\n\n- Откройте каталог командой `/ah notify` или кнопкой «Избранное и уведомления».\n- Нажмите ЛКМ по предмету, чтобы получать сообщения обо всех новых лотах этого типа.\n- Нажмите ПКМ, чтобы выбрать обязательные зачарования и минимальные уровни.\n- Один материал может иметь отдельный профиль без требований и несколько независимых профилей с разными комбинациями зачарований.\n- В редакторе чар настройте условия и нажмите по предмету в верхней части, чтобы сохранить новый профиль.\n- Все выбранные чары должны одновременно находиться на одном продаваемом предмете.\n- Несовместимые зачарования нельзя объединить в один профиль.\n- Активные профили можно просмотреть и удалить в отдельном меню.\n- После входа плагин показывает только ещё активные лоты, появившиеся во время отсутствия. Наведите на сообщение для просмотра количества и цены; нажмите, чтобы открыть конкретный лот.\n- `Shift+ЛКМ` по предмету включает автопокупку одной единицы не дороже цены, показанной в каталоге. Подтверждение не требуется; для набора приобретается весь набор.\n- Если текущей цены нет, плагин попросит ввести предел в чат. `Shift+ПКМ` позволяет задать собственную максимальную цену вручную.\n- Собственные лоты намеренно не участвуют в уведомлениях и автопокупке; проверять покупку нужно со второго игрока.\n- Автопокупка работает и для офлайн-игроков. Купленные предметы сохраняются в выбранной БД и не выбрасываются в мир.\n- При входе плагин автоматически переносит в инвентарь всё, что помещается. Остаток доступен через `/ah delivery` или `/dah delivery`.\n- Существующий `favorites.yml` при первом запуске новой версии переносится в выбранное хранилище и далее больше не используется.\n\n### Звуки\n\n```yml\ngui:\n  open: { type: BLOCK_CHEST_OPEN, volume: 0.2, pitch: 1.1 }\n  click: { type: UI_BUTTON_CLICK, volume: 0.2, pitch: 1.0 }\n\naction:\n  favorite-found: { type: ENTITY_EXPERIENCE_ORB_PICKUP, volume: 0.8, pitch: 1.0 }\n  purchase: { type: ENTITY_PLAYER_LEVELUP, volume: 0.2, pitch: 1.25 }\n```\n\nВсе звуки интерфейса, действий, ошибок и Machine находятся в `sounds.yml`. `type` — имя значения `Sound` из Bukkit/Paper; `volume` и `pitch` принимают значения от `0` до `2`. Чтобы отключить отдельный звук, укажите `type: NONE`. Команда `/pnmarket reload` перечитывает файл.\n\n### Декорации GUI\n\nДекоративные предметы и их слоты можно полностью настроить для каждого окна, включая аукцион,\nпокупку, наборы, избранное, уведомления и доставку. Поддерживаются обычные материалы, головы\n`base64`, `custom-model-data`, свечение, имя и lore. Подробная схема и примеры находятся в\n[`docs/gui-decorations.md`](docs/gui-decorations.md).\n\n### Локализация предметов\n\n```yml\nlocalization:\n  locale: ru_ru # ru_ru или en_us\n```\n\nНазвания материалов, блоков, зачарований и зелий предоставляет встроенная pnLibrary.\nОбе локали входят в JAR, отдельные файлы скачивать на сервер не требуется.\nИзменение применяется командой `/pnmarket reload`.\n\n## Команды\n\n| Команда | Описание |\n| --- | --- |\n| `/ah` | Открыть обычный аукцион. |\n| `/dah` | Открыть донат-аукцион. |\n| `/ah sell <цена>` | Выставить предмет из основной руки. |\n| `/ah sell auto` | Рассчитать цену по похожим активным лотам. |\n| `/ah kit <цена> [название]` | Создать лот-набор из предметов основного инвентаря. |\n| `/ah notify` | Открыть каталог уведомлений. |\n| `/ah delivery` | Открыть персональное хранилище доставок автопокупки. |\n| `/ah search [название]` | Найти товар; без названия используется предмет в руке. |\n| `/ah show <игрок>` | Посмотреть активные товары игрока. |\n| `/pnmarket` | Показать информацию о плагине и обновлении. |\n| `/pnmarket reload` | Перезагрузить конфигурацию. |\n| `/pnmarket machine` | Открыть редактор разметки GUI. |\n\nДля донат-аукциона команды `sell`, `sell auto`, `kit`, `notify`, `delivery`, `search` и `show` аналогично доступны через `/dah`.\n\n| Право | Назначение |\n| --- | --- |\n| `pnmarket.admin` | Панель администратора, перезагрузка, Machine и уведомления об обновлении. |\n| `pnmarket.sell.auto` | Автоматическая оценка через `sell auto`. |\n\n## Настройка\n\n### Валюты\n\nОбычный и донат-аукцион включаются и настраиваются независимо.\n\n```yml\ncurrency:\n  default:\n    enabled: true\n    type: vault # vault, playerpoints или excellent\n    format: \"&a{amount}⛃\"\n  donate:\n    enabled: true\n    type: playerpoints\n    format: \"&d{amount} PP\"\n```\n\n`excellent.id` нужен только при `type: excellent`: это ID валюты, созданной в\nExcellentEconomy. Для Vault и PlayerPoints этот параметр не используется.\n\n```yml\ncurrency:\n  default:\n    enabled: true\n    type: excellent\n    format: \"&a{amount} монет\"\n    excellent:\n      id: coins\n```\n\n### Формат и ограничения цены\n\n```yml\nprice:\n  mode: short # short: 1M, full: 1000000\n  short:\n    decimals: 1\n    thousand: K\n    million: M\n    billion: B\n    trillion: T\n    quadrillion: Q\n  limits:\n    default: { min: 1, max: \"1M\" }\n    donate: { min: 1, max: \"1M\" }\n```\n\n### Сроки и лимиты лотов\n\n```yml\nsell:\n  limits:\n    default: 3\n    vip: 10\n  expiration:\n    default: 24h\n    groups:\n      default: 24h\n      vip: 48h\n      admin: 7d\n```\n\n### Комиссии\n\n```yml\ncommission:\n  enabled: true\n  groups:\n    default: { listing: 2.0, sale: 5.0 }\n    vip: { listing: 1.0, sale: 3.0 }\n    premium: { listing: 0.0, sale: 1.0 }\n```\n\n### Файлы\n\n```text\nplugins/pnMarket/\n├── config.yml\n├── gui.yml\n├── messages.yml\n├── sounds.yml\n└── market.db\n```\n\n### Хранилище\n\n```yml\nstorage:\n  type: sqlite # sqlite, mysql, mongo или redis\n  sqlite:\n    file: market.db\n  mysql:\n    url: \"\" # при заполнении имеет приоритет над host/port/database\n    host: localhost\n    port: 3306\n    database: minecraft\n    username: root\n    password: \"\"\n    pool-size: 10\n  mongo:\n    uri: mongodb://localhost:27017\n    database: minecraft\n    collection: auction\n  redis:\n    uri: redis://localhost:6379/0\n    namespace: pnmarket\n```\n\nВсе подсистемы pnMarket используют один публичный `DatabaseRouter` из pnLibrary.\nСмена `storage.type` требует полного перезапуска. Для Redis должна быть настроена\nперсистентность на самом Redis-сервере, если он используется как основное хранилище.\n\n## Установка\n\n1. Скачайте актуальный JAR со страницы [последнего релиза](https://github.com/pnFolder/pnMarket/releases/latest).\n2. Поместите JAR в папку `plugins/`.\n3. Установите выбранный плагин экономики и его зависимости: Vault, PlayerPoints или ExcellentEconomy.\n4. Запустите сервер и настройте `config.yml`, `gui.yml`, `messages.yml` и `sounds.yml`.\n5. Выполните полный перезапуск сервера. Не используйте PlugMan для первой установки или смены хранилища.\n\nПрофиль, скорость и транспорт переходов управляются pnLibrary и не выводятся в\nконфигурацию pnMarket. `left_to_right` идёт из левого верхнего угла в правый\nнижний, `right_to_left` — обратно. Размер шага вычисляется динамически, чтобы\nменю любого размера раскрылось примерно за восемь кадров. Для GUI обязателен ProtocolLib.\n\nТребования: Paper 1.16.5–1.21.x и Java 17 или новее.\n\n## Сборка\n\nДля этой версии нужен соседний клон `pnFolder/pnLibrary` на коммите\n`6053231cffd72fec870b72d6410b18f141741f51`: он подключается через `includeBuild('../pnLibrary')`.\nТекущая ветка `main` pnLibrary содержит другой API обновлений и несовместима с pnMarket 1.2.0.\nИспользуйте JDK 17–22 для запуска Gradle 8.8; готовый плагин рассчитан на Java 17+.\n\n```powershell\ngit clone https://github.com/pnFolder/pnLibrary.git ../pnLibrary\ngit -C ../pnLibrary checkout 6053231cffd72fec870b72d6410b18f141741f51\n./gradlew.bat --no-daemon test\n./gradlew.bat --no-daemon shadowJar\n```\n\nГотовый файл: `build/libs/pnMarket-1.2.0.jar`.\n\n## Поддержка\n\n- [Discord](https://discord.gg/rSxZAVW7uC)\n- [GitHub Issues](https://github.com/Dy6HiLa/pnMarket/issues)\n\n## Лицензия\n\n[MIT](LICENSE)"
},
{
"id": "pnRelics",
"kind": "Предметы",
"platform": "Paper",
"text": "Руны и особые предметы с бонусами из дополнительной руки.",
"docs": false,
"rel": [
{
"v": "1.1.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.1.2",
"items": [
[
"release: 1.1.3",
"",
"99ba55f4",
"2026-12-01",
0,
0,
0,
true
],
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"321a7898",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.1.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.\n- Команды реликвий определяют отправителя через указатели Adventure.",
"prev": "v1.1.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"fc7cda3c",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.1.2: pnLibrary 0.1.0-dev.7 (API 3)",
"",
"55c20eb6",
"2026-11-26",
3,
10,
1,
true
],
[
"RelicCommand: отправитель команды через указатели Adventure (API поколения 3)",
"",
"62d309b9",
"2026-11-26",
1,
3,
8,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7 (API поколения 3)",
"",
"f27591d7",
"2026-11-26",
2,
3,
7,
true
]
]
},
{
"v": "1.1.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.1.0",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"4af8a670",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.0.1",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"0c19071f",
"2026-11-21",
8,
53,
11,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-11-02",
"notes": "## Главное\n\n- Плагин работает на pnLibrary 0.0.1-dev.6: сам установит её при первом запуске, обновления, диагностика, метрики и удалённая политика идут через библиотеку.\n- Единый логгер: предупреждения и ошибки попадают в журнал и в отчёт диагностики.\n- При запуске и остановке в консоль выводится стартовая рамка pnLibrary.",
"prev": "v1.0.0",
"items": [
[
"Версия 1.0.1",
"",
"0f728fc8",
"2026-11-02",
3,
48,
1,
true
],
[
"CI: сборка на каждый push и PR",
"",
"d3aa75ad",
"2026-11-01",
1,
24,
0,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"f4fc0694",
"2026-11-01",
7,
114,
58,
true
],
[
"Исправить имя плагина в сообщении об остановке; минимальная pnLibrary dev.6",
"",
"227aa5fc",
"2026-11-01",
1,
2,
2,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"3624fa5c",
"2026-11-01",
9,
125,
15,
true
],
[
"Команда диагностики: /pn debug вместо удалённого /pndebug",
"",
"2c9cbe95",
"2026-11-01",
1,
1,
1,
true
],
[
"Консоль: блок запуска и остановки pnLibrary",
"",
"62bada72",
"2026-11-01",
2,
27,
14,
true
],
[
"Метрики: подключить fast-stats",
"",
"fb0630a9",
"2026-11-01",
1,
2,
1,
true
],
[
"Перевод на pnLibrary 0.0.1-dev.6: bootstrap, политика, метрики, обновления, диагностика",
"",
"b66dde2a",
"2026-11-01",
15,
551,
60,
true
],
[
"Update GitHub links for pnFolder",
"",
"a4724610",
"2026-09-01",
3,
3,
3,
true
],
[
"Add MIT license",
"",
"c38f5156",
"2026-08-07",
2,
25,
0,
true
],
[
"Remove tests from repository",
"",
"b3f565e8",
"2026-08-07",
3,
1,
111,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-08-07",
"notes": "",
"prev": "",
"items": [
[
"Release pnRelics 1.0.0",
"",
"7f2bdbe3",
"2026-08-07",
36,
2823,
0,
true
]
]
}
],
"readme": "# pnRelics\n\n`pnRelics` добавляет конфигурируемые руны и предметы для Paper 1.16.x–1.21.x.\n\nРуна может выглядеть как B64-голова или как любой Minecraft-материал. Её бонусы работают только тогда, когда руна находится в дополнительной руке — слоте щита и тотема. Кастомные предметы активируются в настроенных слотах рук или брони.\n\nТребуется Java 17 или новее. Для старого Paper 1.16.5, который блокирует запуск на Java 17 собственной проверкой, сервер запускается с аргументом `-DPaper.IgnoreJavaVersion=true`. Современные версии Paper запускаются на требуемой ими версии Java.\n\n## Команды\n\n| Команда | Назначение |\n| --- | --- |\n| `/pnrelic` | Показать подсказку. |\n| `/pnrelic list` | Открыть GUI всех настроенных рун и предметов. |\n| `/pnrelic give <игрок> <название> [количество]` | Выдать руну или предмет. |\n| `/pnrelic reload` | Перезагрузить конфигурацию и активные бонусы. |\n\nВсе команды требуют право `pnrelic.admin`.\n\n## Руны\n\nВ `runes.yml` внешний вид задаётся одним из двух способов:\n\n```yaml\nrunes:\n  flame:\n    base64: \"значение-текстуры\"\n    name: \"&cРуна пламени\"\n    effects:\n      strength: 2\n\n  stone:\n    material: PRISMARINE_CRYSTALS\n    name: \"&dКаменная руна\"\n    effects:\n      resistance: 1\n```\n\n## Предметы\n\nВ `items.yml` указываются материал, зачарования и слоты активации:\n\n```yaml\nitems:\n  guardian-helmet:\n    material: DIAMOND_HELMET\n    name: \"&bШлем хранителя\"\n    active-slots: [HELMET]\n    enchantments: {protection_environmental: 4, durability: 3}\n    attributes:\n      max_health: 4.0\n    effects:\n      night_vision: 1\n```\n\nПоддерживаемые слоты: `MAIN_HAND`, `OFF_HAND`, `HELMET`, `CHESTPLATE`, `LEGGINGS`, `BOOTS`.\n\nАтрибут в короткой записи использует обычное сложение. Для другого режима доступна полная запись:\n\n```yaml\nattributes:\n  movement_speed:\n    amount: 0.10\n    operation: ADD_SCALAR\n```\n\n## Флаги\n\n```yaml\nflags: true\n```\n\nСкрывает все доступные флаги предмета. Чтобы скрыть только выбранные:\n\n```yaml\nflags: [HIDE_ATTRIBUTES, HIDE_UNBREAKABLE]\n```\n\n## PNLibrary\n\nPNLibrary встраивается внутрь итогового JAR через Shadow и relocation. Плагин использует единый banner, цвета, GUI-анимацию, точечное обновление страниц и GitHub updater. Отдельно устанавливать PNLibrary на сервер не нужно.\n\n## Сборка\n\n```powershell\n./gradlew.bat clean test shadowJar\n```\n\nГотовый JAR создаётся в `build/libs/`.\n\n## Лицензия\n\nПроект распространяется по лицензии [MIT](LICENSE)."
},
{
"id": "pnRelog",
"kind": "PvP",
"platform": "Paper, Folia",
"text": "Метка боя и защита от выхода из боя.",
"docs": false,
"rel": [
{
"v": "1.1.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.1.2",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"bb328af0",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.1.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.8 (API 3): нужна новая библиотека; плагин не будет обновляться на старой.\n- Адреса плейсхолдеров `%pnrelog_player_<ник>_<ключ>%` сохранены. Ник с `_` пишется как `~5F`.",
"prev": "v1.1.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"287ebbf6",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.1.2: pnLibrary 0.1.0-dev.8 (API 3)",
"",
"c2a1a844",
"2026-11-26",
3,
10,
1,
true
],
[
"Вернул адреса player_<ник>_<ключ> и opponents_contains_<ник> на pnLibrary 0.1.0-dev.8 (bare-аргумент); составные ключи через точку",
"",
"61ebe49b",
"2026-11-26",
11,
496,
59,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7 (API поколения 3)",
"",
"663363d1",
"2026-11-26",
2,
5,
11,
true
]
]
},
{
"v": "1.1.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.1.0",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"f0e71f18",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.0.2",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"70089060",
"2026-11-21",
7,
48,
6,
true
]
]
},
{
"v": "1.0.2",
"date": "2026-11-02",
"notes": "## Главное\n\n- Плагин работает на pnLibrary 0.0.1-dev.6: сам установит её при первом запуске, обновления, диагностика, метрики и удалённая политика идут через библиотеку.\n- Единый логгер: предупреждения и ошибки попадают в журнал и в отчёт диагностики.\n- Плейсхолдеры зарегистрированы через pnLibrary.\n- При запуске и остановке в консоль выводится стартовая рамка pnLibrary.",
"prev": "v1.0.1",
"items": [
[
"Версия 1.0.2",
"",
"86d702b7",
"2026-11-02",
3,
49,
1,
true
],
[
"Плейсхолдеры через pnLibrary",
"",
"3beb9db2",
"2026-11-01",
4,
78,
53,
true
],
[
"CI: сборка на каждый push и PR",
"",
"3993e0bb",
"2026-11-01",
1,
24,
0,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"3ecf90d9",
"2026-11-01",
12,
166,
398,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"b784296a",
"2026-11-01",
6,
124,
16,
true
],
[
"Команда диагностики: /pn debug вместо удалённого /pndebug",
"",
"36e5dc47",
"2026-11-01",
1,
1,
1,
true
],
[
"Консоль: блок запуска и остановки pnLibrary",
"",
"05c4826f",
"2026-11-01",
2,
35,
11,
true
],
[
"Метрики: подключить fast-stats",
"",
"a68181d8",
"2026-11-01",
1,
2,
1,
true
],
[
"Подключить pnLibrary 0.0.1-dev.6: bootstrap, политика, диагностика, обновления, метрики, lifecycle",
"",
"a64812be",
"2026-11-01",
6,
196,
6,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-08-12",
"notes": "",
"prev": "v1.0.0",
"items": [
[
"release: prepare Java 21 and Java 25 builds",
"",
"dcca2038",
"2026-08-12",
7,
123,
15,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-08-12",
"notes": "",
"prev": "",
"items": [
[
"feat: initial pnRelog release",
"",
"cf885f8c",
"2026-08-12",
103,
7518,
0,
true
]
]
}
],
"readme": "# pnRelog\n\nDeveloper: `inventoryType`.\n\nСамостоятельный combat-tag и anti-relog плагин для Paper/Purpur/Folia.\nРеализация повторяет функциональный охват GreatCombat, но не копирует его исходную структуру или классы.\n\n## Возможности\n\n- Боевые связи между игроками с независимыми таймерами, merge/join/continue и статистикой урона.\n- Single-player combat через API и `/pnrelog tag <игрок> [секунды]`.\n- Наказание за quit/kick, reconnect grace, persistent penalty debt и circuit breaker массового дисконнекта.\n- Защита от телепортаций, элитр, команд и команд, направленных на игрока в бою.\n- Предметные cooldown/prevention rules для consume, кликов, block break, shield, resurrect, bow, projectile, hit, riptide и fishing.\n- 15 встроенных meta matchers, linked cooldowns, material cooldown и custom matchers через API.\n- BossBar, встроенный Bukkit scoreboard, TAB и SternalBoard providers.\n- Powerup providers для Bukkit, Essentials и CMI через API/reflection.\n- WorldGuard, Towny и Lands region hooks без обязательных зависимостей.\n- Плейсхолдеры `%pnrelog_*%` для PlaceholderAPI (через pnLibrary), actions, local audit JSONL и optional webhook.\n- Метрики bStats и FastStats подключает pnLibrary (bStats project id `33313`); отдельной настройки в `config.yml` нет.\n- Paper и Folia scheduler abstraction с entity/global scheduling.\n- Русская/английская локализация, Legacy/MiniMessage renderer.\n- Обновления проверяет pnLibrary (`/pn update`); репозиторий `pnFolder/pnRelog` не настраивается в config.yml.\n\n## Требования\n\n- Paper/Purpur/Folia 1.16.5+\n- Java 17+ для базового JAR.\n- Java 21 для `pnRelog-1.0.1-java21.jar`.\n- Java 25 для `pnRelog-1.0.1-java25.jar`.\n\nPlaceholderAPI, TAB, SternalBoard, Essentials, CMI, WorldGuard, Towny, Lands и LangHelper являются optional.\n\n## Установка Для Владельца Сервера\n\n1. Положите `pnRelog-1.0.1.jar` в папку `plugins/`.\n2. Запустите сервер один раз.\n3. Откройте `plugins/pnRelog/config.yml`.\n4. Измените только нужные значения и выполните `/pnrelog reload`.\n5. Если меняли зависимости или тип платформы, сделайте полный restart сервера.\n\nПосле запуска автоматически создаются:\n\n- `config.yml` - основные настройки.\n- `messages.yml` и `messages-en.yml` - русский и английский текст.\n- `examples.yml` - готовые рабочие сценарии с пояснениями.\n- `audit.jsonl` - локальная история решений anti-relog.\n- `penalties.yml` - долговые наказания, переживающие restart.\n\n`examples.yml` не применяется автоматически. Скопируйте нужный блок в `config.yml`, замените имена и выполните `/pnrelog reload`.\n\n## bStats\n\nМетрики bStats запускает pnLibrary от имени pnRelog (plugin id `33313`); отдельной настройки отключения в `config.yml` нет.\nОднако сервер принадлежит владельцу сервера: bStats сохраняет общий opt-out в `plugins/bStats/config.yml`, и pnRelog не обходит этот выбор.\n\nЭто ограничение платформы и корректное поведение bStats, а не настройка pnRelog.\n\n## Как Работает Бой\n\n1. Игрок A наносит подтверждённый урон игроку B.\n2. pnRelog вызывает `CombatPreStartEvent`, затем transition event (`Start`, `Join`, `Merge` или `Continue`).\n3. Если событие не отменено, A и B получают combat-link с таймером.\n4. Каждый следующий успешный удар обновляет только нужную пару.\n5. Команды, телепортации, элитры и предметы проверяются только пока есть активная связь.\n6. После истечения всех связей вызывается `CombatEndEvent` и очищаются интерфейсы.\n\nВажно: бой A-B и бой B-C имеют отдельные дедлайны. Удар по C не продлевает искусственно связь A-B.\n\n## Anti-Relog По Шагам\n\nПри выходе игрока pnRelog делает следующее:\n\n1. Сохраняет snapshot боя и причину disconnect.\n2. Вызывает `PlayerLeaveInCombatEvent` или `PlayerKickInCombatEvent`.\n3. На время `reconnect-grace-seconds` оставляет бой активным для остальных участников.\n4. При своевременном возврате отменяет наказание и продолжает бой.\n5. Если игрок не вернулся, вызывает cancellable `CombatEscapeEvent`.\n6. Применяет kill, broadcast и console/opponent commands из penalty-конфига.\n7. Если игрок офлайн, сохраняет наказание в `penalties.yml` и применяет его при следующем входе.\n\nМассовый disconnect открывает circuit breaker и подавляет наказания всей обнаруженной волны, чтобы падение прокси не убило игроков.\n\n## Готовые Настройки\n\n### Классический Anti-Relog\n\n```yaml\ncombat:\n  duration-seconds: 30\n\nlogout:\n  punish-quits: true\n  punish-kicks: true\n  reconnect-grace-seconds: 5\n  penalty:\n    kill: true\n    broadcast: true\n```\n\n### Мягкое Наказание\n\nИгрок не умирает, решение пишется в локальный audit и сервер выполняет команду:\n\n```yaml\nlogout:\n  penalty:\n    kill: false\n    broadcast: true\n    console-commands:\n      - \"warn {player} Выход во время боя\"\n```\n\nДоступные placeholders команд: `{player}`, `{uuid}`, `{opponent}`, `{opponent_uuid}`, `{damage_dealt}`, `{damage_taken}`.\n\n### Команды В Бою\n\n```yaml\nrestrictions:\n  commands:\n    enabled: true\n    mode: WHITELIST\n    entries:\n      - msg\n      - tell\n      - r\n      - reply\n    filter-tab-complete: true\n    targeting-prefixes:\n      - heal\n      - feed\n      - tpa\n```\n\n`WHITELIST` оставляет только безопасные команды. `targeting-prefixes` отдельно блокирует команды, применяемые к игроку, который находится в бою.\n\n### Предметы\n\nCooldown ограничивает повторное использование:\n\n```yaml\nitems:\n  cooldowns:\n    golden_apple:\n      enabled: true\n      name: \"Золотое яблоко\"\n      material: GOLDEN_APPLE\n      interactions: [CONSUME]\n      matchers: [MATERIAL]\n      duration-seconds: 30\n      material-cooldown: true\n      linked: []\n```\n\nPrevention полностью запрещает действие:\n\n```yaml\nitems:\n  preventions:\n    pearl:\n      enabled: true\n      name: \"Эндер-жемчуг\"\n      material: ENDER_PEARL\n      interactions: [RIGHT_CLICK_AIR, RIGHT_CLICK_BLOCK, PROJECTILE_LAUNCH]\n      matchers: [MATERIAL]\n      roles: [INTERACTED_ITEM]\n      material-cooldown: true\n```\n\nПоддерживаемые interactions: `CONSUME`, `RIGHT_CLICK_AIR`, `RIGHT_CLICK_BLOCK`, `LEFT_CLICK_AIR`, `LEFT_CLICK_BLOCK`, `BLOCK_BREAK`, `RESURRECT`, `BOW_SHOOT`, `PROJECTILE_LAUNCH`, `PLAYER_HIT_ENTITY`, `PLAYER_HIT_PLAYER`, `PROJECTILE_HIT_PLAYER`, `SHIELD_BLOCK`, `RIPTIDE`, `FISHING`.\n\nДля точной копии кастомного предмета возьмите его в main hand, выполните `/pnrelog copy` и вставьте результат в `item-base64`.\n\n### Actions\n\nActions работают по событиям и не требуют написания Java-кода:\n\n```yaml\nactions:\n  combat-start-attacker:\n    - \"[MESSAGE] &cВы начали бой с &f{0}\"\n    - \"[SOUND] ENTITY_PLAYER_ATTACK_STRONG;1;1\"\n    - \"[TITLE] &cБОЙ;Не выходите с сервера;5;30;5\"\n  combat-end:\n    - \"[MESSAGE] &aБой окончен\"\n```\n\nПоддерживаются `MESSAGE`, `ACTIONBAR`, `SOUND`, `TITLE`, `PLAYER`, `CONSOLE`, `BROADCAST_MESSAGE`, `BROADCAST_ACTIONBAR`, `BROADCAST_SOUND`, `BROADCAST_TITLE`, `REMOVE_ITEMS`, `BACK_ITEMS`.\n\nФормат параметров: `SOUND;громкость;тон`, `TITLE;заголовок;подзаголовок;fadeIn;stay;fadeOut`. Полный список событий и готовые блоки находятся в `examples.yml`.\n\n## PlaceholderAPI\n\nВключение внешних placeholders:\n\n```yaml\nuse-placeholderapi: true\n```\n\nВстроенные placeholders:\n\n- `%pnrelog_active%` - `true/false`.\n- `%pnrelog_time%` - оставшееся время в секундах.\n- `%pnrelog_time_formatted%` - форматированное время.\n- `%pnrelog_opponents%` - список противников.\n- `%pnrelog_opponent_count%` - количество противников.\n- `%pnrelog_damage_dealt%`, `%pnrelog_damage_taken%`.\n- `%pnrelog_hits_dealt%`, `%pnrelog_hits_taken%`.\n- `%pnrelog_last_attacker%`.\n- `%pnrelog_player_Steve_time%` - данные другого игрока (любой ключ выше; также `_opponents_contains_<ник>` и `_formatted`). Ник с `_` пишите как `~5F`: `Mr~5FX`.\n- `%pnrelog_opponents_contains_<ник>%`, `..._formatted` - есть ли ник среди ваших противников.\n\n## API Пример\n\nПолучить API из Bukkit ServicesManager и начать бой:\n\n```java\nRegisteredServiceProvider<PnRelogApi> registration = Bukkit.getServicesManager()\n        .getRegistration(PnRelogApi.class);\nPnRelogApi api = registration.getProvider();\n\napi.tag(attacker, target, Duration.ofSeconds(30), TagCause.API);\napi.grantLogoutPermit(player.getUniqueId(), Duration.ofSeconds(10), \"velocity-transfer\");\n```\n\nОтменить начало боя из другого плагина:\n\n```java\n@EventHandler\npublic void onCombatStart(CombatPreStartEvent event) {\n    if (event.getAttacker().getWorld().getName().equalsIgnoreCase(\"event-arena\")) {\n        event.setCancelled(true);\n    }\n}\n```\n\nОтменить наказание за disconnect:\n\n```java\n@EventHandler\npublic void onEscape(CombatEscapeEvent event) {\n    if (event.getDisconnectReason().contains(\"proxy\")) {\n        event.setCancelled(true);\n    }\n}\n```\n\n## Интеграции\n\n`regions.enabled: true` и `provider: AUTO` подключают WorldGuard, Towny или Lands, если соответствующий плагин установлен. Для собственной логики используйте `RegionApi.setPolicy(...)`.\n\n`powerups.provider: AUTO` выбирает CMI, Essentials или Bukkit. Внешний provider доступен через `PowerupApi`.\n\n`display.scoreboard.provider: AUTO` выбирает SternalBoard, TAB или встроенный Bukkit scoreboard.\n\n`updates.repository` отсутствует намеренно. Обновления проверяет pnLibrary (`/pn update`) в репозитории `pnFolder/pnRelog`.\n\n## Команды\n\n- `/pnrelog status [игрок]`\n- `/pnrelog stats`\n- `/pnrelog tag <игрок> [секунды]`\n- `/pnrelog tag <игрок1> <игрок2> [секунды]`\n- `/pnrelog clear <игрок|all>`\n- `/pnrelog permit <игрок> [секунды] [причина]`\n- `/pnrelog history <игрок> [лимит]`\n- `/pnrelog copy`\n- `/pnrelog reload`\n\nОбновления: `/pn update` (команда pnLibrary); диагностика: `/pn debug pnrelog`.\n\n## Audit И Webhook\n\nAudit нужен администратору для ответа на вопрос «почему игрок получил или не получил наказание».\nВ `audit.jsonl` записываются только служебные решения pnRelog:\n\n- `COMBAT_LINK_CREATED` и `COMBAT_ENDED`.\n- `ESCAPE_PENDING`, `ESCAPE_FORGIVEN`, `ESCAPE_EXEMPT`.\n- `ESCAPE_PUNISHED`, `ESCAPE_SUPPRESSED`, `CIRCUIT_OPENED`.\n- `LOGOUT_PERMIT_GRANTED` и `CONFIG_RELOADED`.\n\nКоманда `/pnrelog history <игрок> [лимит]` показывает последние записи конкретного игрока.\nФайл локальный и никуда не отправляется, пока webhook явно не включён:\n\n```yaml\naudit:\n  enabled: true\n  file: audit.jsonl\n  max-file-size-megabytes: 16\n  recent-records: 100\n  webhook:\n    enabled: false\n    url: \"https://discord.com/api/webhooks/CHANGE_ME\"\n```\n\nПри `webhook.enabled: true` наружу отправляются только наказание, exemption, suppression и circuit breaker. Обычные удары и содержимое инвентаря не отправляются.\n\n## API\n\nВсе публичные сервисы доступны через Bukkit `ServicesManager`:\n\n- `PnRelogApi`\n- `ItemControlApi`\n- `CombatDisplayApi`\n- `PowerupApi`\n- `RegionApi`\n- `ActionApi`\n- `PnScheduler`\n\nLifecycle events находятся в `ru.privatenull.pnrelog.api.event`:\n\n`CombatPreStartEvent`, `CombatStartEvent`, `CombatJoinEvent`, `CombatMergeEvent`, `CombatContinueEvent`, `CombatTickEvent`, `CombatEndEvent`, `PlayerLeaveInCombatEvent`, `PlayerKickInCombatEvent`, `CombatEscapeEvent`, `ItemControlEvent`, `RestrictionDeniedEvent`.\n\n## Сборка\n\n```powershell\n./gradlew.bat clean test shadowJar\n```\n\nИтоговый файл: `build/libs/pnRelog-1.0.1.jar`.\n\nСборка вариантов для Java 21 и Java 25:\n\n```powershell\n./gradlew.bat clean test releaseJar\n```\n\nВ `release/` создаются:\n\n- `pnRelog-1.0.1.jar` - базовый вариант с target Java 17.\n- `pnRelog-1.0.1-java21.jar` - вариант для Java 21.\n- `pnRelog-1.0.1-java25.jar` - вариант для Java 25.\n\nДля копирования готового JAR в `release/`:\n\n```powershell\n./gradlew.bat clean test releaseJar\n```\n\n## Лицензия\n\nMIT."
},
{
"id": "pnRtp",
"kind": "Телепорт",
"platform": "Paper",
"text": "Случайная телепортация игроков.",
"docs": false,
"rel": [
{
"v": "1.1.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.1.2",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"99fdf5aa",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.1.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека, на старой плагин не будет обновляться.",
"prev": "v1.1.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"38e05260",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.1.2: pnLibrary 0.1.0-dev.7",
"",
"87b11418",
"2026-11-26",
3,
8,
1,
true
],
[
"Адаптация под API pnLibrary dev.7: аудитории, ArgumentType, плейсхолдеры",
"",
"564c0e08",
"2026-11-26",
1,
2,
2,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: типы политики в api.remote.result, без channel/automaticDownload/support",
"",
"b6d6e750",
"2026-11-26",
2,
3,
8,
true
]
]
},
{
"v": "1.1.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.1.0",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"adedad7e",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.0.2",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"8715c392",
"2026-11-21",
8,
53,
11,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"4f12d8fb",
"2026-11-11",
2,
2,
2,
true
],
[
"Support link: https://discord.gg/jfjxY6Q57",
"",
"30f01c36",
"2026-11-11",
2,
2,
2,
true
],
[
"Revert to the repository state of 8 November 2026 (50058d6)",
"Restores the tree to 50058d6b3f770a5cbc396ed826dab6bd8c424344. History is kept, nothing is rewritten.",
"484e8236",
"2026-11-11",
6,
3,
36,
true
],
[
"Ссылка поддержки: https://discord.gg/wYgprUUMhm1.0.4",
"",
"7fc78821",
"2026-11-10",
4,
8,
3,
true
],
[
"Версия 1.0.3: новая ссылка поддержки",
"",
"c113bd57",
"2026-11-10",
2,
6,
1,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"af23eb15",
"2026-11-10",
2,
2,
2,
true
]
]
},
{
"v": "1.0.2",
"date": "2026-11-01",
"notes": "## Главное\n\n- Подключение к pnLibrary 0.0.1-dev.6: обновления, диагностика, метрики и единый журнал.",
"prev": "v1.0.1",
"items": [
[
"Релиз: ручной запуск сборки и публикации GitHub Release",
"",
"f73843cf",
"2026-11-01",
1,
40,
0,
true
],
[
"CI: сборка на каждый push и PR",
"",
"0999621c",
"2026-11-01",
1,
24,
0,
true
],
[
"Убрать build и .gradle из репозитория",
"",
"03d93f04",
"2026-11-01",
40,
5,
121,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"534ce60c",
"2026-11-01",
7,
145,
206,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"6b6e2fdf",
"2026-11-01",
4,
152,
17,
true
],
[
"Команда диагностики: /pn debug вместо удалённого /pndebug",
"",
"143595f6",
"2026-11-01",
1,
2,
2,
true
],
[
"Консоль: блок запуска и остановки pnLibrary",
"",
"86d34b3c",
"2026-11-01",
2,
34,
11,
true
],
[
"Метрики: подключить fast-stats",
"",
"3d3fc473",
"2026-11-01",
1,
2,
1,
true
],
[
"Метрики: подключить bStats",
"",
"8749afb7",
"2026-11-01",
1,
2,
0,
true
],
[
"Подключить pnLibrary 0.0.1-dev.6: bootstrap, политика, диагностика, обновления, lifecycle",
"",
"1e9f544f",
"2026-11-01",
11,
554,
0,
true
],
[
"Add Paper 1.16.5 compatibility",
"",
"5a98a181",
"2026-08-24",
5,
89,
91,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-07-09",
"notes": "",
"prev": "v1.0.0",
"items": [
[
"Release v1.0.1: RGB/hex colors, prefix, instant teleport, near player logic fix",
"",
"84b8cc1c",
"2026-07-09",
35,
91,
21,
true
],
[
"Add RGB/hex color support, configurable prefix, instant teleport",
"",
"c65eeace",
"2026-07-09",
3,
156,
30,
true
],
[
"Fix origin calculation for default and far to always use world spawn",
"",
"da5d62b5",
"2026-07-06",
1,
3,
1,
true
],
[
"Add random player targeting for near mode, min-players-near config, and coordinate placeholders",
"",
"92b4ff20",
"2026-07-06",
2,
43,
9,
true
],
[
"Change plugin name to pnRtp in plugin.yml",
"",
"ea2a3ecd",
"2026-07-06",
1,
1,
1,
true
],
[
"Fix IncompatibleClassChangeError on 1.21.1 by using Registry for Sound and Particle",
"",
"d83631d8",
"2026-07-06",
1,
24,
9,
true
],
[
"Use target-world for teleportation",
"",
"c19571ca",
"2026-07-06",
2,
11,
15,
true
],
[
"Replace long with default mode, add allowed-worlds, LuckPerms donation perms",
"",
"d275e528",
"2026-07-06",
5,
53,
15,
true
],
[
"Add effects, resetcd command, shared cooldown, bypass perm",
"",
"9609ed3e",
"2026-07-06",
4,
120,
7,
true
],
[
"Fix reload cooldown bypass and add specific mode and bypass permissions",
"",
"13cfabc2",
"2026-07-06",
35,
82,
14,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-07-06",
"notes": "",
"prev": "",
"items": [
[
"Add README.md",
"",
"d1bf44c8",
"2026-07-06",
1,
18,
0,
true
],
[
"Add modes (near, far, long) and title support",
"",
"c70dcf17",
"2026-07-06",
5,
73,
19,
true
],
[
"Initial commit of pnRtp plugin",
"",
"07011d40",
"2026-07-06",
8,
509,
0,
true
]
]
}
],
"readme": "# pnRtp\nПростой, но мощный плагин для рандомной телепортации игроков на серверах Minecraft.\n\n## Совместимость\n- Paper 1.16.5 и новее.\n- Java 8 или новее (с учётом требований выбранной версии Paper).\n\n## Особенности\n- **3 режима телепортации:** `/rtp near`, `/rtp default`, `/rtp far` с разными радиусами и независимой настройкой кулдауна.\n- **Поддержка Title и Subtitle:** Отправка заголовков на экран при успешной телепортации с настраиваемыми таймингами.\n- **Безопасность:** Проверка безопасной локации перед телепортацией (избегание воды, лавы, деревьев, и поддержка WorldBorder).\n- **Оптимизация:** Пошаговый поиск безопасной локации без выполнения сотен попыток за один тик.\n\n## Команды и права\n- `/rtp <near|default|far>` - Телепортироваться в случайное место (Права: `pnrtp.near`, `pnrtp.default`, `pnrtp.far`)\n- `/rtp reload` - Перезагрузить конфигурацию плагина (Право: `pnrtp.admin`)\n\n## Конфигурация (config.yml)\nВсе параметры гибко настраиваются в файле `config.yml`. Вы можете изменять радиус и кулдаун для каждого из режимов по отдельности, а также кастомизировать все сообщения.\n\n## Поддержка\nDiscord: https://discord.gg/rSxZAVW7uC"
},
{
"id": "pnSouls",
"kind": "Питомцы",
"platform": "Paper",
"text": "Души-спутники с коллекцией и призывом.",
"docs": false,
"rel": [
{
"v": "1.1.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.1.2",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"6ed8508e",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.1.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека, на старой плагин не будет обновляться.",
"prev": "v1.1.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"d7d5f613",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.1.2: pnLibrary 0.1.0-dev.7",
"",
"f9aeb38f",
"2026-11-26",
3,
8,
1,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: типы политики в api.remote.result, без channel/automaticDownload/support",
"",
"715f3952",
"2026-11-26",
2,
3,
8,
true
]
]
},
{
"v": "1.1.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.1.0",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"7abdee4e",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.0.2",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"06c7d3a7",
"2026-11-21",
7,
48,
6,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"21c280c8",
"2026-11-11",
1,
1,
1,
true
],
[
"Support link: https://discord.gg/jfjxY6Q57",
"",
"33e769d6",
"2026-11-11",
1,
1,
1,
true
],
[
"Revert to the repository state of 8 November 2026 (8b762d8)",
"Restores the tree to 8b762d80a79f7b690a360eac3b59225a70d72ef5. History is kept, nothing is rewritten.",
"3b3b4afe",
"2026-11-11",
4,
2,
30,
true
],
[
"Ссылка поддержки: https://discord.gg/wYgprUUMhm",
"",
"66670889",
"2026-11-10",
1,
1,
1,
true
]
]
},
{
"v": "1.0.2",
"date": "2026-11-10",
"notes": "## Главное\n\n- Обновлена ссылка на поддержку в Discord.",
"prev": "v1.0.1",
"items": [
[
"Версия 1.0.2: новая ссылка поддержки",
"",
"9d3e754e",
"2026-11-10",
2,
6,
1,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"24ca200f",
"2026-11-10",
1,
1,
1,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-11-01",
"notes": "Paper 1.16.5–26.x. Нужен pnLibrary 0.0.1-dev.6 или новее: если её нет, pnSouls скачает её сама.\n\n## Изменено\n\n- pnSouls переведён на отдельный плагин pnLibrary: обновления, метрики, диагностика и удалённая политика теперь идут через него.\n- Обновления: `/pn update`. Право `pnsouls.update` убрано, администраторам уведомление показывает pnLibrary.\n- Меню и цвета работают как раньше.",
"prev": "v1.0.0",
"items": [
[
"Релиз: ручной запуск сборки и публикации GitHub Release",
"",
"33529aef",
"2026-11-01",
1,
40,
0,
true
],
[
"CI: сборка на каждый push и PR",
"",
"3593521e",
"2026-11-01",
1,
24,
0,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"8acfe3d7",
"2026-11-01",
6,
68,
17,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"d8d56423",
"2026-11-01",
9,
80,
20,
true
],
[
"Метрики: подключить fast-stats",
"",
"9848bf63",
"2026-11-01",
1,
2,
1,
true
],
[
"Перевод на pnLibrary 0.0.1-dev.6: bootstrap, политика, метрики, диагностика, обновления",
"",
"5b02a942",
"2026-11-01",
19,
983,
55,
true
],
[
"Update GitHub links for pnFolder",
"",
"7cdd5107",
"2026-09-01",
4,
8,
8,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-08-09",
"notes": "",
"prev": "",
"items": [
[
"Release pnSouls 1.0.0",
"",
"4919f1ff",
"2026-08-09",
35,
2887,
0,
true
]
]
}
],
"readme": "# pnSouls\n\n`pnSouls` — Kotlin-плагин душ-спутников для Paper 1.16.5–1.21.x (Java 17).\n\nДуши полностью виртуальны: они не появляются в руках или инвентаре игрока. `/souls` открывает\nанимированную коллекцию, где принадлежащую игроку душу можно призвать кликом. Рядом появляется\nневидимый ArmorStand, у которого\nвидны только три настраиваемых элемента: голова, нагрудник и предмет в правой руке. Спутник\nследует справа от игрока с интерполяцией, прогнозом скорости, плавным поворотом и анимацией\nпарения. Между мирами и после больших телепортов позиция безопасно синхронизируется.\n\n## Как выглядят души\n\n  \n    \n\n![](img/pnSouls/soul-wanderer.png)\n\n **Душа Странника**\n    \n\n![](img/pnSouls/soul-harvester.png)\n\n **Душа Урожайника**\n    \n\n![](img/pnSouls/soul-phoenix.png)\n\n **Душа Феникса**\n  \n\n## Готовые души\n\n- `doubler` — с вероятностью 25% удваивает добычу с моба и даёт вечную сытость;\n- `experienced` — утраивает опыт с побеждённых существ;\n- `harvester` — ускоряет рост настроенных культур при каждом шаге.\n\nВсе параметры, предметы моделей, `custom-model-data`, lore, эффекты и способности находятся в\n`souls.yml`. Вероятности роста и математика движения — в `config.yml`.\n\n## Жизненный цикл\n\n- коллекция и активная душа хранятся в PDC игрока;\n- при выходе и смерти ArmorStand удаляется, при входе и возрождении создаётся снова;\n- состояние переживает перезапуск и аварийное выключение;\n- осиротевшие ArmorStand автоматически удаляются при запуске плагина.\n\n## Команды\n\n| Команда | Назначение |\n| --- | --- |\n| `/souls`, `/pnsouls list` | Открыть анимированную коллекцию душ |\n| `/pnsouls give <игрок> <душа>` | Добавить душу в коллекцию (`pnsouls.admin`) |\n| `/pnsouls take <игрок> <душа>` | Удалить душу из коллекции (`pnsouls.admin`) |\n| `/pnsouls reload` | Перезагрузить настройки (`pnsouls.admin`) |\n\n## Обновления\n\nОбновлениями управляет плагин pnLibrary (`/pn update`). Он сам проверяет новые версии pnSouls и ничего не заменяет на ходу: обновление применяется при перезапуске. Если pnLibrary нет на сервере, pnSouls скачает её при запуске.\n\nПолный текст первого релиза находится в [`RELEASE-1.0.0.md`](RELEASE-1.0.0.md).\n\n## Сборка\n\n```powershell\n./gradlew.bat clean test shadowJar\n```\n\nИтоговый JAR создаётся в `build/libs/pnSouls-1.0.0.jar`. Kotlin runtime и pnLibrary встраиваются\nв JAR и изолируются relocation, отдельно устанавливать pnLibrary на сервер не нужно."
},
{
"id": "pnTrades",
"kind": "Обмен",
"platform": "Paper, Purpur",
"text": "Безопасный обмен предметами между игроками.",
"docs": false,
"rel": [
{
"v": "1.1.3",
"date": "2026-12-01",
"notes": "- Подключение к pnLibrary 0.1.0-dev.10.",
"prev": "v1.1.2",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.10",
"",
"6f604f80",
"2026-12-01",
3,
9,
2,
true
]
]
},
{
"v": "1.1.2",
"date": "2026-11-28",
"notes": "- Переход на pnLibrary 0.1.0-dev.7 (API 3): нужна новая библиотека, на старой плагин не будет обновляться.",
"prev": "v1.1.1",
"items": [
[
"Подключение к pnLibrary 0.1.0-dev.9",
"",
"0c6d357f",
"2026-11-28",
1,
1,
1,
true
],
[
"Версия 1.1.2: pnLibrary 0.1.0-dev.7",
"",
"157497e9",
"2026-11-26",
3,
8,
1,
true
],
[
"Адаптация под pnLibrary 0.1.0-dev.7: типы политики в api.remote.result, без channel/automaticDownload/support",
"",
"39bb3b83",
"2026-11-26",
2,
3,
8,
true
]
]
},
{
"v": "1.1.1",
"date": "2026-11-21",
"notes": "- Исправлена проверка версии pnLibrary: со старой библиотекой плагин пишет понятное сообщение и не падает.",
"prev": "v1.1.0",
"items": [
[
"Проверка минимальной версии pnLibrary 0.1.0-dev.6",
"",
"eb29e123",
"2026-11-21",
4,
9,
2,
true
]
]
},
{
"v": "1.1.0",
"date": "2026-11-21",
"notes": "- Переход на pnLibrary 0.1.0-dev.6 (API 2): нужна новая библиотека.",
"prev": "v1.0.1",
"items": [
[
"Переход на pnLibrary 0.1.0-dev.6",
"",
"7702cd9a",
"2026-11-21",
7,
47,
5,
true
],
[
"Ссылка поддержки: discord.gg/rSxZAVW7uC",
"",
"21f2f095",
"2026-11-11",
1,
1,
1,
true
],
[
"Support link: https://discord.gg/jfjxY6Q57",
"",
"897b29c8",
"2026-11-11",
1,
1,
1,
true
],
[
"Revert to the repository state of 8 November 2026 (1ebd336)",
"Restores the tree to 1ebd33637c1e801b405051123826fc50844b4f4e. History is kept, nothing is rewritten.",
"7c54e50c",
"2026-11-11",
5,
2,
35,
true
],
[
"Ссылка поддержки: https://discord.gg/wYgprUUMhm1.0.3",
"",
"a6a61b75",
"2026-11-10",
3,
7,
2,
true
],
[
"Версия 1.0.2: новая ссылка поддержки",
"",
"a4b9163c",
"2026-11-10",
2,
6,
1,
true
],
[
"Поддержка: новая ссылка Discord",
"",
"10270ec3",
"2026-11-10",
1,
1,
1,
true
]
]
},
{
"v": "1.0.1",
"date": "2026-11-02",
"notes": "## Главное\n\n- Плагин работает на pnLibrary 0.0.1-dev.6: сам установит её при первом запуске, обновления, диагностика, метрики и удалённая политика идут через библиотеку.\n- Единый логгер: предупреждения и ошибки попадают в журнал и в отчёт диагностики.\n- Метрики и логирование через pnLibrary.",
"prev": "v1.0.0",
"items": [
[
"Версия 1.0.1",
"",
"1a09b40a",
"2026-11-02",
3,
48,
1,
true
],
[
"CI: сборка на каждый push и PR",
"",
"21a8528e",
"2026-11-01",
1,
24,
0,
true
],
[
"Использовать возможности pnLibrary: задачи, команды, кулдауны",
"",
"ff49696b",
"2026-11-01",
3,
18,
5,
true
],
[
"Логи: единый логгер модуля pnLibrary, исключения передаются целиком",
"",
"92b66a0c",
"2026-11-01",
5,
149,
13,
true
],
[
"Метрики: подключить fast-stats",
"",
"ce3cada4",
"2026-11-01",
1,
2,
1,
true
],
[
"Метрики: подключить bStats",
"",
"80c2abc9",
"2026-11-01",
1,
2,
0,
true
],
[
"Добавить .gitattributes (LF для gradlew и исходников)",
"",
"e3e2a920",
"2026-11-01",
1,
12,
0,
true
],
[
"Подключить pnLibrary 0.0.1-dev.6: bootstrap, политика, диагностика, обновления; убрать собственный UpdateChecker",
"",
"ad5d30c7",
"2026-11-01",
18,
534,
224,
true
],
[
"Update GitHub links for pnFolder",
"",
"da966c63",
"2026-09-01",
4,
7,
7,
true
],
[
"Add project documentation",
"",
"5a815c50",
"2026-07-12",
2,
96,
0,
true
]
]
},
{
"v": "1.0.0",
"date": "2026-07-12",
"notes": "",
"prev": "",
"items": [
[
"Initial pnTrades plugin",
"",
"2f32a2c7",
"2026-07-12",
20,
1007,
0,
true
]
]
}
],
"readme": "# pnTrades\n\nПлагин безопасного обмена предметами между игроками через GUI для Paper и Purpur 1.16.5+.\n\n[](https://github.com/pnFolder/pnTrades/releases/latest)\n[](LICENSE)\n\n## Возможности\n\n- Двусторонний обмен до 16 слотов с каждой стороны.\n- Кликабельные кнопки принятия и отказа в сообщении запроса.\n- Подтверждение обоих игроков; оно сбрасывается при изменении предметов.\n- Возврат предметов при закрытии GUI, выходе игрока или выключении сервера.\n- Настраиваемый интерфейс через `gui.yml`.\n- Проверка обновлений и политика запуска через pnLibrary (устанавливается автоматически).\n\n## Установка\n\n1. Скачайте `pnTrades-1.0.0.jar` из [релизов](https://github.com/pnFolder/pnTrades/releases/latest).\n2. Поместите JAR в папку `plugins` сервера.\n3. Перезапустите сервер.\n4. Настройте `plugins/pnTrades/config.yml` и `plugins/pnTrades/gui.yml` при необходимости.\n\nТребуется Java 17 или новее.\n\n## Команды\n\n| Команда | Описание |\n| --- | --- |\n| `/trade <игрок>` | Отправить предложение обмена. |\n| `/trade accept <игрок>` | Принять предложение. |\n| `/trade deny <игрок>` | Отклонить предложение. |\n\nАлиасы: `/trades`, `/обмен`.\n\n## Права\n\n| Право | Описание | По умолчанию |\n| --- | --- | --- |\n| `pntrades.use` | Использование обмена. | Все игроки |\n| `pntrades.admin` | Уведомления о новых версиях. | OP |\n\n## Настройка GUI\n\nКаждый элемент в `gui.yml` использует понятные поля:\n\n```yml\nbuttons:\n  self:\n    no:\n      name: '&aПодтвердить обмен'\n      material: LIME_WOOL\n      slot: 38\n      lore:\n        - '&7Нажмите, когда предложение готово.'\n```\n\n- `name` - название предмета.\n- `material` - Bukkit Material.\n- `slot` - слот кнопки в GUI.\n- `lore` - список строк описания.\n\n`title` поддерживает `{player}` для имени второго участника обмена. Цвета задаются через `&`.\n\n## Сборка\n\n```text\ngradlew build\n```\n\nСобранный JAR будет находиться в `build/libs`.\n\n## Лицензия\n\nПроект распространяется по [MIT License](LICENSE)."
}
];
