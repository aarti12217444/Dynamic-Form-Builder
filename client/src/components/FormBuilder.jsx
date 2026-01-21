import { useState } from "react";
import API from "../services/api";

const FormBuilder = () => {
  const [title, setTitle] = useState("");
  const [fields, setFields] = useState([]);

  const addField = () => {
    setFields([
      ...fields,
      { label: "", type: "text", required: false, options: [] }
    ]);
  };

  const updateField = (index, key, value) => {
    const updated = [...fields];
    updated[index][key] = value;
    setFields(updated);
  };

  const saveForm = async () => {
    if (!title || fields.length === 0) {
      alert("Title and at least one field required");
      return;
    }

    try {
      await API.post("/forms", { title, fields });
      alert("Form saved successfully");
      setTitle("");
      setFields([]);
    } catch (err) {
      console.error(err);
      alert("Error saving form");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white text-center">
              <h4 className="mb-0">Dynamic Form Builder</h4>
            </div>

            <div className="card-body">
              {/* Form Title */}
              <div className="mb-4">
                <label className="form-label fw-bold">Form Title</label>
                <input
                  className="form-control"
                  placeholder="Enter form title"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>

              {/* Add Field Button */}
              <div className="d-flex justify-content-end mb-3">
                <button className="btn btn-outline-primary" onClick={addField}>
                  + Add Field
                </button>
              </div>

              {/* Fields */}
              {fields.map((field, index) => (
                <div key={index} className="border rounded p-3 mb-3 bg-light">
                  <div className="row g-2">
                    <div className="col-md-5">
                      <label className="form-label">Label</label>
                      <input
                        className="form-control"
                        placeholder="Field label"
                        value={field.label}
                        onChange={e =>
                          updateField(index, "label", e.target.value)
                        }
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Type</label>
                      <select
                        className="form-select"
                        value={field.type}
                        onChange={e =>
                          updateField(index, "type", e.target.value)
                        }
                      >
                        <option value="text">Text</option>
                        <option value="number">Number</option>
                        <option value="date">Date</option>
                        <option value="select">Select</option>
                      </select>
                    </div>

                    <div className="col-md-3 d-flex align-items-end">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={field.required}
                          onChange={e =>
                            updateField(
                              index,
                              "required",
                              e.target.checked
                            )
                          }
                        />
                        <label className="form-check-label">
                          Required
                        </label>
                      </div>
                    </div>
                  </div>

                  {field.type === "select" && (
                    <div className="mt-2">
                      <label className="form-label">
                        Options (comma separated)
                      </label>
                      <input
                        className="form-control"
                        placeholder="e.g. CSE, ECE, ME"
                        onChange={e =>
                          updateField(
                            index,
                            "options",
                            e.target.value.split(",")
                          )
                        }
                      />
                    </div>
                  )}
                </div>
              ))}

              {/* Save Button */}
              <div className="text-center mt-4">
                <button
                  className="btn btn-success px-5"
                  onClick={saveForm}
                >
                  Save Form
                </button>
              </div>
            </div>

            <div className="card-footer text-center text-muted small">
              MERN Dynamic Form Builder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormBuilder;
