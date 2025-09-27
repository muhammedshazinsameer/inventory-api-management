const express = require('express')
const route = express.Router()
const {getItem,addItem,updateItem,deleteItem} = require('../controller/ItemController')

route.get('/',getItem);
route.post('/',addItem);
route.put('/:id',updateItem);
route.delete('/:id',deleteItem)


module.exports = route;