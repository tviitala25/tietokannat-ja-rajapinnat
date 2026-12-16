const db = require('../db');

const opiskelija = {
  getAll: function (callback) {
    db.query('SELECT * FROM opiskelija')
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  getOne: function (id, callback) {
    db.query('SELECT * FROM opiskelija WHERE idOpiskelija = ?', [id])
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  add: function (data, callback) {
    db.query(
      'INSERT INTO opiskelija (Etunimi, Sukunimi, Osoite, Luokkatunnus) VALUES (?, ?, ?, ?)',
      [data.Etunimi, data.Sukunimi, data.Osoite, data.Luokkatunnus]
    )
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  },

  update: function (id, data, callback) {
    db.query(
      'UPDATE opiskelija SET Etunimi = ?, Sukunimi = ?, Osoite = ?, Luokkatunnus = ? WHERE idOpiskelija = ?',
      [data.Etunimi, data.Sukunimi, data.Osoite, data.Luokkatunnus, id]
    )
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  },

  delete: function (id, callback) {
    db.query('DELETE FROM opiskelija WHERE idOpiskelija = ?', [id])
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  }
};

module.exports = opiskelija;