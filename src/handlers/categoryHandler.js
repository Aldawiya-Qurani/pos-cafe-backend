
const service = require('../services/categoryService');
const createHandler = require('./baseHandler');

module.exports = createHandler(service);
