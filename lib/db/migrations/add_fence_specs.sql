-- Add fence specifications columns to jobs table
ALTER TABLE jobs 
ADD COLUMN IF NOT EXISTS fence_type VARCHAR(255),
ADD COLUMN IF NOT EXISTS liner_feet NUMERIC(10, 2);
