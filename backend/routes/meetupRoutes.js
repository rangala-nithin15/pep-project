const router = require("express").Router();
const Meetup = require("../models/Meetup");

router.post("/", async (req, res) => {
  const meetup = new Meetup(req.body);
  await meetup.save();
  res.json({ message: "Created" });
});

router.get("/", async (req, res) => {
  const meetups = await Meetup.find();
  res.json(meetups);
});

module.exports = router;