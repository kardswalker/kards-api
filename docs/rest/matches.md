# 对局与匹配

本模块包含匹配大厅（含人机对局）、开局同步、起手调度（Mulligan）、对局动作同步、重连检查与结算（含每日首胜）等已实测接口，以及取消匹配、观战与回放接口（参考整理）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：所有接口均需携带 `Authorization: JWT <jwt>`

---

## 检查对局断线重连状态

<ApiBadge method="GET" /> `/matches/v2/reconnect`

> 客户端进入主界面后调用，检查当前玩家是否存在进行中的未完结对局以便重连恢复。

### 响应结构 (`200 OK`)

- **无进行中对局**（实测确认）：直接返回 JSON `null`：

```json
null
```

- **存在可重连对局**：返回当前对局完整状态对象（具体字段待对局中抓包验证）。

---

## 获取对局结算数据

<ApiBadge method="GET" /> `/matches/v2/{match_id}/post`

> 对局结束后拉取本局的胜负、Elo 变化、主战国等级与经验增量、赛季星星及升级粉尘奖励等结算信息。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **请求体**：无

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `match_id` | `number` | 是 | 对局数字 ID |

### 响应结构 (`200 OK`)

```json
{
  "dust_for_level": 20,
  "faction": "germany",
  "is_double_xp": false,
  "k_factor": 80,
  "new_elo": 2040,
  "new_level": 8,
  "new_stars": 2,
  "new_xp": 8,
  "old_elo": 2000,
  "old_level": 7,
  "old_stars": 1,
  "old_xp": 23,
  "ranked_up": false,
  "season_wins": 2,
  "winner": true
}
```

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `winner` | `boolean` | 当前玩家是否获胜 |
| `faction` | `string` | 本局使用的主战国标识（小写，如 `"germany"`） |
| `old_elo` / `new_elo` | `number` | 结算前后 Elo 分数 |
| `k_factor` | `number` | Elo 计算使用的 K 系数 |
| `old_level` / `new_level` | `number` | 结算前后主战国等级 |
| `old_xp` / `new_xp` | `number` | 结算前后主战国经验值 |
| `is_double_xp` | `boolean` | 本局是否享受双倍经验加成 |
| `dust_for_level` | `number` | 因国家升级获得的粉尘奖励 |
| `old_stars` / `new_stars` | `number` | 结算前后天梯星星数 |
| `ranked_up` | `boolean` | 本局后是否晋级天梯段位（战败时可能省略） |
| `season_wins` | `number` | 当前赛季累计胜场数（战败时可能省略） |
| `gold_first_win_of_the_day` | `number`（可选） | **每日首胜金币奖励**（实测为 `20`，仅当日首胜时返回） |
| `new_gold` | `number`（可选） | 领取每日首胜后的最新金币余额 |

::: tip 战败精简响应
战败（`winner: false`）时，响应通常仅包含 `faction`、`is_double_xp`、`old_level`/`new_level`、`old_stars`/`new_stars`、`old_xp`/`new_xp` 与 `winner`，省略 Elo、升级粉尘与首胜字段。
:::

---

## 匹配大厅与对局流程（已实测）

以下核心匹配、单人/人机大厅、开局同步、起手调度（Mulligan）与对局动作同步接口均已通过线上对局抓包校验（取消匹配、观战与回放仍标注参考整理）。

### 匹配大厅

- <ApiBadge method="POST" /> `/lobbyplayers` — 加入匹配队列，成功返回 `201 Created` 纯文本 `OK`：
  ```json
  {
    "player_id": 10000001,
    "deck_id": 20000001,
    "extra_data": " validate_turn_switches:1 "
  }
  ```
- <ApiBadge method="POST" /> `/singleplayerlobby` — 创建单人/天梯人机对局大厅，成功返回 `201 Created` 纯文本 `OK`：
  ```json
  {
    "player_id": 10000001,
    "deck_id": 20000001,
    "extra_data": {
      "match_type": "battle",
      "validate_turn_switches": 1
    }
  }
  ```
