const prisma = require('../db');
const createRepository = require('./baseRepository');

module.exports = createRepository(prisma.orderDetail, {
    order: true,
    product: true
});
