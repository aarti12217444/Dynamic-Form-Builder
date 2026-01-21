import { useEffect, useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";

const FormRenderer = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    API.get(`/forms/${id}`)
      .then(res => setForm(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (label, value) => {
    setAnswers({ ...answers, [label]: value });
  };

  const submitForm = async () => {
    try {
      await API.post(`/forms/${id}/submit`, { answers });
      alert("Form submitted successfully");
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div>
      <h2>{form.title}</h2>

      {form.fields.map((field, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <label>{field.label}</label>
          <br />

          {field.type !== "select" && (
            <input
              type={field.type}
              required={field.required}
              onChange={e => handleChange(field.label, e.target.value)}
            />
          )}

          {field.type === "select" && (
            <select
              required={field.required}
              onChange={e => handleChange(field.label, e.target.value)}
            >
              <option value="">Select</option>
              {field.options.map((opt, i) => (
                <option key={i} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}
        </div>
      ))}

      <button onClick={submitForm}>Submit</button>
    </div>
  );
};

export default FormRenderer;
