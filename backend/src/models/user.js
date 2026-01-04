const db = require('../config/db');

const createUser = (name, email, password, callback) => {
  const query = `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`;
  db.run(query, [name, email, password], function (err) {
    callback(err, this.lastID);
  });
};

const getUserByEmail = (email, callback) => {
  const query = `SELECT * FROM users WHERE email = ?`;
  db.get(query, [email], callback);
};

module.exports = { createUser, getUserByEmail };
