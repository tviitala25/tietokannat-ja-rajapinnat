const opintojakso = require('../models/opintojakso_model');

exports.getAllOpintojakso = function (request, response) {
  opintojakso.getAll(function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.getOneOpintojakso = function (request, response) {
  opintojakso.getOne(request.params.id, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.addOpintojakso = function (request, response) {
  opintojakso.add(request.body, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.updateOpintojakso = function (request, response) {
  opintojakso.update(request.params.id, request.body, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.deleteOpintojakso = function (request, response) {
  opintojakso.delete(request.params.id, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};