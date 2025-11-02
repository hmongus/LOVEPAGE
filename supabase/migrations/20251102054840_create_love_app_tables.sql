/*
  # Create Love App Tables

  1. New Tables
    - `love_messages` - Store daily love messages and memories
      - `id` (uuid, primary key)
      - `message` (text) - The love message content
      - `category` (text) - Type of message (reason, memory, compliment, etc)
      - `created_at` (timestamp)
    - `achievements` - Track love milestones and achievements
      - `id` (uuid, primary key)
      - `title` (text) - Achievement name
      - `description` (text) - What the achievement represents
      - `icon` (text) - Icon name for display
      - `unlocked_at` (timestamp, nullable) - When it was unlocked
    - `interaction_stats` - Track user interactions and stats
      - `id` (uuid, primary key)
      - `hearts_sent` (integer) - Total hearts sent
      - `messages_read` (integer) - Messages read
      - `level` (integer) - Current love level
      - `total_time_spent` (integer) - Seconds spent on app
      - `updated_at` (timestamp)
  2. Security
    - Enable RLS on all tables
    - Public read access for all users (no auth required)
    - Local state management for interactions
*/

CREATE TABLE IF NOT EXISTS love_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message text NOT NULL,
  category text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  unlocked_at timestamptz
);

CREATE TABLE IF NOT EXISTS interaction_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hearts_sent integer DEFAULT 0,
  messages_read integer DEFAULT 0,
  level integer DEFAULT 1,
  total_time_spent integer DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE love_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE interaction_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read love messages"
  ON love_messages
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read achievements"
  ON achievements
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read stats"
  ON interaction_stats
  FOR SELECT
  TO public
  USING (true);

INSERT INTO love_messages (message, category) VALUES
  ('Your smile is my favorite thing to wake up to', 'reason'),
  ('You make my heart skip a beat every single time', 'reason'),
  ('I love the way you laugh without holding back', 'reason'),
  ('You inspire me to be a better person every day', 'reason'),
  ('Your kindness is unmatched and absolutely beautiful', 'reason'),
  ('I could spend forever just talking to you', 'reason'),
  ('You are my greatest adventure and my safest place', 'reason'),
  ('The way you care about others moves me deeply', 'reason'),
  ('You make ordinary moments feel extraordinary', 'reason'),
  ('I love who I become when I''m with you', 'reason');

INSERT INTO achievements (title, description, icon, unlocked_at) VALUES
  ('First Love', 'Started expressing your love', 'Heart', now()),
  ('Sweet Talker', 'Read 5 love messages', 'MessageCircle', NULL),
  ('Devoted Heart', 'Read 25 love messages', 'Heart', NULL),
  ('Love Master', 'Read 50 love messages', 'Sparkles', NULL),
  ('Infinity', 'Sent 100 hearts', 'Infinity', NULL),
  ('Soulmate', 'Spent 30 minutes on this app', 'Users', NULL),
  ('Romantic', 'Unlocked all achievements', 'Star', NULL);
