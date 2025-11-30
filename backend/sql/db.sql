-- =============================
-- Dungeon Adventure Supabase DB Schema
-- Hybrid Web2 + Web3 Game
-- =============================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- =============================
-- USERS
-- =============================
create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  username text unique not null,
  created_at timestamptz default now()
);

-- =============================
-- WALLETS (many wallets per user)
-- =============================
create table if not exists wallets (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  wallet_address text not null,
  chain text default 'ethereum',
  created_at timestamptz default now(),
  unique(wallet_address, chain)
);

-- =============================
-- BALANCES
-- =============================
create table if not exists balances (
  user_id uuid primary key references users(id) on delete cascade,
  game_coin numeric not null default 0,
  diamond numeric not null default 0,
  crystal numeric not null default 0,
  updated_at timestamptz default now()
);

-- =============================
-- SHOP ITEMS (Dynamic Pricing)
-- =============================
create table if not exists shop_items (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  type text not null, -- material, consumable, key
  rarity text not null, -- common, uncommon, rare, epic
  base_price numeric not null,
  initial_stock int not null,
  current_stock int not null,
  dynamic_price numeric not null,
  created_at timestamptz default now()
);

-- =============================
-- PRICE HISTORY (Audit)
-- =============================
create table if not exists price_history (
  id uuid primary key default uuid_generate_v4(),
  item_id uuid references shop_items(id) on delete cascade,
  old_price numeric,
  new_price numeric,
  created_at timestamptz default now()
);

-- =============================
-- PLAYER INVENTORY (Non-NFT Items)
-- =============================
create table if not exists inventories (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  item_id uuid references shop_items(id) on delete cascade,
  quantity int not null default 0,
  unique(user_id, item_id)
);

-- =============================
-- LOOT BOXES
-- =============================
create table if not exists lootboxes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  rarity text not null, -- common, uncommon, rare, epic
  is_opened boolean default false,
  created_at timestamptz default now()
);

-- =============================
-- NFT REWARDS (On-chain reference)
-- =============================
create table if not exists nft_rewards (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  wallet_address text not null,
  token_id int not null,
  rarity text not null,
  tx_hash text not null,
  lootbox_id uuid references lootboxes(id) on delete set null,
  minted_at timestamptz default now()
);

-- =============================
-- ETH DEPOSITS (Top-up Ledger)
-- =============================
create table if not exists eth_deposits (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  wallet_address text not null,
  eth_amount numeric not null,
  game_coin_added numeric default 0,
  diamond_added numeric default 0,
  tx_hash text unique not null,
  status text default 'pending', -- pending, confirmed, failed
  created_at timestamptz default now()
);

-- =============================
-- DUNGEON RUNS (Result-Based Sync)
-- =============================
create table if not exists dungeon_runs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  level int not null,
  success boolean not null,
  crystals_earned numeric default 0,
  runtime_seconds int,
  created_at timestamptz default now()
);

-- =============================
-- BLACKSMITH UPGRADES
-- =============================
create table if not exists user_equipments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  item_type text not null, -- weapon, armor
  level int not null,
  created_at timestamptz default now()
);

-- =============================
-- LOOTBOX REWARDS
-- =============================
create table if not exists lootbox_rewards (
  id uuid primary key default uuid_generate_v4(),
  lootbox_id uuid not null references lootboxes(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  reward_type text not null 
    check (reward_type in ('coin','diamond','crystal','nft')),
  nft_reward_id uuid references nft_rewards(id),
  amount numeric not null default 0,
  rarity text not null check (rarity in ('common','uncommon','rare','epic')),
  created_at timestamptz default now()
);

-- =============================
-- SEED SHOP DATA (Example)
-- =============================
insert into shop_items (name, type, rarity, base_price, initial_stock, current_stock, dynamic_price)
values
('Leather', 'material', 'common', 50, 1000, 1000, 50),
('Metal', 'material', 'common', 100, 500, 500, 100),
('Health Porridge', 'consumable', 'common', 150, 300, 300, 150),
('Immune Pill', 'consumable', 'uncommon', 400, 100, 100, 400),
('Common Key', 'key', 'common', 200, 500, 500, 200),
('Uncommon Key', 'key', 'uncommon', 300, 500, 500, 300),
('Rare Key', 'key', 'rare', 500, 100, 100, 500),
('Epic Key', 'key', 'epic', 800, 50, 50, 800)
;

-- Enforce valid rarity values
alter table lootboxes
add constraint lootbox_rarity_check
check (rarity in ('common','uncommon','rare','epic'));

alter table nft_rewards
add constraint nft_rarity_check
check (rarity in ('common','uncommon','rare','epic'));

alter table shop_items
add constraint shop_items_rarity_check
check (rarity in ('common','uncommon','rare','epic'));

alter table shop_items
add constraint stock_non_negative
check (current_stock >= 0);


-- =============================
-- DEFAULT BALANCE TRIGGER
-- =============================
create or replace function init_balance()
returns trigger as $$
begin
  insert into balances (user_id, game_coin, diamond, crystal)
  values (new.id, 1000, 0, 0);
  return new;
end;
$$ language plpgsql;

create trigger on_user_create
after insert on users
for each row execute procedure init_balance();
