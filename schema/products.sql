-- products table with JSONB translation fields
CREATE TABLE products (
  id serial PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  name text,
  description text,
  name_translations jsonb DEFAULT '{}'::jsonb,
  description_translations jsonb DEFAULT '{}'::jsonb,
  price_cents integer NOT NULL,
  currency varchar(3) NOT NULL DEFAULT 'CNY',
  created_at timestamptz DEFAULT now()
);

-- Example insert:
-- INSERT INTO products (slug, name, name_translations, description_translations, price_cents, currency)
-- VALUES ('sample-tshirt', 'T-Shirt', '{"en":"T-Shirt","zh-CN":"T恤"}', '{"en":"Comfortable cotton t-shirt","zh-CN":"舒适的棉质T恤"}', 1999, 'CNY');
