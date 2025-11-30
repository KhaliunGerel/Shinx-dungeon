-- Update shop prices --------------------------------------------------
create or replace function recalc_shop_prices()
returns void
language plpgsql
as $$
declare
  rec record;
  new_price numeric;
begin
  for rec in
    select *
    from shop_items
  loop
    -- Prevent division by zero
    new_price :=
      rec.base_price * (rec.initial_stock::numeric / greatest(rec.current_stock, 1));

    -- Clamp min/max
    if new_price < rec.base_price * 0.8 then
      new_price := rec.base_price * 0.8;
    end if;

    if new_price > rec.base_price * 2 then
      new_price := rec.base_price * 2;
    end if;

    new_price := round(new_price);

    -- Save price history
    insert into price_history (
      item_id,
      old_price,
      new_price
    )
    values (
      rec.id,
      rec.dynamic_price,
      new_price
    );

    -- Update live price
    update shop_items
    set dynamic_price = new_price
    where id = rec.id;
  end loop;
end;
$$;

-- Consume key --------------------------------------------------
create or replace function consume_key(
  uid uuid,
  key_item_id uuid
)
returns void
language plpgsql
as $$
begin
  update inventories
  set quantity = quantity - 1
  where user_id = uid
    and item_id = key_item_id
    and quantity >= 1;

  if not found then
    raise exception 'Key not found or insufficient quantity';
  end if;
end;
$$;


-- Add game coins --------------------------------------------------
create or replace function add_game_coins(
  uid uuid,
  amount numeric
)
returns void
language plpgsql
as $$
begin
  update balances
  set game_coin = game_coin + amount,
      updated_at = now()
  where user_id = uid;
end;
$$;

-- Add diamonds --------------------------------------------------
create or replace function add_diamonds(
  uid uuid,
  amount numeric
)
returns void
language plpgsql
as $$
begin
  update balances
  set diamond = diamond + amount,
      updated_at = now()
  where user_id = uid;
end;
$$;

-- Blacksmith equipment upgrade --------------------------------------------------
create or replace function blacksmith_upgrade_static(
  uid uuid,
  equipment_type text,
  coin_cost numeric,
  material_cost int,
  material_item_id uuid
)
returns void
language plpgsql
as $$
begin
  -- 1. Deduct coins
  update balances
  set game_coin = game_coin - coin_cost,
      updated_at = now()
  where user_id = uid
    and game_coin >= coin_cost;

  if not found then
    raise exception 'Not enough coins';
  end if;

  -- 2. Deduct material
  update inventories
  set quantity = quantity - material_cost
  where user_id = uid
    and item_id = material_item_id
    and quantity >= material_cost;

  if not found then
    raise exception 'Not enough material';
  end if;

  -- 3. Upgrade equipment
  insert into user_equipments (user_id, item_type, level)
  values (uid, equipment_type, 1)
  on conflict (user_id, item_type)
  do update set level = user_equipments.level + 1;
end;
$$;

-- Initialize user equipments --------------------------------------------------
create or replace function init_equipment()
returns trigger as $$
begin
  insert into user_equipments (user_id, item_type, level)
  values 
    (new.id, 'weapon', 1),
    (new.id, 'armor', 1);

  return new;
end;
$$ language plpgsql;

create trigger on_user_create_equipment
after insert on users
for each row execute procedure init_equipment();

-- Sell crystals --------------------------------------------------
create or replace function sell_crystals(
  uid uuid,
  crystal_amount numeric
)
returns void
language plpgsql
as $$
begin
  -- Deduct crystals
  update balances
  set crystal = crystal - crystal_amount,
      game_coin = game_coin + (crystal_amount * 10),
      updated_at = now()
  where user_id = uid
    and crystal >= crystal_amount;

  if not found then
    raise exception 'Not enough crystals';
  end if;
end;
$$;

-- In-game item purchase --------------------------------------------------
create or replace function buy_item(
  uid uuid,
  itemid uuid,
  qty int,
  price numeric
)
returns void
language plpgsql
as $$
begin
  -- Deduct coins
  update balances
  set game_coin = game_coin - (price * qty),
      updated_at = now()
  where user_id = uid
    and game_coin >= (price * qty);

  if not found then
    raise exception 'Not enough coins';
  end if;

  -- Reduce stock
  update shop_items
  set current_stock = current_stock - qty
  where id = itemid
    and current_stock >= qty;

  if not found then
    raise exception 'Not enough stock';
  end if;

  -- Add inventory
  insert into inventories (user_id, item_id, quantity)
  values (uid, itemid, qty)
  on conflict (user_id, item_id)
  do update set quantity = inventories.quantity + qty;
end;
$$;

-- Deduct inventory upon usage --------------------------------------------------
create or replace function deduct_inventory(
  uid uuid,
  iid uuid,
  amt int
)
returns void
language plpgsql
as $$
begin
  update inventories
  set quantity = quantity - amt
  where user_id = uid
    and item_id = iid
    and quantity >= amt;

  if not found then
    raise exception 'Not enough inventory';
  end if;
end;
$$;

-- Add crystals --------------------------------------------------
create or replace function add_crystals(uid uuid, amount numeric)
returns void
language plpgsql
as $$
begin
  update balances
  set crystal = crystal + amount,
      updated_at = now()
  where user_id = uid;
end;
$$;
