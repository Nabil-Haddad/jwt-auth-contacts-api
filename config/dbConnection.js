const mongoose = require('mongoose');


const connectDB = async () => {
  try { 
    const connect = await mongoose.connect(process.env.ConnectionString);
    console.log(`MongoDB connected: ${connect.connection.host} ,${connect.connection.name}`);
  } catch (error) {
    console.error(`Error connecting to database: ${error.message}`);
    process.exit(1);
  }
}


module.exports = connectDB;