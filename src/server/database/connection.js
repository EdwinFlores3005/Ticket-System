const path = require('node:path');
const fs = require('node:fs');
const Database = require('better-sqlite3');

const dataFolder = path.resolve(__dirname, '../../../data');
fs.mkdirSync(dataFolder, { recursive: true });

const databasePath = path.join(dataFolder, 'ticketdesk.db');
const db = new Database(databasePath);

// Enable Write-Ahead Logging for better concurrent read performance
// This is recommended for most applications
db.pragma('journal_mode = WAL');

// Enable foreign key constraints (disabled by default in SQLite)
db.pragma('foreign_keys = ON');

console.log('Database connected successfully');

db.exec(`
  CREATE TABLE IF NOT EXISTS Roles (
    Id INTEGER PRIMARY KEY AUTOINCREMENT,
    Name TEXT NOT NULL UNIQUE
  );

  CREATE TABLE IF NOT EXISTS Users (
    Id INTEGER PRIMARY KEY AUTOINCREMENT,
    Name TEXT NOT NULL,
    Email TEXT NOT NULL UNIQUE,
    PasswordHash TEXT NOT NULL,
    RoleId INTEGER NOT NULL,
    FOREIGN KEY (RoleId) REFERENCES Roles(Id)
  );

  CREATE TABLE IF NOT EXISTS Tickets (
    Id INTEGER PRIMARY KEY AUTOINCREMENT,
    Title TEXT NOT NULL,
    Description TEXT NOT NULL,
    Status INTEGER NOT NULL DEFAULT 0 CHECK (Status IN (0, 1, 2, 3, 4)),
    CreatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    Priority TEXT NOT NULL DEFAULT 'Normal',
    CreatedByUserId INTEGER NOT NULL,
    AssignedToUserId INTEGER,
    FOREIGN KEY (CreatedByUserId) REFERENCES Users(Id),
    FOREIGN KEY (AssignedToUserId) REFERENCES Users(Id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS TicketHistory (
    Id INTEGER PRIMARY KEY AUTOINCREMENT,
    TicketId INTEGER NOT NULL,
    Change TEXT NOT NULL,
    CreatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UpdatedById INTEGER,
    FOREIGN KEY (TicketId) REFERENCES Tickets(Id) ON DELETE CASCADE,
    FOREIGN KEY (UpdatedById) REFERENCES Users(Id) ON DELETE SET NULL
  );

  INSERT OR IGNORE INTO Roles (Name) VALUES
    ('Admin'),
    ('Technician'),
    ('End User');
`);

console.log("all tables created")


module.exports = db;
