const mongoose = require("mongoose");
const environment = process.env.NODE_ENV || "development";
var config = require("config");

require("dotenv").config();
const mongoString = process.env.DATABASE_URL;
//console.log("mongoString", mongoString);
mongoose.connect(mongoString);
const database = mongoose.connection;

database.on("error", (error) => {
  console.log(error);
});

database.once("connected", () => {
  console.log("Database Connected");
});

const db = {};


db.user = require("./user/user.model");

module.exports = db;
