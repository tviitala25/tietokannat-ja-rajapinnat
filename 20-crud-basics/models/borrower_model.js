const db = require('../db');

const borrower = {
  getAll: function (callback) {
    db.query('SELECT * FROM borrower')
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  getOne: function (id, callback) {
    db.query('SELECT * FROM borrower WHERE id_borrower = ?', [id])
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  add: function (borrowerData, callback) {
    db.query(
      'INSERT INTO borrower (streetaddress, fname, lname) VALUES (?, ?, ?)',
      [borrowerData.streetaddress, borrowerData.fname, borrowerData.lname]
    )
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  },

  update: function (id, borrowerData, callback) {
    db.query(
      'UPDATE borrower SET streetaddress = ?, fname = ?, lname = ? WHERE id_borrower = ?',
      [borrowerData.streetaddress, borrowerData.fname, borrowerData.lname, id]
    )
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  },

  delete: function (id, callback) {
    db.query('DELETE FROM borrower WHERE id_borrower = ?', [id])
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  }
};

module.exports = borrower;