---
id: session
group: Вход
title: Вход по IP (без пароля)
lead: Игрок вышел и зашёл снова с того же адреса и того же клиента — пароль не нужен.
order: 50
---
:::flow done
- Вход паролем | Игрок один раз входит, как обычно.
- Выход | Сервер запоминает адрес и клиента.
- Возвращение | В течение **1 часа** (`lifetime`), тот же IP и клиент.
- Сразу в игру | Без пароля. Иначе — обычный вход.
:::

:::mc Что видит игрок при возвращении
::msg login/session.yml messages.session.restored
:::

По умолчанию режим выключен ({k login/session.yml session.enabled}: false). Включите его и решите, сможет ли игрок управлять им сам.

::cfg login/session.yml session hl=session.enabled,session.lifetime,session.player-choice cap=основное

:::tip Игрок управляет сам
При {k login/session.yml session.player-choice}: true игрок командой `/auth session on` или `off` включает и выключает вход по IP для себя. {k login/session.yml session.default-on} решает, что у тех, кто ещё не выбирал.
:::

## Когда пароль не спросят

```pn-timeline
вопрос: Прошло после выхода
до: 120
единица: мин
0..60 | Вход без пароля | green | Тот же IP и тот же клиент.
60.. | Нужен пароль | red | Сессия истекла.
```

```pn-build
флаг on | Вход по IP включён | true
флаг ip | Тот же IP | true
флаг client | Тот же клиент | true
флаг time | Прошло меньше 1h | true
---
если !on: &eРежим выключен: нужен пароль
если !ip: &eДругой адрес: нужен пароль
если !client: @login/session.yml messages.session.client-changed
если !time: &eСессия истекла: нужен пароль
если on и ip и client и time: @login/session.yml messages.session.restored
```

## Проверка клиента

Одного IP мало: у многих игроков адрес общий. Поэтому дополнительно сравнивается клиент: версия игры, название клиента, язык, дальность прорисовки, ведущая рука, слои скина и адрес подключения.

::cfg login/session.yml session.client hl=session.client.allowed-differences cap="что сравнивается"

Если что-то не совпало, игрок увидит:

:::mc Клиент изменился
::msg login/session.yml messages.session.client-changed
:::

:::warn Честно о защите
Это не защитит от того, кто нарочно копирует чужие настройки клиента. Для надёжности включайте вместе с привязкой мессенджера или 2FA.
:::

Адреса из {k login/session.yml session.ignore-ips} всегда требуют пароль. По умолчанию это `127.0.0.0/8`: прокси без передачи IP, где у всех игроков один адрес.
