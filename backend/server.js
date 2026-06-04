// const express = require('express');
// const cors = require('cors');
// const { sequelize } = require('./models');
// const { protect } = require('./middleware/auth');

// const authCtrl = require('./controllers/authController');
// const adminCtrl = require('./controllers/adminController');
// const userCtrl = require('./controllers/userController');
// const storeCtrl = require('./controllers/storeController');

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Auth Open Routes
// app.post('/api/auth/signup', authCtrl.register);
// app.post('/api/auth/login', authCtrl.login);
// app.put('/api/auth/password', protect(), authCtrl.updatePassword);

// // Admin Module Routes
// app.get('/api/admin/stats', protect(['Admin']), adminCtrl.getDashboardStats);
// app.post('/api/admin/users', protect(['Admin']), adminCtrl.createUser);
// app.get('/api/admin/users', protect(['Admin']), adminCtrl.getAllUsers);
// app.post('/api/admin/stores', protect(['Admin']), adminCtrl.addStore);
// app.get('/api/admin/stores', protect(['Admin']), adminCtrl.getAllStores);

// // User Module Routes
// app.get('/api/user/stores', protect(['User']), userCtrl.getStoresForUser);
// app.post('/api/user/rate', protect(['User']), userCtrl.submitRating);

// // Store Owner Routes
// app.get('/api/store/analytics', protect(['StoreOwner']), storeCtrl.getStoreAnalytics);

// const PORT = process.env.PORT || 5000;
// sequelize.sync().then(() => {
//   app.listen(PORT, () => console.log(`Server executing safely on port ${PORT}`));
// });




import express from 'express';
import cors from 'cors';
import { sequelize } from './models/index.js';
import { protect } from './middleware/auth.js';

import * as authCtrl from './controllers/authController.js';
import * as adminCtrl from './controllers/adminController.js';
import * as userCtrl from './controllers/userController.js';
import * as storeCtrl from './controllers/storeController.js';

const app = express();
app.use(cors());
app.use(express.json());

// Auth Open Routes
app.post('/api/auth/signup', authCtrl.register);
app.post('/api/auth/login', authCtrl.login);
app.put('/api/auth/password', protect(), authCtrl.updatePassword);

// Admin Module Routes
app.get('/api/admin/stats', protect(['Admin']), adminCtrl.getDashboardStats);
app.post('/api/admin/users', protect(['Admin']), adminCtrl.createUser);
app.get('/api/admin/users', protect(['Admin']), adminCtrl.getAllUsers);
app.post('/api/admin/stores', protect(['Admin']), adminCtrl.addStore);
app.get('/api/admin/stores', protect(['Admin']), adminCtrl.getAllStores);

// User Module Routes
app.get('/api/user/stores', protect(['User']), userCtrl.getStoresForUser);
app.post('/api/user/rate', protect(['User']), userCtrl.submitRating);

// Store Owner Routes
app.get('/api/store/analytics', protect(['StoreOwner']), storeCtrl.getStoreAnalytics);

const PORT = process.env.PORT || 5000;
sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Server executing safely on port ${PORT}`));
});