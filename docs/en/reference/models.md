# Data Models

This page centralizes shared object schemas, enums, and domain models referenced across multiple endpoints.

## Schema Conventions

- Models are written as **TypeScript interfaces** for clarity.
- Optional properties are marked with `field?: type`; nullable properties are marked with `type | null`.
- Unverified fields or structures are explicitly labeled `TBD`.

## Documented Models

### Client Startup Config (`ClientConfig`)

Global bootstrap configuration returned by [`GET /config`](/en/rest/system).

```ts
export interface ClientConfig {
  forgot_password_url: string
  xserver_closed?: string
  xserver_closed_header?: string
  [key: string]: unknown
}
```

### Root Service Discovery (`RootDiscoveryResponse`)

Global service discovery and backend metadata returned by [`GET /`](/en/rest/system#get-root-endpoint-discovery).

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

### Session Login Request & Platform Info (`SessionLoginRequest` / `PlatformInfo`)

Request payload for [`POST /session`](/en/rest/auth) and the parsed structure of its stringified `platform_info` field.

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

Decoded claims inside the RS256 `jwt` returned by [`POST /session`](/en/rest/auth) (`exp - iat = 86400`).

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

### Session Response (`SessionResponse`)

Full session and initial player profile object returned by [`POST /session`](/en/rest/auth).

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

### Error Payload (`ApiErrorResponse`)

Verified HTTP error response structure (e.g., `404 Not Found` from `POST /session`).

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

### Player Items & Cosmetics (`PlayerItemsResponse`)

Owned items and equipped cosmetics returned by [`GET /items/{player_id}`](/en/rest/player).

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

### Player Entitlement (`PlayerEntitlement`)

Array element structure returned by [`GET /entitlements/{player_id}`](/en/rest/player#get-player-entitlements).

```ts
export interface PlayerEntitlement {
  entitlementType: 'emote' | 'cardback' | 'prop' | string
  name: string
}
```

### Front Page (`FrontPageResponse`)

Client home-screen layout elements returned by [`GET /fp/`](/en/rest/system#get-client-front-page).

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

### Store Offers (`StoreOffersResponse`)

Store offer groups and pricing returned by [`GET /store/v2/`](/en/rest/store).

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

### Player Friends & Recent Opponents (`PlayerFriendsResponse`)

Friends and recent match opponents returned by [`GET /players/{player_id}/friends`](/en/rest/player#get-player-friends-recent-opponents).

```ts
export interface PlayerFriendsResponse {
  friends: unknown[]
  previous_opponents: unknown[]
}
```

### Player Career Stat (`PlayerStat`)

Array element returned by [`GET /playerstats/{player_id}`](/en/rest/player#get-player-career-statistics).

```ts
export interface PlayerStat {
  stat_int: number
  stat_name: string
}
```

### Daily Missions (`DailyMission` / `DailyMissionsResponse`)

Daily/recruit mission payload returned by [`GET /players/{player_id}/dailymissions`](/en/rest/player#get-daily-missions).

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

### Player Resources (`PlayerResourcesResponse`)

Resource balances returned by [`GET /players/{player_id}/resources`](/en/rest/player#get-player-resources).

```ts
export interface PlayerResourcesResponse {
  claimable_crate_level: number
  diamonds: number
  draft_admissions: number
  dust: number
  gold: number
}
```

### Claim Supply Crate (`CrateClaimResponse`)

Reward payload returned by [`PUT /crate/claim`](/en/rest/player#claim-supply-crate).

```ts
export interface CrateClaimResponse {
  dust: number
  items: StoreOfferItem[]
}
```

### Post-Match Summary (`MatchPostSummary`)

Post-match progression and reward summary returned by [`GET /matches/v2/{match_id}/post`](/en/rest/matches#get-post-match-summary).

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

### National Level Reward (`NationalRewardResponse`)

Reward payload returned by [`PUT /nationalrewards/{faction}/{level}`](/en/rest/player#claim-national-level-reward).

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

### Login Reward Response (`LoginRewardResponse`)

Reward payload returned by [`PUT /players/{player_id}?new`](/en/rest/player#update-player-state-telemetry-events) (`action: "login-reward"`).

```ts
export interface LoginRewardResponse {
  day: number
  reset: string
  rewards: StoreOfferItem[]
}
```

### Player Achievement (`PlayerAchievement`)

Array element returned by [`GET /players/{player_id}/achievements`](/en/rest/player#get-player-achievements).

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

### Account Linking & Login Request (`SessionLinkAccountRequest`)

Request payload for [`PUT /session`](/en/rest/auth#account-linking-existing-account-login).

```ts
export interface SessionLinkAccountRequest {
  action: 'create_new_link' | 'link_two_accounts' | string
  linker_username: string
  linker_password: string
}
```

### Player Card Library (`PlayerLibraryResponse`)

Response returned by [`GET /players/{player_id}/library`](/en/rest/cards#get-player-card-library).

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

### Unified Reward Item (`RewardItem`)

Shared reward/item envelope used across store offers, purchase receipts, redeem codes, login rewards, and crates.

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

### Store Receipts & Purchases (`StoreReceiptsResponse` / `StorePurchaseResponse`)

Responses returned by [`GET /store/v2/txn`](/en/rest/store#get-store-transaction-receipts) and [`POST /store/v2/txn`](/en/rest/store#purchase-store-offer).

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

### Pack Opening Response (`PackOpenResponse`)

Response returned by [`PUT /players/{player_id}/packs`](/en/rest/cards#open-card-pack).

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

### Player Profile, Callsign & Friend Notifications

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

### Draft Config & Match Flow (`DraftConfigResponse` / `MatchMulliganResponse` / `MatchPollActionsResponse`)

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

### Spectate & Replay Requests (`SpectateMatchRequest` / `MatchReplayRequest`)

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

### WebSocket Message (`WsMessage`)

Verified 6-field JSON text frame envelope on [`wss://ws.live.1939api.com/ws`](/en/websocket/#message-envelope-verified).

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

### Deck Summary (`DeckSummary`)

All 11 fields below have been verified via live `POST /session` (`decks.headers`) and `GET /players/{player_id}/decks/0` captures.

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

### Unopened Pack, Draft State & Achievement Updates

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

## Domain Models Roadmap

Full schemas for the following remaining entities will be added alongside their endpoint or static-data specs:

- **Card (Full Static Card Metadata)**: `TBD`
- **LeaderboardEntry**: `TBD`
