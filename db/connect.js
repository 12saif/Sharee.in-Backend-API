const mongoose = require('mongoose');

const uri = "mongodb+srv://Sharee123:yBlBHGAgeBukutPR@shareeapi.gdofqlb.mongodb.net/ShareeAPI?retryWrites=true&w=majority&appName=ShareeAPI";

const connectDB = async () => {
    try {
      await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('MongoDB connected');
    } catch (err) {
      console.error(err.message);
      process.exit(1);
    }
  };

module.exports = connectDB;