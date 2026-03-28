const router = require("express").Router();
const User = require("../models/User");

router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  res.json(user);
});

module.exports = router;