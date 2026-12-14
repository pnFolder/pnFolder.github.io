---
id: messengers
group: Защита
title: Telegram, VK и Discord
lead: Игрок привязывает мессенджер командой /link. Дальше вход можно подтверждать прямо из бота.
order: 80
---
:::flow done
- /link | В игре игрок получает код или ссылку.
- Бот | Игрок отправляет код боту.
- Привязано | Аккаунт защищён: вход подтверждается в боте.
:::

## Подтверждение входа

Когда кто-то входит в аккаунт с привязкой, бот присылает запрос. Это настоящий текст и настоящие кнопки из `messengers/telegram.yml`:

::tg messengers/telegram.yml messages.login-request btn=buttons.approve,buttons.deny

Пока бот ждёт ответа, игрок видит в игре:

:::mc Ожидание подтверждения
::msg messengers/common.yml messages.verification.still-waiting v=service=Telegram
:::

Если нажать «Это я», игрок получает:

:::mc Подтверждено
::msg messengers/common.yml messages.verification.approved
:::

Если нажать «Не я» — вход отклоняется, а игрок видит причину. Выгнать его можно настройкой {k login/password.yml login.kick.on-denied}.

:::mc Отклонено
::msg messengers/common.yml messages.verification.denied
:::

## Пройдите сами

```pn-sim
= Вход с привязкой
&7Кто-то вошёл в аккаунт, бот спрашивает: это вы?
> Это я => Подтверждено
> Не я => Отклонено
= Подтверждено
@messengers/common.yml messages.verification.approved
= Отклонено
@messengers/common.yml messages.verification.denied
```

## Общие настройки привязки

::cfg messengers/common.yml link hl=link.remind,link.required-on-servers,link.required-methods cap=привязка

:::tip Закрыть сервер без привязки
Впишите сервер в {k messengers/common.yml link.required-on-servers}, и игрока без привязки туда не пустят. Не указывайте серверы из `config.yml → servers`, только те, куда игроков отправляют другие плагины.
:::

Где игрок может отвязать мессенджер, настраивается для каждого отдельно: `game` — командой `/link remove`, `bot` — кнопкой в боте. Пусто — только администратор: `/pnauth unlink <ник> <мессенджер>`.

Сами боты (токены, тексты, кнопки) настраиваются в `messengers/telegram.yml`, `vk.yml` и `discord.yml`.

:::warn Боты и прокси
Если с вашего сервера Telegram или Discord недоступны, задайте исходящий прокси в {k config.yml network.proxy.address} и выберите, какие сервисы через него идут.
:::
