/*
  # Add public read access to mobile dataset

  1. Security
    - Add policy to allow public read access to mobile dataset table
    - This allows unauthenticated users to browse phone listings
*/

CREATE POLICY "Allow public read access"
  ON "mobile dataset"
  FOR SELECT
  TO public
  USING (true);