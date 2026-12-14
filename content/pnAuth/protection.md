---
id: protection
group: Защита
title: Пароли, капча и лимиты
lead: Что не даст поставить слабый пароль, зарегистрировать сотню ботов и подобрать вход.
order: 90
---
## Требования к паролю

| Проверка | Настройка |
|---|---|
| Длина | {k protection/passwords.yml password.min-length} {k protection/passwords.yml password.max-length} |
| Не ник игрока | {k protection/passwords.yml password.forbid-username} |
| Не частый пароль | {k protection/passwords.yml password.forbid-common} |
| Нужные цифры и буквы | {k protection/passwords.yml password.min-digits} {k protection/passwords.yml password.min-letters} |
| Не из утёкших | {k protection/passwords.yml password.leaks.check-on-register} |

:::good Утёкшие пароли без утечки
Проверка по базе Have I Been Pwned отправляет наружу только 5 символов хеша. Сам пароль сервер не покидает. Если сайт недоступен, пароль просто пропускается.
:::

::cfg protection/passwords.yml password.leaks cap="проверка утечек"

## Проверьте пароль

```pn-password
min: 8
max: 64
ник: Steve
```

## Подбор пароля

```pn-attempts
что: пароль
попыток: 5
блокировка: 60
```

## Ник

Правило ника задаёт регулярное выражение.

::nick-test

::cfg protection/accounts.yml nickname hl=nickname.require-original-case cap=ники

## Аккаунты на один IP

::cfg protection/accounts.yml accounts-per-ip hl=accounts-per-ip.max-online,accounts-per-ip.max-registered cap=лимиты

Если лимит исчерпан, игрок увидит:

:::mc Отказ | dc
# Соединение потеряно
::msg protection/accounts.yml messages.access.ip-online-limit
:::

Администраторы с правом `pnauth.admin.alerts` получают сообщения о мультиаккаунтах. Выключить себе: `/pnauth alerts`. Посмотреть адрес: `/pnauth ip <адрес>`.

## Пауза перед перезаходом

::cfg protection/accounts.yml rejoin-delay cap="замедляет подбор"

## Капча

Перед паролем можно показывать задание: картинку на карте в руке (боту труднее всего) или рисунок в чате. Выключена по умолчанию.

::cfg protection/captcha.yml captcha.protection cap="блокировка за ошибки"

Снять блокировку: `/auth unlock <ник или IP>`, список: `/auth unlock`.
