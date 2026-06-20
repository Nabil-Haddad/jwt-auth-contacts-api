const express = require('express');
const dotenv = require('dotenv').config();
const errorHandler = require('./middlewares/errorHandler.js');
const connectDB = require('./config/dbConnection.js');

connectDB();

const app = express();
const port = process.env.PORT || 5000;

//MiddleWares
app.use(express.json());
app.use('/api/contacts' , require('./Routes/Contact.route.js'));
app.use('/api/users' , require('./Routes/user.route.js'));
app.use(errorHandler);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});