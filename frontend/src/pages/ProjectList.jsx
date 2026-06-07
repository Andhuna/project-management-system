import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";
export default function ProjectList() {
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    useEffect(() => {
    loadProjects();
    }, []);

    const loadProjects = async () => {
        try {

            const response = await api.get("/projects");
             setProjects(response.data.data);
        } catch (error) {
            console.log(error);
        }
    };
  return (
    <>
<div className="card search-card">
  <div className="search-row">

    <div className="search-group">
      <label>Search Category</label>
      <select>
        <option>Select</option>
        <option>SEO</option>
        <option>General</option>
        <option>Web App</option>
        <option>Mobile App</option>
      </select>
    </div>

    <div className="search-group">
      <label>Select Status</label>
      <select>
        <option>Select</option>
        <option>Active</option>
        <option>WIP</option>
        <option>Completed</option>
        <option>Pending</option>
      </select>
    </div>

    <div className="search-button">
      <button className="search-btn">Go</button>
    </div>

  </div>
</div>
<div className="card">

        <div className="top-bar">
          <h3>Project List</h3>

          <button className="add-btn"
            onClick={() => navigate("/add-project")}
          >
            Add New
          </button>
        </div>

        <table>
  <thead>
    <tr>
      <th>ID</th>
      <th>Edit</th>
      <th>Code</th>
      <th>Title</th>
      <th>Company</th>
      <th>Contact</th>
      <th>Category</th>
      <th>Status</th>
    </tr>
  </thead>

  <tbody>

    {projects.map((project) => (

        <tr key={project.id}>

            <td>{project.id}</td>

            <td>

                <button
                    className="edit-btn"
                    onClick={() => navigate(`/project-edit/${project.id}`)}
                >
                    ✏️
                </button>

            </td>

            <td>{project.project_code}</td>

            <td>{project.title}</td>

            <td>{project.company}</td>

            <td>{project.contact}</td>

            <td>{project.category}</td>

            <td>{project.status}</td>

        </tr>

    ))}

</tbody>
</table>

      </div>
    </>
  );
}