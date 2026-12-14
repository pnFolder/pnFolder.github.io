---
id: screen
group: Вход
title: Экран входа и полоса
lead: Что видит игрок, пока не вошёл: сообщение в чате, крупный заголовок и полоса сверху.
order: 40
---
:::flow done
- Проверка | Плагин смотрит, есть ли аккаунт.
- Пароль | Новичок придумывает пароль, остальные вводят свой.
- Повтор | При регистрации пароль вводится ещё раз.
- Игра | Приветствие и переход на сервер.
:::

## Вид полосы

| style | Что показывает |
|---|---|
| `compact` | Задание и оставшееся время: «Придумайте пароль [90 сек.]». Подсказки сменяются каждые `rotate-every`. Так по умолчанию. |
| `stages` | Дорожка всех этапов входа. |

::cfg login/screen.yml interface.steps.bossbar hl=interface.steps.bossbar.style,interface.steps.bossbar.rotate-every cap=полоса

Посмотреть полосу, не выходя из игры: `/pnauth bar`. Фигуры: `/pnauth figures`.

## Этапы и фигуры

::cfg login/screen.yml interface.steps hl=interface.steps.enabled,interface.steps.figure,interface.steps.hurry-at,interface.steps.screen-title cap=этапы

## Окна на новых клиентах

На 1.21.6 и новее пароль можно вводить в окне. По умолчанию окна выключены, включаются настройкой `dialogs.enabled`. Остальные клиенты видят команды.

::cfg login/screen.yml interface.dialogs hl=interface.dialogs.enabled,interface.dialogs.fallback-to-commands cap=окна
