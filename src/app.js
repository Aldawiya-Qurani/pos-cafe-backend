
const express = require('express');
const cors = require('cors');
const path = require('path');

const config = require('./config');
const { requireAuth } = require('./middleware/auth');
const { loginLimiter } = require('./middleware/rateLimit');
const { errorHandler } = require('./middleware/errorHandler');
const { uploadSingle } = require('./utils/upload');

// Handlers
const authHandler = require('./handlers/authHandler');
const categoryHandler = require('./handlers/categoryHandler');
const productHandler = require('./handlers/productHandler');
const orderHandler = require('./handlers/orderHandler');
const orderDetailHandler = require('./handlers/orderDetailHandler');
const paymentHandler = require('./handlers/paymentHandler');

const app = express();

// Middleware utama
app.use(cors());
app.use(express.json());

// AUTH ROUTES

// Register dan Login
app.post('/api/auth/register', authHandler.register);
app.post('/api/auth/login', loginLimiter, authHandler.login);

// Profile (membutuhkan login)
app.get('/api/profile', requireAuth, authHandler.profile);
app.put('/api/profile', requireAuth, authHandler.updateProfile);
app.put('/api/profile/password', requireAuth, authHandler.updatePassword);

// CATEGORY ROUTES

app.get('/api/categories', requireAuth, categoryHandler.getAll);
app.get('/api/categories/:id', requireAuth, categoryHandler.getById);
app.post('/api/categories', requireAuth, categoryHandler.create);
app.put('/api/categories/:id', requireAuth, categoryHandler.update);
app.delete('/api/categories/:id', requireAuth, categoryHandler.delete);

// PRODUCT ROUTES

app.get('/api/products', requireAuth, productHandler.getAll);
app.get('/api/products/:id', requireAuth, productHandler.getById);
app.post('/api/products', requireAuth, productHandler.create);
app.put('/api/products/:id', requireAuth, productHandler.update);
app.delete('/api/products/:id', requireAuth, productHandler.delete);

// ORDER ROUTES


app.get('/api/orders', requireAuth, orderHandler.getAll);
app.get('/api/orders/:id', requireAuth, orderHandler.getById);
app.post('/api/orders', requireAuth, orderHandler.create);
app.put('/api/orders/:id', requireAuth, orderHandler.update);
app.delete('/api/orders/:id', requireAuth, orderHandler.delete);

// ORDER DETAIL ROUTES

app.get('/api/order-details', requireAuth, orderDetailHandler.getAll);
app.get('/api/order-details/:id', requireAuth, orderDetailHandler.getById);
app.post('/api/order-details', requireAuth, orderDetailHandler.create);
app.put('/api/order-details/:id', requireAuth, orderDetailHandler.update);
app.delete('/api/order-details/:id', requireAuth, orderDetailHandler.delete);

// PAYMENT ROUTES

app.get('/api/payments', requireAuth, paymentHandler.getAll);
app.get('/api/payments/:id', requireAuth, paymentHandler.getById);
app.post('/api/payments', requireAuth, paymentHandler.create);
app.put('/api/payments/:id', requireAuth, paymentHandler.update);
app.delete('/api/payments/:id', requireAuth, paymentHandler.delete);

// STATIC FILE

// Menampilkan foto yang sudah diupload
app.use('/uploads', express.static(path.resolve(config.uploadDir)));

// HEALTH CHECK

app.get('/healthz', (req, res) => {
    res.sendStatus(200);
});

// ERROR HANDLER

app.use(errorHandler);

module.exports = app;
