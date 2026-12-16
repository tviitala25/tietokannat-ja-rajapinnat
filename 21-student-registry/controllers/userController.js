const user = require('../models/user_model');

exports.getAllUsers = function (request, response) {
  user.getAll(function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.getOneUser = function (request, response) {
  user.getOne(request.params.username, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.addUser = function (request, response) {
  user.add(request.body, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.updateUser = function (request, response) {
  user.update(request.params.username, request.body, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};

exports.deleteUser = function (request, response) {
  user.delete(request.params.username, function (err, dbResult) {
    if (err) {
      response.json(err);
    } else {
      response.json(dbResult);
    }
  });
};