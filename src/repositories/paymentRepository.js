const prisma = require('../db');
const createRepository = require('./baseRepository');

module.exports = createRepository(prisma.payment, {
    order: true
});
