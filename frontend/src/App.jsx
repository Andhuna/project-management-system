import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ProjectList from "./pages/ProjectList";
import AddProject from "./pages/AddProject";
import ProjectEdit from "./pages/ProjectEdit";
import "./styles/app.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<MainLayout />}>

          {/* Project List */}
          <Route index element={<ProjectList />} />

          {/* Add Project */}
          <Route
            path="add-project"
            element={<AddProject />}
          />

          {/* Edit Project */}
          <Route
            path="project-edit/:id"
            element={<ProjectEdit />}
          />
           {/* Add Project */}
          <Route
            path="project-add"
            element={<ProjectEdit />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}


export default App;