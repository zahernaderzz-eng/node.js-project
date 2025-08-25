const express = require('express');
const router = express.Router();
const path = require('path');
const rootDir = require('../util/path');

const bodyParser = require('body-parser');
const products = [];

router.use(bodyParser.urlencoded({ extended: false }));

router.get('/add-product', (req, res, next) => {

  res.render('add-product', { pageTitle: 'add product', path: '/admin/add-product' });


})
router.post('/add-product', (req, res, next) => {
  products.push({ title: req.body.title })
  res.redirect('/');
})



exports.Routes = router;
exports.products = products;
