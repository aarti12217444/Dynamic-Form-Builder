import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateForm from "./pages/CreateForm";
import ViewForms from "./pages/ViewForms";
import FillForm from "./pages/FillForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ViewForms />} />
        <Route path="/create" element={<CreateForm />} />
        <Route path="/form/:id" element={<FillForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
