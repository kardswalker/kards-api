# 数据模型

本页用于集中定义多个接口共用的公共对象、枚举与核心领域模型。

## 模型描述约定

- 使用 **TypeScript 接口** 风格展示字段类型，便于前后端与脚本开发者直观理解。
- 可选字段使用 `field?: type` 标注，允许为 `null` 的字段使用 `type | null` 标注。
- 未最终确认的字段会明确标注 `TBD`。

## 已收录模型

### 客户端启动配置 (`ClientConfig`)

由 [`GET /config`](/rest/system) 返回的全局启动配置对象。

```ts
export interface ClientConfig {
  forgot_password_url: string
  xserver_closed?: string
  xserver_closed_header?: string
  [key: string]: unknown
}
```

### 根路由服务发现 (`RootDiscoveryResponse`)

由 [`GET /`](/rest/system#获取根路由与服务发现) 返回的全局服务发现与后端状态对象。

```ts
export interface BuildInfo {
  build_timestamp: string
  commit_hash: string
  version: string
}

export interface EndpointsMap {
  campaign?: string
  'campaign.abort_victory'?: string
  'campaign.reset'?: string
  'campaign.strategy'?: string
  'campaign.upgrade'?: string
  'campaign.victory'?: string
  draft: string
  email: string
  lobbyplayers: string
  matches: string
  matches2: string
  my_draft: string | null
  my_items: string | null
  my_player: string | null
  players: string
  purchase: string
  root: string
  session: string
  store: string
  tourneys: string
  transactions: string
  view_offers: string
  [key: string]: string | null | undefined
}

export interface HostInfo {
  container_name: string
  docker_image: string
  host_address: string
  host_name: string
  instance_id: string
}

export interface RootDiscoveryResponse {
  build_info: BuildInfo
  current_user: JwtPayload | null
  endpoints: EndpointsMap
  host_info: HostInfo
  server_time: string
  service_name: string
  tenant_name: string
  tier_name: string
}
```

### 会话登录请求与平台信息 (`SessionLoginRequest` / `PlatformInfo`)

用于 [`POST /session`](/rest/auth) 的请求体及内部序列化的 `platform_info` 对象。

```ts
export interface PlatformInfo {
  device_profile: string
  cpu_vendor: string
  cpu_brand: string
  gpu_brand: string
  num_cores_physical: number
  num_cores_logical: number
  physical_memory_gb: number
  hash: string
  locale: string
}

export interface SessionLoginRequest {
  provider: string
  provider_details?: Record<string, unknown>
  client_type: string
  build: string
  platform_type: string
  app_guid: string
  version: string
  platform_info: string
  platform_version: string
  account_linking?: string
  language?: string
  automatic_account_creation?: boolean
  username: string
  password: string
}
```

### JWT Payload (`JwtPayload`)

[`POST /session`](/rest/auth) 返回的 RS256 JWT 解码后的声明结构（`exp - iat = 86400`）。

```ts
export interface JwtPayload {
  user_name: string
  user_id: number
  identity_id: number
  provider: string
  external_id: string
  payment: string
  roles: string[]
  iat: number
  exp: number
  jti: string
  iss: string
  tier: string
  language: string
  client_id: number
  player_id: number
}
```

### 登录会话响应 (`SessionResponse`)

由 [`POST /session`](/rest/auth) 返回的完整会话与玩家初始档案对象。

```ts
export interface BlacklistedCard {
  card_type: string
  end_date: string
}

export interface NewPlayerLoginReward {
  day: number
  reset: string
  seconds: number
}

export interface KnockoutTourney {
  id: number
  name: string
  start_date?: string
  end_date: string
  rules_json_str: string
}

export interface MiniSitNGo {
  id: number
  name: string
  end_date: string
  hasWon: boolean
  rules_json_str: string
}

export interface SessionResponse {
  '8_day_rewards': Record<string, { data: Record<string, unknown>; qty: number }>
  achievements_url: string
  all_knockout_tourneys?: KnockoutTourney[]
  britain_level: number
  britain_level_claimed: number
  britain_xp: number
  cards_blacklist: BlacklistedCard[]
  claimable_crate_level: number
  client_id: number
  currency: string
  current_knockout_tourney?: KnockoutTourney | null
  current_mini_sit_n_go?: MiniSitNGo | null
  dailymissions_url: string
  decks?: { headers: DeckSummary[] }
  decks_url: string
  diamonds: number
  double_xp_end_date: string
  draft_admissions: number
  dust: number
  email: string | null
  email_reward_received: boolean
  email_verified: boolean
  germany_level: number
  germany_level_claimed: number
  germany_xp: number
  gold: number
  has_been_officer: boolean
  heartbeat_url: string
  is_officer: boolean
  is_online: boolean
  japan_level: number
  japan_level_claimed: number
  japan_xp: number
  jti: string
  jwt: string
  last_crate_claimed_date: string
  last_daily_mission_cancel: string | null
  last_daily_mission_renewal: string | null
  last_logon_date: string
  launch_messages: unknown[]
  library_url: string
  linker_account?: string | null
  locale: string
  login_rewards_type: number
  misc: { createDate?: string; mktOptOut?: number; [key: string]: unknown }
  new_cards: string[]
  new_player_login_reward: NewPlayerLoginReward
  online_flag: boolean
  packs_url: string
  player_id: number
  player_name: string
  player_tag: number
  rewards: unknown[]
  season_end: string
  season_id: number
  season_wins: number
  server_options: string
  server_time: string
  show_eula: boolean
  soviet_level: number
  soviet_level_claimed: number
  soviet_xp: number
  stars: number
  tutorials_done: number
  tutorials_finished: string[]
  usa_level: number
  usa_level_claimed: number
  usa_xp: number
  user_id: number
}
```

### 错误响应模型 (`ApiErrorResponse`)

已实测的标准 HTTP 错误响应结构（如 `POST /session` 返回 `404` 时的响应体）。

```ts
export interface ApiErrorDetail {
  code: string
  description: string
}

export interface ApiErrorResponse {
  error: ApiErrorDetail
  message: string
  status_code: number
}
```

### 玩家物品与已装备外观 (`PlayerItemsResponse`)

由 [`GET /items/{player_id}`](/rest/player) 返回的玩家物品与外观列表对象。

```ts
export interface PlayerItem {
  item_id: string
  cnt: number
  details: string
}

export interface PlayerItemsResponse {
  date: string
  equipped_items: unknown[]
  items: PlayerItem[]
}
```

### 玩家权益 (`PlayerEntitlement`)

由 [`GET /entitlements/{player_id}`](/rest/player#获取玩家权益列表) 返回的数组元素结构。

```ts
export interface PlayerEntitlement {
  entitlementType: 'emote' | 'cardback' | 'prop' | string
  name: string
}
```

### 首页配置 (`FrontPageResponse`)

由 [`GET /fp/`](/rest/system#获取客户端首页配置) 返回的客户端主界面元素配置。

```ts
export interface FrontPageText {
  font_size: number
  text: string
}

export interface FrontPageContent {
  type: number
  heading: FrontPageText
  sub_heading: FrontPageText
  banner_text: FrontPageText
  icon: { icon_url: string }
  image_url: string
  link: string
  enabled: boolean
  position: number
  priority: number
  row: number
  slot?: number
  ad_context?: number
  ad_frequency?: number
  ad_limit?: number
}

export interface FrontPageElement {
  elementId: number
  startDate: string
  endDate: string
  isPublished: boolean
  isTargeted: boolean
  content: FrontPageContent
}

export interface FrontPageResponse {
  changed: boolean
  elements: FrontPageElement[]
  targeted: FrontPageElement[]
  message: string
  status_code: number
}
```

### 商店商品列表 (`StoreOffersResponse`)

由 [`GET /store/v2/`](/rest/store) 返回的商店分组与商品配置。

```ts
export interface StoreOfferItem {
  data: { itemType: string; [key: string]: unknown }
  qty: number
}

export interface StoreOffer {
  adContext: unknown | null
  bonus: boolean | null
  bonusItems: StoreOfferItem[] | null
  checkoutId: unknown | null
  description: string | null
  diamonds: number | null
  discount: number | null
  endDate: string | null
  entitlementName: string | null
  fulfilAfter: string | null
  gold: number | null
  items: StoreOfferItem[]
  limit: number | null
  mainImage: string
  offerId: number
  offerName: string
  priority: number | null
  purchased: number | null
  real: number | null
  slotType: string | null
  slotValue: unknown | null
  smallThumb: string
  startDate: string | null
  thumbnail: string
  timed: boolean | null
  title: string | null
}

export interface StoreGroup {
  endDate: string
  group: number
  groupId: number
  hidden: boolean | null
  offers: StoreOffer[]
  startDate: string
}

export interface StoreOffersResponse {
  alwaysFeatured: StoreGroup
  currency: string
  groups: StoreGroup[]
  message: string
  status: number
  ts: number
}
```

### 好友与近期对手 (`PlayerFriendsResponse`)

由 [`GET /players/{player_id}/friends`](/rest/player#获取玩家好友与近期对手列表) 返回的好友与近期对局对手列表。

```ts
export interface PlayerFriendsResponse {
  friends: unknown[]
  previous_opponents: unknown[]
}
```

### 玩家生涯统计 (`PlayerStat`)

由 [`GET /playerstats/{player_id}`](/rest/player#获取玩家生涯统计数据) 返回的统计项元素。

```ts
export interface PlayerStat {
  stat_int: number
  stat_name: string
}
```

### 每日任务 (`DailyMission` / `DailyMissionsResponse`)

由 [`GET /players/{player_id}/dailymissions`](/rest/player#获取每日任务列表) 返回的每日任务列表结构。

```ts
export interface DailyMission {
  id: number
  mission_id: string
  player_id: number
  slot: number
  counter: number
  canceled: boolean
  completed_date: string | null
  create_date: string
  modify_date: string
  details: unknown | null
}

export interface DailyMissionsResponse {
  missions: DailyMission[]
}

export interface DailyMissionActionRequest {
  id: number
  action: 'finish' | string
  counter: number
}

export interface DailyMissionFinishResponse {
  rewards: StoreOfferItem[]
}
```

### 玩家资源余额 (`PlayerResourcesResponse`)

由 [`GET /players/{player_id}/resources`](/rest/player#获取玩家资源余额) 返回的资源余额结构。

```ts
export interface PlayerResourcesResponse {
  claimable_crate_level: number
  diamonds: number
  draft_admissions: number
  dust: number
  gold: number
}
```

### 领取军需箱响应 (`CrateClaimResponse`)

由 [`PUT /crate/claim`](/rest/player#领取军需箱奖励) 返回的开箱奖励结构。

```ts
export interface CrateClaimResponse {
  dust: number
  items: StoreOfferItem[]
}
```

### 对局结算数据 (`MatchPostSummary`)

由 [`GET /matches/v2/{match_id}/post`](/rest/matches#获取对局结算数据) 返回的对局结算详情。

```ts
export interface MatchPostSummary {
  dust_for_level?: number
  faction: string
  gold_first_win_of_the_day?: number
  is_double_xp: boolean
  k_factor?: number
  new_elo?: number
  new_gold?: number
  new_level: number
  new_stars: number
  new_xp: number
  old_elo?: number
  old_level: number
  old_stars: number
  old_xp: number
  ranked_up?: boolean
  season_wins?: number
  winner: boolean
}
```

### 主战国等级奖励 (`NationalRewardResponse`)

由 [`PUT /nationalrewards/{faction}/{level}`](/rest/player#领取主战国等级奖励) 返回的奖励发放结果。

```ts
export interface NationalRewardResponse {
  cards: unknown[]
  diamonds: number
  drafts: number
  dust: number
  gold: number
  gold_cards: unknown[]
  items: string[]
  packs: unknown[]
  reason: string
  resources: number
}
```

### 领取登录奖励响应 (`LoginRewardResponse`)

由 [`PUT /players/{player_id}?new`](/rest/player#更新玩家状态与事件上报)（`action: "login-reward"`）返回的奖励发放结果。

```ts
export interface LoginRewardResponse {
  day: number
  reset: string
  rewards: StoreOfferItem[]
}
```

### 玩家成就 (`PlayerAchievement`)

由 [`GET /players/{player_id}/achievements`](/rest/player#获取玩家成就列表) 返回的成就数组元素。

```ts
export interface PlayerAchievement {
  id: number
  name: string
  player_id: number
  counter: number
  last_claim_level: number
  details: Record<string, unknown>
  create_date: string
  modify_date: string
}
```

### 账号绑定与切换登录请求 (`SessionLinkAccountRequest`)

由 [`PUT /session`](/rest/auth#账号绑定与切换登录) 使用的请求体结构。

```ts
export interface SessionLinkAccountRequest {
  action: 'create_new_link' | 'link_two_accounts' | string
  linker_username: string
  linker_password: string
}
```

### 玩家卡牌收藏 (`PlayerLibraryResponse`)

由 [`GET /players/{player_id}/library`](/rest/cards#获取玩家卡牌收藏) 返回的卡牌收藏结构。

```ts
export interface PlayerLibraryCard {
  card_type: string
  count: number
  gold_card_count: number
  player_id: number
  recently_crafted_count: number
}

export interface PlayerLibraryResponse {
  cards: PlayerLibraryCard[]
  new_cards: string[]
}
```

### 统一奖励物品 (`RewardItem`)

KARDS 商店商品、购买回执、兑换码、登录奖励与军需箱统一使用的奖励物品结构。

```ts
export interface RewardItemData {
  itemType: 'pack' | 'card' | 'gold' | 'diamonds' | 'medkit' | 'prop' | 'cardback' | 'emote' | 'alt_art' | 'bp' | string
  cardCount?: number
  cardSet?: string
  faction?: string | null
  guaranteedGoldCards?: number
  packId?: number | null
  packIds?: number[] | null
  rarityMin?: Record<string, unknown>
  dust?: number
  name?: string
  isGold?: boolean
  duration?: number
  year?: number
  month?: number
  [key: string]: unknown
}

export interface RewardItem {
  data: RewardItemData
  qty: number
}
```

### 商店交易凭据与购买 (`StoreReceiptsResponse` / `StorePurchaseResponse`)

由 [`GET /store/v2/txn`](/rest/store#查询商店交易凭据) 与 [`POST /store/v2/txn`](/rest/store#购买商店商品) 返回的交易结构。

```ts
export interface StoreReceipt {
  offerName: string
  receiptId: number
  items: RewardItem[]
}

export interface StoreReceiptsResponse {
  message: string
  receipts: StoreReceipt[]
  status: number
}

export interface StorePurchaseResponse {
  message: string
  newDiamonds: number | null
  newGold: number | null
  purchasedCount: number
  receiptId: number
  receipts: StoreReceipt[]
  status: number
}

export interface StoreCheckoutResponse {
  message: string
  receiptId: number
  status: number
  token: string
  url: string
  useNative: boolean
}

export interface RedeemCodeResponse {
  status: 'redeemCodeClaimed' | 'redeemCodeInvalid' | 'redeemCodeAlreadyClaimed'
  items?: RewardItem[]
}
```

### 开启卡包响应 (`PackOpenResponse`)

由 [`PUT /players/{player_id}/packs`](/rest/cards#开启卡包) 返回的开包结果。

```ts
export interface PackOpenedCard {
  card_name: string
  dust: number
  is_gold_card: boolean
  new_card: boolean
  recycled: boolean
}

export interface PackOpenResponse {
  cards: PackOpenedCard[]
  total_dust: number
}
```

### 玩家档案、呼号设置与好友通知

```ts
export interface SetNameResponse {
  player_name: string
  player_tag: number
}

export interface PlayerProfileResponse {
  avatar: string | null
  medals: unknown[]
  player_name: string
  player_tag: number
  ribbons: unknown[]
}

export interface FriendNotificationRequest {
  id?: number
  from_player_id: number
  notification: 'challenge' | 'rematch' | string
  int_1?: number
  int_2?: number
  str_1: 'request' | 'accept' | 'decline' | 'cancel' | string
  str_2?: string
}
```

### 竞技场配置与对局流程 (`DraftConfigResponse` / `MatchMulliganResponse` / `MatchPollActionsResponse`)

```ts
export interface DraftRewardTier {
  wins: number
  gold_min: number
  gold_max: number
  packs: number
  random: number
}

export interface DraftConfigResponse {
  cost: number
  rewards: DraftRewardTier[]
}

export interface MatchMulliganResponse {
  deck: Record<string, unknown>[]
  replacement_cards: Record<string, unknown>[]
}

export interface MatchPollActionsResponse {
  match: {
    player_status_left: string
    player_status_right: string
    status: string
  }
  actions?: string[]
}
```

### 观战与回放请求 (`SpectateMatchRequest` / `MatchReplayRequest`)

```ts
export interface SpectateMatchRequest {
  player_to_spectate_id: number
  only_info: boolean
  match_id: number
  action_id: number
}

export interface MatchReplayRequest {
  match_id: number
  pov_side: 'left' | 'right'
}
```

### WebSocket 消息 (`WsMessage`)

[`wss://ws.live.1939api.com/ws`](/websocket/#消息信封格式已实测) 实测的 6 字段 JSON 文本帧结构。

```ts
export interface WsMessage {
  message: string
  channel: string
  context: string | null
  timestamp: string
  sender: string | number
  receiver: string | number | null
  match_id?: string
}
```

### 卡组摘要 (`DeckSummary`)

以下 11 个字段已通过实测 `POST /session` 响应中的 `decks.headers` 与 `GET /players/{player_id}/decks/0` 校验确认。

```ts
export interface DeckSummary {
  id: number
  player_id: number
  name: string
  main_faction: string
  ally_faction: string
  card_back: string
  deck_code: string
  favorite: boolean
  last_played: string | null
  create_date: string
  modify_date: string
}
```

### 未开启卡包、竞技场状态与成就更新

```ts
export interface PlayerPack {
  id: number
  player_id: number
  card_set: string
  create_date: string
  modify_date: string
  date_opened: string | null
  details: unknown | null
}

export interface DraftStateResponse {
  cards: {
    card_count: number
    total_cards: number
  }
  losses: number
  status: 'none' | 'drafting' | 'active' | 'reward' | string
  wins: number
}

export interface UpdateAchievementsRequest {
  action: 'setmany' | string
  setmany: Array<{ key: string; value: number }>
}
```

## 核心领域模型规划

以下模块模型将在收集到对应接口或静态资源样本后补充完整定义：

- **Card（完整静态卡牌元数据）**：`待补充`
- **LeaderboardEntry（排行榜条目）**：`待补充`
