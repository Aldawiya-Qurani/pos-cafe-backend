
const service = require('../services/orderService');
const createHandler = require('./baseHandler');

module.exports = createHandler(service);
