import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

const FormList = () => {
  const [forms, setForms] = useState([]);

  useEffect(() => {
    API.get("/forms")
      .then(res => setForms(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-5">
      <h3 className="mb-4">Available Forms</h3>

      {forms.length === 0 && <p>No forms created yet.</p>}

      <ul className="list-group">
        {forms.map(form => (
          <li key={form._id} className="list-group-item d-flex justify-content-between">
            <span>{form.title}</span>
            <Link className="btn btn-sm btn-primary" to={`/form/${form._id}`}>
              Fill Form
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FormList;
