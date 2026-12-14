---
id: totp
group: Вход
title: 2FA — код из приложения
lead: Второй шаг входа: шестизначный код из приложения-аутентификатора.
order: 70
---
Игрок включает 2FA командой `/totp`, сканирует код в приложении и подтверждает его в течение {k login/2fa.yml totp.setup-time}. Ему выдаются одноразовые запасные коды на случай потери телефона.

:::mc Вход с 2FA
::msg login/2fa.yml messages.prompt.totp-pending
> /totp verify 482 913
::msg login/2fa.yml messages.prompt.totp-pending
! Если код неверный, игрок увидит сообщение ниже.
::msg login/2fa.yml messages.result.totp-invalid
:::

::cfg login/2fa.yml totp hl=totp.enabled,totp.max-attempts,totp.lockout,totp.recovery-codes cap=2FA

:::tip Защита от подбора
После {k login/2fa.yml totp.max-attempts} неверных кодов подряд ввод закрывается на {k login/2fa.yml totp.lockout}.
:::

```pn-totp
Minecraft Server
```

```pn-attempts
что: код
попыток: 3
блокировка: 60
```

## Предложить защиту после регистрации

Сразу после регистрации можно предложить игроку подключить Telegram, Discord, VK или 2FA. Над хотбаром показывается полоса с оставшимся временем.

::cfg login/2fa.yml totp.offer hl=totp.offer.mode,totp.offer.methods cap=предложение

По умолчанию предложение выключено: `mode: 'off'`. Значение `register` спросит игрока сразу после регистрации.
