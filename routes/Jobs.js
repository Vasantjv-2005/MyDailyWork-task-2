const router = require("express").Router();
const Job = require("../models/Job");
const Application = require("../models/Application");
const auth = require("../middleware/authMiddleware");

// CREATE JOB
router.post("/", async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating job" });
  }
});

// GET ALL JOBS
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching jobs" });
  }
});

// GET SINGLE JOB
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    res.json(job);
  } catch {
    res.status(500).json({ message: "Error fetching job" });
  }
});

// APPLY TO JOB
router.post("/:id/apply", auth, async (req, res) => {
  try {
    console.log('Apply request received for job:', req.params.id);
    console.log('User from token:', req.user);
    
    // Check if job exists
    const job = await Job.findById(req.params.id);
    if (!job) {
      console.log('Job not found:', req.params.id);
      return res.status(404).json({ message: "Job not found" });
    }

    console.log('Job found:', job.title);

    // Check if already applied
    const existingApplication = await Application.findOne({
      jobId: req.params.id,
      userId: req.user.userId,
    });

    if (existingApplication) {
      console.log('User already applied to this job');
      return res.status(400).json({ message: "Already applied to this job" });
    }

    // Create application
    const application = await Application.create({
      jobId: req.params.id,
      userId: req.user.userId,
    });

    console.log('Application created successfully:', application._id);
    res.status(201).json({ message: "Application submitted successfully" });
  } catch (err) {
    console.error("Application error:", err);
    res.status(500).json({ message: "Error submitting application" });
  }
});

// DELETE JOB
router.delete("/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted" });
  } catch {
    res.status(500).json({ message: "Error deleting job" });
  }
});

module.exports = router;