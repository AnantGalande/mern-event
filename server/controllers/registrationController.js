const Registration = require("../models/Registration");

// POST /api/register — save a new registration
const createRegistration = async (req, res) => {
  try {
    const { name, email, phone, eventName } = req.body;

    if (!name || !email || !phone || !eventName) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const registration = new Registration({ name, email, phone, eventName });
    const saved = await registration.save();
    res.status(201).json({ message: "Registration successful!", data: saved });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/registrations — fetch all registrations
const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ date: -1 });
    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { createRegistration, getAllRegistrations };
