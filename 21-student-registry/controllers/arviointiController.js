const arviointi = require('../models/arviointi_model');

exports.getAllArviointi = function (request, response) {
  arviointi.getAll(function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.getOneArviointi = function (request, response) {
  arviointi.getOne(request.params.id, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.addArviointi = function (request, response) {
  arviointi.add(request.body, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.updateArviointi = function (request, response) {
  arviointi.update(request.params.id, request.body, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.deleteArviointi = function (request, response) {
  arviointi.delete(request.params.id, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};