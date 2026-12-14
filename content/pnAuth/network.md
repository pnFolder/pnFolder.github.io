---
id: network
group: Серверы
title: Несколько прокси и Hub
lead: Один аккаунт — одна игровая сессия на всю сеть.
order: 110
---
Если у вас несколько прокси, им нужна общая база и общий режим сети.

::cfg config.yml network.cluster hl=network.cluster.mode,network.cluster.node-id,network.cluster.single-session cap=сеть

| Режим | Когда |
|---|---|
| `STANDALONE` | Один прокси. |
| `SHARED_DATABASE` | Несколько прокси с общей SQL-базой. |
| `HUB` | Центр pnAuth Hub, прокси подключаются к нему. |

```pn-draw
size 480 190
box 10 20 130 46 | Прокси 1 | blue | Принимает игроков и проверяет вход.
box 10 120 130 46 | Прокси 2 | blue | Второй прокси той же сети.
circle 260 94 46 | База | amber | Общая SQL-база: аккаунты и занятые ники.
arrow 140 43 216 82
arrow 140 143 216 106
arrow 306 94 360 94
box 362 70 108 48 | Игра | green | Один аккаунт играет только через один прокси.
```

## Одна сессия на аккаунт

При {k config.yml network.cluster.single-session} аккаунт может играть только через один прокси: пока он в игре, остальные его не пускают. Если прокси упал, ник освободится через {k config.yml network.cluster.session-timeout}. Второй прокси покажет такой экран:

:::mc Отказ входа | dc
# Соединение потеряно
::msg login/screen.yml messages.access.already-online
:::

:::good После /auth reload не должно быть ложных отказов
Игроки, которые уже в игре на этом прокси, при перезагрузке сразу считаются своими: плагин освобождает чужие остатки и записывает текущих игроков заново.
:::

## Серверы

::cfg config.yml servers hl=servers.auth,servers.backend cap="куда попадает игрок"
