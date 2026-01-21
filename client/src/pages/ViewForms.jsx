import FormList from "../components/FormList";
import { Link } from "react-router-dom";

const ViewForms = () => {
  return (
    <div>
      <div className="text-center mt-4">
        <Link className="btn btn-success" to="/create">
          Create New Form
        </Link>
      </div>

      <FormList />
    </div>
  );
};

export default ViewForms;
