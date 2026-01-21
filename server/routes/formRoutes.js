const express = require("express");
const router = express.Router();

const {
  createForm,
  getForms,
  getFormById,
  submitResponse
} = require("../controllers/formController");

// form template APIs
router.post("/", createForm);
router.get("/", getForms);
router.get("/:id", getFormById);

// response API
router.post("/:id/submit", submitResponse);

module.exports = router;
