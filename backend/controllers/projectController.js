const ProjectModel = require("../models/projectModel");

const getProjects = (req, res) => {

    ProjectModel.getAllProjects((err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            data: result
        });

    });

};
const addProject = (req, res) => {

    ProjectModel.addProject(

        req.body,

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false,
                    message: err.message

                });

            }

            res.status(201).json({

                success: true,
                message: "Project Added Successfully",

                id: result.insertId,

                project_code: result.projectCode

            });

        }

    );

};
const getProjectById = (req, res) => {

    const id = req.params.id;

    ProjectModel.getProjectById(id, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            data: result[0]
        });

    });

};
const updateProject = (req, res) => {

    const id = req.params.id;

    ProjectModel.updateProject(id, req.body, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "Project Updated Successfully"
        });

    });

};

module.exports = {
    getProjects,
    addProject,
    getProjectById,
    updateProject
};
