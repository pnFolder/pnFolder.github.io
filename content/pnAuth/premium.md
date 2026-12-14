---
id: premium
group: Вход
title: Вход по лицензии
lead: Игрок с купленным Minecraft входит без пароля. Включает он сам, и безопасно: режим выключится, если лицензия не подтвердится.
order: 60
---
:::flow done
- /premium | Игрок просит включить режим.
- /premium confirm | Подтверждает, что ник принадлежит ему.
- Перезаход | С лицензионного клиента в течение **10 минут**.
- Вход без пароля | Дальше — всегда по лицензии.
:::

:::mc Игрок включает режим
> /premium
::msg login/premium.yml messages.premium.warning
> /premium confirm
::msg login/premium.yml messages.premium.enabled
:::

::cfg login/premium.yml premium hl=premium.enabled,premium.first-login-within,premium.keep-uuid cap=настройки

:::good Если не зашёл вовремя
Не вошёл с лицензией за {k login/premium.yml premium.first-login-within} — режим выключается сам, и аккаунт не теряется. Игрок снова входит паролем.
:::

```pn-scheme
/premium -> /premium confirm
/premium confirm -> Перезаход
Перезаход -> Без пароля : лицензия есть
Перезаход -> Снова пароль : за 10m не зашёл
/premium: Игрок просит включить режим.
/premium confirm: Подтверждает, что ник его.
Без пароля: Дальше вход всегда по лицензии.
Снова пароль: Режим выключается сам, аккаунт не теряется.
```

Чтобы разрешить включать режим только с привязанным мессенджером, поставьте {k login/premium.yml premium.require-link}: true.

{k login/premium.yml premium.keep-uuid} оставляет прежний UUID, чтобы не пропали вещи и права. Работает только на Velocity: BungeeCord так не умеет.
