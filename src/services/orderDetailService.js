
const repository = require('../repositories/orderDetailRepository');
const createService = require('./baseService');

module.exports = createService(repository, 'id_detail');
