const prisma = require('../db');
const createRepository = require('./baseRepository');

module.exports = createRepository(prisma.order, {
    user: true,
    order_details: {
        include: {
            product: true
        }
    },
    payments: true
});
