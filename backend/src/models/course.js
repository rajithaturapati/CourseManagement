const db = require('../config/db');

const createCourse = (name, description, instructor, callback) => {
  const query = `INSERT INTO courses (name, description, instructor) VALUES (?, ?, ?)`;
  db.run(query, [name, description, instructor], function(err) {
    callback(err, this.lastID);
  });
};

const getAllCourses = (callback) => {
  db.all(`SELECT * FROM courses`, [], callback);
};

const getCourseById = (id, callback) => {
  db.get(`SELECT * FROM courses WHERE id = ?`, [id], callback);
};

const updateCourse = (id, name, description, instructor, callback) => {
  const query = `UPDATE courses SET name = ?, description = ?, instructor = ? WHERE id = ?`;
  db.run(query, [name, description, instructor, id], function(err) {
    callback(err, this.changes);
  });
};

const deleteCourse = (id, callback) => {
  const query = `DELETE FROM courses WHERE id = ?`;
  db.run(query, [id], function(err) {
    callback(err, this.changes);
  });
};

module.exports = { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse };
