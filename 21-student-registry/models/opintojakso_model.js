const db = require('../db');

const opintojakso = {
  getAll: function (callback) {
    db.query('SELECT * FROM opintojakso')
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  getOne: function (id, callback) {
    db.query('SELECT * FROM opintojakso WHERE idOpintojakso = ?', [id])
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  add: function (data, callback) {
    db.query(
      'INSERT INTO opintojakso (Koodi, Laajuus, Nimi) VALUES (?, ?, ?)',
      [data.Koodi, data.Laajuus, data.Nimi]
    )
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  },

  update: function (id, data, callback) {
    db.query(
      'UPDATE opintojakso SET Koodi = ?, Laajuus = ?, Nimi = ? WHERE idOpintojakso = ?',
      [data.Koodi, data.Laajuus, data.Nimi, id]
    )
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  },

  delete: function (id, callback) {
    db.query('DELETE FROM opintojakso WHERE idOpintojakso = ?', [id])
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  }
};

module.exports = opintojakso;