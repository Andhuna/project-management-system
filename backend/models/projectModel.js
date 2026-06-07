const db = require("../config/db");

const getAllProjects = (callback) => {
    const sql = "SELECT * FROM projects ORDER BY id DESC";

    db.query(sql, (err, result) => {
        callback(err, result);
    });
};
const addProject = (project, callback) => {

    const insertSql = `
        INSERT INTO projects
        (
            title,
            category,
            status,
            company,
            contact,
            start_date,
            finish_date,
            description,
            project_manager,
            general
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(

        insertSql,

        [
            project.title,
            project.category,
            project.status,
            project.company,
            project.contact,
            project.start_date,
            project.finish_date,
            project.description,
            project.project_manager,
            project.general
        ],

        (err, result) => {

            if (err) {
                return callback(err);
            }

            const projectId = result.insertId;

            const projectCode =
                "PRJ" + String(projectId).padStart(6, "0");

            const updateSql =
                "UPDATE projects SET project_code=? WHERE id=?";

            db.query(

                updateSql,

                [projectCode, projectId],

                (updateErr) => {

                    if (updateErr) {
                        return callback(updateErr);
                    }

                    callback(null, {
                        insertId: projectId,
                        projectCode: projectCode
                    });

                }

            );

        }

    );

};
const getProjectById = (id, callback) => {

    const sql = "SELECT * FROM projects WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        callback(err, result);
    });

};
const updateProject = (id, project, callback) => {

    const sql = `
        UPDATE projects
        SET
            title = ?,
            category = ?,
            status = ?,
            company = ?,
            contact = ?,
            start_date = ?,
            finish_date = ?,
            description = ?,
            project_manager = ?,
            general = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            project.title,
            project.category,
            project.status,
            project.company,
            project.contact,
            project.start_date,
            project.finish_date,
            project.description,
            project.project_manager,
            project.general,
            id
        ],
        (err, result) => {
            callback(err, result);
        }
    );

};
module.exports = {
    getAllProjects,
    addProject,
    getProjectById,
    updateProject

};
