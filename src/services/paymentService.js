
const repository = require('../repositories/paymentRepository');
const createService = require('./baseService');

module.exports = createService(repository, 'id_payment');
