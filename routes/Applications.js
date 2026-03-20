const router = require("express").Router();
const Application = require("../models/Application");
const auth = require("../middleware/authMiddleware");

// APPLY TO JOB
router.post("/", auth, async (req, res) => {
  const app = await Application.create({
    jobId: req.body.jobId,
    userId: req.user.userId,
    resume: req.body.resume
  });

  res.json(app);
});

// GET USER APPLICATIONS
router.get("/", auth, async (req, res) => {
  const apps = await Application.find({ userId: req.user.userId }).populate("jobId");
  res.json(apps);
});

module.exports = router;