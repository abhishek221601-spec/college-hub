import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(__dirname, '..', 'data', 'colleges.db');

// Ensure data directory exists
import fs from 'fs';
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(DB_PATH);

// Enable WAL mode for better concurrent performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS colleges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    short_name TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('Government', 'Private', 'Deemed', 'Autonomous')),
    established INTEGER NOT NULL,
    rating REAL NOT NULL DEFAULT 0,
    ranking INTEGER,
    description TEXT,
    website TEXT,
    image_url TEXT,
    approved_by TEXT DEFAULT 'AICTE',
    campus_size TEXT,
    logo_emoji TEXT DEFAULT '🏛️',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    college_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    duration TEXT NOT NULL,
    fees INTEGER NOT NULL,
    seats INTEGER,
    degree TEXT NOT NULL,
    specialization TEXT,
    FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS placements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    college_id INTEGER NOT NULL,
    year INTEGER NOT NULL,
    avg_package REAL NOT NULL,
    highest_package REAL NOT NULL,
    median_package REAL,
    placement_pct REAL NOT NULL,
    top_recruiters TEXT,
    students_placed INTEGER,
    FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    college_id INTEGER NOT NULL,
    user_name TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
    title TEXT,
    pros TEXT,
    cons TEXT,
    comment TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS cutoffs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    college_id INTEGER NOT NULL,
    exam TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'General',
    min_rank INTEGER NOT NULL,
    max_rank INTEGER NOT NULL,
    course TEXT NOT NULL,
    year INTEGER NOT NULL DEFAULT 2024,
    FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE
  );

  -- Indexes for performance
  CREATE INDEX IF NOT EXISTS idx_colleges_state ON colleges(state);
  CREATE INDEX IF NOT EXISTS idx_colleges_type ON colleges(type);
  CREATE INDEX IF NOT EXISTS idx_colleges_rating ON colleges(rating);
  CREATE INDEX IF NOT EXISTS idx_courses_college ON courses(college_id);
  CREATE INDEX IF NOT EXISTS idx_placements_college ON placements(college_id);
  CREATE INDEX IF NOT EXISTS idx_reviews_college ON reviews(college_id);
  CREATE INDEX IF NOT EXISTS idx_cutoffs_college ON cutoffs(college_id);
  CREATE INDEX IF NOT EXISTS idx_cutoffs_exam ON cutoffs(exam);
`);

export default db;
