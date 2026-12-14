---
id: password
group: Вход
title: Вход по паролю
lead: Основной способ: игрок регистрируется один раз и дальше входит паролем.
order: 30
---
## Как это видит игрок

Новичку плагин объясняет, что делать, и подсказывает команду. Это настоящие тексты из `login/screen.yml`:

:::mc Первый заход
::msg login/screen.yml messages.prompt.unregistered
::msg login/screen.yml messages.prompt.how-command-register
> /register ************ ************
::msg login/screen.yml messages.prompt.authenticated
! Наведите на строку с подсказкой: у некоторых есть всплывающий текст, как в игре.
:::

:::mc Возвращение
::msg login/screen.yml messages.prompt.unauthenticated
> /login ************
::msg login/screen.yml messages.prompt.authenticated
:::

Если включить окна, на клиентах 1.21.6 и новее вместо команд откроется поле для пароля. А если включено {k login/password.yml login.password-in-chat}, пароль можно просто написать в чат, его никто не увидит:

:::mc Пароль в чат
::msg login/screen.yml messages.prompt.how-chat-register
> мойпароль
::msg login/screen.yml messages.prompt.repeat-password
> мойпароль
::msg login/screen.yml messages.prompt.authenticated
:::

## Время и кик

::cfg login/password.yml login hl=login.timeout,login.password-in-chat cap="время на вход"

Не успел за {k login/password.yml login.timeout} — кик. Когда кикать раньше, решает раздел {k login/password.yml login.kick}.

```pn-timeline
вопрос: Игрок не вводит пароль
до: 240
единица: с
0..180 | Можно войти | green | Напоминание приходит каждые 10s.
180.. | Кик | red | Время на вход вышло.
```

## Что нельзя до входа

::cfg login/password.yml before-login hl=before-login.block-chat,before-login.block-movement cap=запреты

## Команды

| Команда | Что делает |
|---|---|
| `/register` | Создаёт аккаунт. |
| `/login` | Вход. |
| `/changepassword` | Смена пароля. |
| `/logout` | Выход из аккаунта. |
| `/unregister` | Удаление аккаунта. |

У каждой команды есть свои другие имена ({k login/password.yml commands.login.aliases}), пауза ({k login/password.yml commands.login.cooldown}) и доступ ({k login/password.yml commands.login.access}):

::cfg login/password.yml commands.login cap="настройки одной команды"

## Выход из аккаунта

После `/logout` игрока отключает, и он видит такой экран:

:::mc Отключение | dc
# Соединение потеряно
::msg login/password.yml messages.logout.disconnect
:::
