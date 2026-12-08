PRAGMA foreign_keys = OFF;

BEGIN IMMEDIATE;

CREATE TABLE Tickets_new (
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

INSERT INTO Tickets_new (
  Id,
  Title,
  Description,
  Status,
  CreatedAt,
  Priority,
  CreatedByUserId,
  AssignedToUserId
)
SELECT
  Id,
  Title,
  Description,
  CASE lower(trim(CAST(Status AS TEXT)))
    WHEN '0' THEN 0
    WHEN 'new' THEN 0
    WHEN '1' THEN 1
    WHEN 'open' THEN 1
    WHEN '2' THEN 2
    WHEN 'pending' THEN 2
    WHEN '3' THEN 3
    WHEN 'on hold' THEN 3
    WHEN '4' THEN 4
    WHEN 'closed' THEN 4
    ELSE 0
  END,
  CreatedAt,
  Priority,
  CreatedByUserId,
  AssignedToUserId
FROM Tickets;

DROP TABLE Tickets;
ALTER TABLE Tickets_new RENAME TO Tickets;

COMMIT;

PRAGMA foreign_keys = ON;
