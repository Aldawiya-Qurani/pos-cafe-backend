
const service = require('../services/productService');
const createHandler = require('./baseHandler');

module.exports = createHandler(service);
