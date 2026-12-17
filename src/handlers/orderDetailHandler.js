
const service = require('../services/orderDetailService');
const createHandler = require('./baseHandler');

module.exports = createHandler(service);