- <ApiBadge method="DELETE" /> `/lobbyplayers` — 取消匹配 / 离开大厅队列（JSON 请求体含 `player_id`，参考整理）
- <ApiBadge method="DELETE" /> `/lobbyplayers/leave` — 取消匹配（查询参数变体：`?playerId={player_id}`，参考整理）

### 对局生命周期 (`/matches/v2/`)

- <ApiBadge method="GET" /> `/matches/v2/` — 轮询匹配结果：仍在排队时返回 `null`；匹配成功后返回 `200 OK` `{ "match_and_starting_data": { "match": {...}, "starting_data": {...} } }`：
  - `match` 含 `match_id`、`match_type`（如 `"battle"`）、`action_side`、`actions_url`、`match_url`、`current_turn`、`current_action_id`、`player_id_left`/`right`、`player_status_left`/`right`、`status` 等。
  - `starting_data` 含 `is_ai_match`、`starting_side`、`deck_left`/`right`、`starting_hand_left`/`right`、`location_card_left`/`right`、`card_back_left`/`right`、`equipment_left`/`right` 与双方呼号/标签。
- <ApiBadge method="GET" /> `/matches/v2/{match_id}` — 查询对局状态，实测 `200 OK` 返回纯文本 `running`。
- <ApiBadge method="PUT" /> `/matches/v2/{match_id}` — 场景加载握手与结束对局：
  - 加载完成握手：`{ "action": "lvl-loaded" }` → `200 OK` `{ "otherPlayerReady": 1 }`
  - 结束对局：`{ "a": "<encrypted_packet>" }`（加密后的 `end-match` 指令）→ `200 OK` 纯文本 `OK`
- <ApiBadge method="POST" /> `/matches/v2/{match_id}/mulligan` — 提交起手调度（Mulligan）选择（请求体含 `discarded_card_ids` 与 `cards` 列表），返回 `201 Created` `{ "deck": [...], "replacement_cards": [...] }`。
- <ApiBadge method="GET" /> `/matches/v2/{match_id}/mulligan/left` — 查询左侧玩家调度结果（返回 `{ "deck": [...], "replacement_cards": [...] }`）。
- <ApiBadge method="GET" /> `/matches/v2/{match_id}/mulligan/right` — 查询右侧玩家调度结果（返回 `{ "deck": [...], "replacement_cards": [...] }`）。
- <ApiBadge method="POST" /> `/matches/v2/{match_id}/actions` — 上报本地出牌/攻击/结束回合动作，请求体为 `{ "a": "<encrypted_action_packet>" }`，返回 `201 Created` 纯文本 `OK`。
- <ApiBadge method="PUT" /> `/matches/v2/{match_id}/actions` — 轮询对手新增动作：
  - 请求体：`{ "min_action_id": 1, "opponent_id": 10000002, "time_since_opponent_ping": 0 }`
  - 响应 (`200 OK`)：`{ "match": { "player_status_left": "...", "player_status_right": "...", "status": "running" }, "actions"?: string[] }`（存在新动作时返回加密动作串数组 `actions`）。

---

## 观战对局（参考整理）

<ApiBadge method="PUT" /> `/matches/v2/spectate`  
<ApiBadge method="POST" /> `/matches/v2/spectate`

> 观战指定好友或玩家当前正在进行的对局。初始请求携带 `only_info: false`、`match_id: -1`；进入对局后携带 `only_info: true`、`match_id` 与下一个 `action_id` 轮询增量动作。

```json
{
  "player_to_spectate_id": 10000002,
  "only_info": false,
  "match_id": -1,
  "action_id": 0
}
```

成功时返回与重连相同的 `MatchReconnect` 快照；若目标玩家尚未进入对局，则返回 `{}`。

---

## 对局回放（参考整理）

<ApiBadge method="PUT" /> `/matches/v2/replay`

> 按指定视角加载已完结对局的完整回放数据。

```json
{
  "match_id": 10000001,
  "pov_side": "left"
}
```

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `match_id` | `number` | 是 | 目标对局 ID |
| `pov_side` | `string` | 是 | 观战视角：`"left"` 或 `"right"` |

返回已完结状态的 `MatchReconnect` 快照（含 `match.action_side`、`match.match_url` 与 `match.actions_url`）。
