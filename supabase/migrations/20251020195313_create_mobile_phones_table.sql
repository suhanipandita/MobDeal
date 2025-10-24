/*
  # Create Mobile Phones Table

  1. New Tables
    - `mobile_phones`
      - `id` (uuid, primary key) - Unique identifier for each phone
      - `brand` (text) - Phone manufacturer/brand name
      - `model` (text) - Phone model name
      - `price` (numeric) - Price in dollars
      - `ram` (integer) - RAM size in GB
      - `storage` (integer) - Storage capacity in GB
      - `screen_size` (numeric) - Screen size in inches
      - `battery` (integer) - Battery capacity in mAh
      - `camera` (text) - Camera specifications
      - `processor` (text) - Processor/chipset information
      - `color` (text) - Phone color
      - `image_url` (text) - Product image URL
      - `rating` (numeric) - Product rating (0-5)
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on `mobile_phones` table
    - Add policy for public read access (shopping catalog is publicly viewable)
*/

CREATE TABLE IF NOT EXISTS mobile_phones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand text NOT NULL,
  model text NOT NULL,
  price numeric NOT NULL CHECK (price >= 0),
  ram integer NOT NULL CHECK (ram > 0),
  storage integer NOT NULL CHECK (storage > 0),
  screen_size numeric CHECK (screen_size > 0),
  battery integer CHECK (battery > 0),
  camera text,
  processor text,
  color text DEFAULT 'Black',
  image_url text,
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE mobile_phones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Mobile phones are publicly readable"
  ON mobile_phones
  FOR SELECT
  TO anon, authenticated
  USING (true);