const express = require("express");
const router = express.Router();
const {
  createRegistration,
  getAllRegistrations,
} = require("../controllers/registrationController");

// POST /api/register
router.post("/register", createRegistration);

// GET /api/registrations
router.get("/registrations", getAllRegistrations);

module.exports = router;
