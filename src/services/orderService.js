
const repository = require('../repositories/orderRepository');
const createService = require('./baseService');

module.exports = createService(repository, 'id_order');
