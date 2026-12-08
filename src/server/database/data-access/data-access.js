const db = require('../connection.js');

const TICKET_STATUS = Object.freeze({
  NEW: 0,
  OPEN: 1,
  PENDING: 2,
  ON_HOLD: 3,
  CLOSED: 4
});

const ticketStatusStrings = Object.freeze({
  [TICKET_STATUS.NEW]: 'New',
  [TICKET_STATUS.OPEN]: 'Open',
  [TICKET_STATUS.PENDING]: 'Pending',
  [TICKET_STATUS.ON_HOLD]: 'On Hold',
  [TICKET_STATUS.CLOSED]: 'Closed'
});

const TICKET_PRIORITY = Object.freeze({
  CRITICAL: 'Critical',
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low'
})

function getTicketStatusString(status) {
  return ticketStatusStrings[status] ?? 'Unknown';
}

const insertUserStatement = db.prepare(`
  INSERT INTO Users (Name, Email, PasswordHash, RoleId)
  VALUES (@name, @email, @passwordHash, @roleId)
`);

function insertUser({ name, email, passwordHash, roleId }) {
  return insertUserStatement.run({ name, email, passwordHash, roleId });
}

const insertTicketStatement = db.prepare(`
  INSERT INTO Tickets (
    Title,
    Description,
    Status,
    CreatedAt,
    Priority,
    CreatedByUserId,
    AssignedToUserId
  )
  VALUES (
    @title,
    @description,
    @status,
    @createdat,
    @priority,
    @createdByUserId,
    @assignedToUserId
  )
`);

function insertTicket({
  title,
  description,
  createdByUserId,
  date,
  status = TICKET_STATUS.NEW,
  priority = TICKET_PRIORITY.MEDIUM,
  assignedToUserId = null
}) {
  return insertTicketStatement.run({
    title,
    description,
    status,
    date,
    priority,
    createdByUserId,
    assignedToUserId
  });
}

const insertTicketHistoryStatement = db.prepare(`
  INSERT INTO TicketHistory (TicketId, Change, UpdatedById)
  VALUES (@ticketId, @change, @updatedById)
`);

function insertTicketHistory({ ticketId, change, updatedById = null }) {
  return insertTicketHistoryStatement.run({ ticketId, change, updatedById });
}

const getTicketsByUserIdStatement = db.prepare(`
  SELECT * FROM Tickets
  WHERE AssignedToUserId = @userId
  ORDER BY CreatedAt DESC, Id DESC
`);

function getTicketsByUserId(userId) {
  return getTicketsByUserIdStatement.all({ userId });
}

const getTicketsByUserIdAndStatusStatement = db.prepare(`
  SELECT * FROM Tickets
  WHERE AssignedToUserId = @userId AND Status = @status
  ORDER BY CreatedAt DESC, Id DESC
`);

function getTicketsByUserIdAndStatus(userId, status) {
  return getTicketsByUserIdAndStatusStatement.all({ userId, status });
}

const getAllTicketsByStatusStatement = db.prepare(`
  SELECT * FROM Tickets
  WHERE Status = @status
  ORDER BY CreatedAt DESC, Id DESC
`);

function getAllTicketsByStatus(status) {
  return getAllTicketsByStatusStatement.all({ status });
}

const getUnassignedNewTicketsStatement = db.prepare(`
  SELECT * FROM Tickets
  WHERE Status = @status AND AssignedToUserId IS NULL
  ORDER BY CreatedAt DESC, Id DESC
`);

function getUnassignedNewTickets() {
  return getUnassignedNewTicketsStatement.all({ status: 0});
}

const getUsersStatement = db.prepare(`
    SELECT * FROM USERS;
    `);

function getUsers(){
    return getUsersStatement.all();
}


module.exports = {
  TICKET_STATUS,
  TICKET_PRIORITY,
  insertUser,
  insertTicket,
  insertTicketHistory,
  getTicketStatusString,
  getTicketsByUserId,
  getTicketsByUserIdAndStatus,
  getAllTicketsByStatus,
  getUnassignedNewTickets,
  getUsers
};
