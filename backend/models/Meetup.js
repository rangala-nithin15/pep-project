const mongoose = require("mongoose");

const meetupSchema = new mongoose.Schema({
  title: String,
  date: String,
  time: String,
  link: String
});

module.exports = mongoose.model("Meetup", meetupSchema);