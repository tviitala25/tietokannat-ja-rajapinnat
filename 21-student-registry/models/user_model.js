const db = require('../db');
const bcrypt = require('bcryptjs');

const saltRounds = 10;

const user = {
  getAll: function (callback) {
    db.query('SELECT * FROM user')
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  getOne: function (username, callback) {
    db.query('SELECT * FROM user WHERE username = ?', [username])
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  add: function (userData, callback) {
    bcrypt.hash(userData.password, saltRounds, function (err, hash) {
      if (err) {
        return callback(err, null);
      }
      db.query(
        'INSERT INTO user (username, fname, password) VALUES (?, ?, ?)',
        [userData.username, userData.fname, hash]
      )
        .then((result) => callback(null, result))
        .catch((err) => callback(err, null));
    });
  },

  update: function (username, userData, callback) {
    bcrypt.hash(userData.password, saltRounds, function (err, hash) {
      if (err) {
        return callback(err, null);
      }
      db.query(
        'UPDATE user SET fname = ?, password = ? WHERE username = ?',
        [userData.fname, hash, username]
      )
        .then((result) => callback(null, result))
        .catch((err) => callback(err, null));
    });
  },

  delete: function (username, callback) {
    db.query('DELETE FROM user WHERE username = ?', [username])
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  }
};

module.exports = user;