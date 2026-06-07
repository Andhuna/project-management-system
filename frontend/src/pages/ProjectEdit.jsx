import {
    useLocation,
    useNavigate,
    useParams
} from "react-router-dom";
import "../styles/projectEdit.css";
import { useState, useEffect } from "react";
import api from "../services/api";


export default function ProjectEdit() {

    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const projectTitle = location.state?.title ?? "";
    const [formData, setFormData] = useState({
    title: projectTitle,
    category: "",
    status: "",
    company: "",
    contact: "",
    start_date: "",
    finish_date: "",
    description: "",
    project_manager: "",
    general: ""
});

     const handleChange = (e) => {

                const { name, value } = e.target;

                setFormData({
                    ...formData,
                    [name]: value
                });

        };

const handleSave = async () => {

    try {

        if (isEdit) {

            await api.put(
                `/projects/${id}`,
                formData
            );

            alert("Project Updated Successfully");

        } else {

            await api.post(
                "/projects",
                formData
            );

            alert("Project Created Successfully");

        }

        navigate("/");

    } catch (error) {

        console.log(error);

    }

};
useEffect(() => {

    if (isEdit) {
        loadProject();
    }

}, [isEdit, id]);

const loadProject = async () => {

    try {

        const response = await api.get(`/projects/${id}`);

        const data = response.data.data;

        setFormData({

            title: data.title || "",
            category: data.category || "",
            status: data.status || "",
            company: data.company || "",
            contact: data.contact || "",
            start_date: data.start_date || "",
            finish_date: data.finish_date || "",
            description: data.description || "",
            project_manager: data.project_manager || "",
            general: data.general || ""

        });

    } catch (error) {

        console.log(error);

    }

};
    return (

        <div className="project-edit-page">

            {/* Header */}

            <div className="edit-header">

                <h2>Project Details</h2>

                <div className="edit-buttons">

                   <button
                        className="save-btn"
                        onClick={handleSave}
                    >
                        Save
                    </button>

                    <button
                        className="back-btn"
                        onClick={() => navigate("/")}
                    >
                        Back To List
                    </button>

                </div>

            </div>

            {/* Card */}

            <div className="edit-card">

                <div className="edit-card-header">

                    <h3>Project Details</h3>


                </div>

                <div className="edit-card-body">

                    <div className="edit-form-grid">

                        <div className="form-group">

                            <label>
                                Title <span className="required">*</span>
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">

                            <label>
                                Category <span className="required">*</span>
                            </label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <option>Select</option>
                                <option>SEO</option>
                                <option>General</option>
                                <option>Web App</option>
                                <option>Mobile App</option>
                            </select>

                        </div>

                        <div className="form-group">

                            <label>Status</label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option>Select</option>
                                <option>Active</option>
                                <option>WIP</option>
                                <option>Completed</option>
                                <option>Pending</option>
                            </select>

                        </div>

                        <div className="form-group">

                            <label>Company</label>

                            <select
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                            >
                                <option>Select</option>
                                <option>UTS</option>
                                <option>JusPredict</option>
                                <option>Qbotica</option>
                                <option>NewMe</option>
                            </select>

                        </div>

                        <div className="form-group">

                            <label>Contact</label>

                            <input
                                type="text"
                                name="contact"
                                value={formData.contact}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Start Date</label>

                            <input
                                type="date"
                                name="start_date"
                                value={formData.start_date}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Estimated Finish Date</label>

                                <input
                                type="date"
                                name="finish_date"
                                value={formData.finish_date}
                                onChange={handleChange}
                                 />

                        </div>

                        <div className="form-group">

                            <label>Description</label>

                            <input
                                type="text"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Project Manager</label>

                            <input
                                type="text"
                                name="project_manager"
                                value={formData.project_manager}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>General</label>

                            <div className="radio-group">

                                <label>

                                    <input
                                    type="radio"
                                    name="general"
                                    value="Yes"
                                    checked={formData.general === "Yes"}
                                    onChange={handleChange}
                                />

                                    Yes

                                </label>

                                <label>

                                    <input
                                        type="radio"
                                        name="general"
                                        value="No"
                                        checked={formData.general === "No"}
                                        onChange={handleChange}
                                    />

                                    No

                                </label>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}
