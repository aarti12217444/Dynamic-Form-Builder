const Form = require("../models/Form");
const Response = require("../models/Response");

// CREATE FORM TEMPLATE
exports.createForm = async (req, res) => {
  try {
    const { title, fields } = req.body;

    if (!title || !fields || fields.length === 0) {
      return res.status(400).json({ message: "Title and fields are required" });
    }

    const form = await Form.create({ title, fields });
    res.status(201).json(form);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL FORMS
exports.getForms = async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.json(forms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE FORM BY ID
exports.getFormById = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);

    if (!form) {
      return res.status(404).json({ message: "Form not found" });
    }

    res.json(form);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SUBMIT FORM RESPONSE
exports.submitResponse = async (req, res) => {
  try {
    const { answers } = req.body;

    if (!answers) {
      return res.status(400).json({ message: "Answers are required" });
    }

    const response = await Response.create({
      formId: req.params.id,
      answers
    });

    res.status(201).json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
