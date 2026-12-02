# 竞技场

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：所有接口均需携带 `Authorization: JWT <jwt>`

---

## 获取竞技场全局配置与奖励表（已实测）

<ApiBadge method="GET" /> `/draft/`

> 获取竞技场入场金币费用及 0–7 胜各档位的奖励规则表（对应 `GET /` 中的 `endpoints.draft`）。

### 响应结构 (`200 OK`)

```json
{
  "cost": 150,
  "rewards": [
    { "gold_max": 0, "gold_min": 0, "packs": 1, "random": 1, "wins": 0 },
    { "gold_max": 0, "gold_min": 0, "packs": 1, "random": 1, "wins": 1 },
    { "gold_max": 2, "gold_min": 2, "packs": 1, "random": 1, "wins": 2 },
    { "gold_max": 4, "gold_min": 4, "packs": 1, "random": 1, "wins": 3 },
    { "gold_max": 6, "gold_min": 6, "packs": 1, "random": 1, "wins": 4 },
    { "gold_max": 9, "gold_min": 9, "packs": 1, "random": 1, "wins": 5 },
    { "gold_max": 15, "gold_min": 15, "packs": 1, "random": 1, "wins": 6 },
    { "gold_max": 18, "gold_min": 18, "packs": 1, "random": 2, "wins": 7 }
  ]
}
```

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `cost` | `number` | 报名一轮竞技场的金币费用（实测为 `150`） |
| `rewards` | `DraftRewardTier[]` | 按胜场数 `wins`（`0`–`7`）划分的奖励档位表，含 `gold_min`/`gold_max`、`packs`（卡包数）与 `random`（随机额外奖励件数） |

---

## 获取玩家竞技场状态（已实测）

<ApiBadge method="GET" /> `/draft/{player_id}`

> 查询指定玩家当前的竞技场轮次状态、胜负场次与已选卡牌进度（对应 `GET /` 中的 `endpoints.my_draft`）。

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | 是 | 玩家档案数字 ID |

### 响应结构 (`200 OK`)

以下为未开启竞技场轮次时的实测响应：

```json
{
  "cards": {
    "card_count": 0,
    "total_cards": 40
  },
  "losses": 0,
  "status": "none",
  "wins": 0
}
```

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `status` | `string` | 当前竞技场状态（未参与时为 `"none"`；进行中常见为 `"drafting"`、`"active"`、`"reward"`） |
| `wins` | `number` | 当前轮次累计胜场数 |
| `losses` | `number` | 当前轮次累计负场数 |
| `cards.card_count` | `number` | 当前已选卡牌数量 |
| `cards.total_cards` | `number` | 本轮竞技场总选牌数（实测为 `40`） |

---

## 其余竞技场路由（参考整理）

::: info 参考逆向服务端整理
竞技场入口路由已在登录后 `GET /` 的 `endpoints.draft`（`/draft/`）与 `endpoints.my_draft`（`/draft/<player_id>`）中得到确认；下表其余写入/选牌接口整理自 `comet` 与 `fyserver` 逆向服务端源码，具体载荷尚待进一步抓包校验。
:::

| 方法 | 路径 | 说明 |
| :--- | :--- | :--- |
| <ApiBadge method="POST" /> | `/draft/{player_id}` | 报名开启新一轮竞技场（消耗入场券或金币） |
| <ApiBadge method="DELETE" /> | `/draft/{player_id}` | 放弃当前竞技场并领取结算奖励 |
| <ApiBadge method="GET" /> | `/draft/{player_id}/deck` | 获取当前竞技场卡组（主盟国与卡牌列表） |
| <ApiBadge method="POST" /> | `/draft/{player_id}/deck/create` | 选牌阶段（选择阵营 / 单卡三选一） |
