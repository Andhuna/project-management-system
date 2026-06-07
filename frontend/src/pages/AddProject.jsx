import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function AddProject() {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
  return (
    <div className="project-page">

      <div className="breadcrumb">
        Home / ProjectDetails
      </div>

      <div className="key-details-card">

        <div className="card-title">
          Key Details
        </div>

        <div className="card-content">

          <label>
            Title <span className="required">*</span>
          </label>

          <input
            type="text"
            className="project-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />

          <div className="button-group">

            <button
                className="save-btn"
                onClick={() =>
                    navigate("/project-add", {
                        state: { title }
                    })
                }
            >
                Save & Continue
            </button>

            <button className="list-btn"
             onClick={() => navigate("/")}>
              Go To List
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}