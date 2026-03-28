const router = require("express").Router();
const multer = require("multer");
const File = require("../models/File");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/upload", upload.single("file"), async (req, res) => {
  const file = new File({
    title: req.body.title,
    fileUrl: req.file.filename
  });

  await file.save();
  res.json({ message: "Uploaded" });
});

router.get("/", async (req, res) => {
  const files = await File.find();
  res.json(files);
});

module.exports = router;