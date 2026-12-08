const express = require('express');

const app = express();
const PORT = 3000;

const db = require('./database/connection.js');
const dataAccess = require('./database/data-access/data-access.js');


app.get("/", (req, res) => {
  res.send("Hello from Express!");
});



//TICKET API
//GET

// GET all users
app.get('/users', (req, res) => {
  try{
    const users =  dataAccess.getUsers();
    res.status(200).json(users);
  }
  catch (error){
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
});

//GET TICKETS BY USER ID
app.get('/tickets/user/:userId', (req, res) => {
  try{
    const {userId} = req.params;
    const tickets =  dataAccess.getTicketsByUserId(userId);

    res.status(200).json(tickets);
  }
  catch (error){
     res.status(500).json({ message: 'Error fetching tickets', error: error.message });
     console.log(error);
  }
});

//GET TICKETS BY USER ID AND STATUS
app.get('/tickets/user/:userId/status/:status', (req, res) => {
  try{
    const {userId, status} = req.params;
    const tickets =  dataAccess.getTicketsByUserIdAndStatus(userId, status);

    res.status(200).json(tickets);
  }
  catch (error){
     res.status(500).json({ message: 'Error fetching tickets', error: error.message });
     console.log(error);
  }
});

//GET ALL TICKETS BY STATUS
app.get('/tickets/status/:status', (req, res) => {
  try{
    const {status} = req.params;
    const tickets =  dataAccess.getAllTicketsByStatus(status);

    res.status(200).json(tickets);
  }
  catch (error){
     res.status(500).json({ message: 'Error fetching tickets', error: error.message });
     console.log(error);
  }
});

//GET NEW UNASSIGNED TICKETS
app.get('/tickets/unassigned', (req, res) => {
  try{
    const tickets =  dataAccess.getUnassignedNewTickets();
    res.status(200).json(tickets);
  }
  catch (error){
     res.status(500).json({ message: 'Error fetching tickets', error: error.message });
     console.log(error);
  }
});



app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}/`);
});

/*
 insertUser,
  insertTicket,
  insertTicketHistory,
  getTicketStatusString,
  getTicketsByUserId,
  getTicketsByUserIdAndStatus,
  getAllTicketsByStatus,
  getUnassignedNewTickets,
  getUsers
*/