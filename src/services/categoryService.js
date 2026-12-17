
const repository = require('../repositories/categoryRepository');
const createService = require('./baseService');

module.exports = createService(repository, 'id_category');
