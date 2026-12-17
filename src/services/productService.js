
const repository = require('../repositories/productRepository');
const createService = require('./baseService');

module.exports = createService(repository, 'id_products');
