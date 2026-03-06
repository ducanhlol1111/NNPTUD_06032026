const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.create);
router.get('/', userController.getAll);
router.get('/:id', userController.getById);
router.put('/:id', userController.update);
router.delete('/:id', userController.softDelete);

router.post('/enable', userController.enableUser);
router.post('/disable', userController.disableUser);

module.exports = router;
