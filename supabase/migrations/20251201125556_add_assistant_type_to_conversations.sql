/*
  # Add assistant_type column to conversations
  
  1. Changes
    - Add assistant_type column with default 'steve'
    - Update existing rows to have 'steve' as default
    - Add check constraint to enforce values ('steve' or 'sara')
  
  2. Purpose
    - Separate Steve AI and Sara AI conversations
    - Prevent conversation mixing between assistants
    - Enable proper filtering in stores
*/

-- Add assistant_type column to conversations table
ALTER TABLE conversations
ADD COLUMN IF NOT EXISTS assistant_type text DEFAULT 'steve';

-- Set existing rows to 'steve' (safe default)
UPDATE conversations SET assistant_type = 'steve' WHERE assistant_type IS NULL;

-- Add constraint to enforce value set
ALTER TABLE conversations
ADD CONSTRAINT conversations_assistant_type_check CHECK (assistant_type IN ('steve','sara'));
