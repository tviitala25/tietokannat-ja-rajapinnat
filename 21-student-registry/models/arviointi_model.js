const db = require('../db');

const arviointi = {
  getAll: function (callback) {
    db.query('SELECT * FROM arviointi')
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  getOne: function (id, callback) {
    db.query('SELECT * FROM arviointi WHERE idArviointi = ?', [id])
      .then((rows) => callback(null, rows))
      .catch((err) => callback(err, null));
  },

  add: function (data, callback) {
    db.query(
      'INSERT INTO arviointi (Paivamaara, Arvosana, idOpiskelija, idOpintojakso) VALUES (?, ?, ?, ?)',
      [data.Paivamaara, data.Arvosana, data.idOpiskelija, data.idOpintojakso]
    )
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  },

  update: function (id, data, callback) {
    db.query(
      'UPDATE arviointi SET Paivamaara = ?, Arvosana = ?, idOpiskelija = ?, idOpintojakso = ? WHERE idArviointi = ?',
      [data.Paivamaara, data.Arvosana, data.idOpiskelija, data.idOpintojakso, id]
    )
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  },

  delete: function (id, callback) {
    db.query('DELETE FROM arviointi WHERE idArviointi = ?', [id])
      .then((result) => callback(null, result))
      .catch((err) => callback(err, null));
  }
};

module.exports = arviointi;