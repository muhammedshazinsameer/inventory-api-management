const Item = require('../model/item')

// Get all inventory items
const getItem = async (req, res) => {
  try {
    const items = await Item.find()
    res.status(200).json(items)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Add a new inventory item
const addItem = async (req, res) => {
  try {
    const newItem = await Item.create(req.body)
    res.status(201).json(newItem)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Update item details by ID
const updateItem = async (req, res) => {
  try {
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' })
    }
    res.status(200).json(updatedItem)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Delete item by ID
const deleteItem = async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id)
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' })
    }
    res.status(204).send()
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

module.exports = {
  getItem,
  addItem,
  updateItem,
  deleteItem
}
