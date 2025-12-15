const express = require('express');
const auth = require('../middleware/auth');
const { getItems, createItem, updateItem, deleteItem } = require('../controllers/itemController');

const router = express.Router();

router.use(auth);

router.get('/', getItems);
router.post('/', createItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

module.exports = router;




