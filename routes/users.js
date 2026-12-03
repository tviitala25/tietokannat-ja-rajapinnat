var express = require('express');
var router = express.Router();

// Middleware-funktio (ajetaan ennen reittejä, kutsuu next(), jotta pyyntö jatkaa eteenpäin)
router.use(function (req, res, next) {
  console.log('Users middleware called:', req.method, req.originalUrl);
  next();
});

// GET-metodi
router.get('/example', function (req, res) {
  console.log('I am example');
  res.send('I am example');
});

// GET-metodi yhdellä parametrilla
router.get('/example/:name', function (req, res) {
  res.send('Hello ' + req.params.name);
});

// GET-metodi kahdella parametrilla
router.get('/example2/:firstName/:lastName', function (req, res) {
  res.send('Hello ' + req.params.firstName + ' ' + req.params.lastName);
});

// POST-metodi
router.post('/', function (req, res) {
  console.log(req.body);
  res.send(req.body);
});

module.exports = router;
