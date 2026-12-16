const opiskelija = require('../models/opiskelija_model');

exports.getAllOpiskelija = function (request, response) {
  opiskelija.getAll(function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.getOneOpiskelija = function (request, response) {
  opiskelija.getOne(request.params.id, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.addOpiskelija = function (request, response) {
  opiskelija.add(request.body, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.updateOpiskelija = function (request, response) {
  opiskelija.update(request.params.id, request.body, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.deleteOpiskelija = function (request, response) {
  opiskelija.delete(request.params.id, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};