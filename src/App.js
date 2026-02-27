import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import StudentTable from "./pages/StudentTable";
import CreateStudent from "./pages/CreateStudent";
import EditStudent from "./pages/EditStudent";
import ViewDetails from "./pages/ViewDetails";




function App() {
  return (
    <Router>

      <Layout>  

        <Routes>
          <Route path="/" element={<StudentTable />} />
          <Route path="/student/create" element={<CreateStudent />} />
          <Route path="/student/edit/:studentid" element={<EditStudent />} />
          <Route path="/student/view/:studentid" element={<ViewDetails />} />
        </Routes>

      </Layout>

    </Router>
  );
}

export default App;