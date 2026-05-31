const GroceryItem =
require("../models/GroceryItem");

// Add Item

exports.addItem = async (
req,
res
) => {

try {


const data = {
  ...req.body,
  user: req.user.id
};

data.isLowStock =
  data.quantity <= data.minStock;

const item =
  await GroceryItem.create(data);

res.status(201).json(item);


} catch (error) {


res.status(500).json({
  message: error.message
});


}

};

// Get All Items

exports.getItems = async (
req,
res
) => {

try {


const items =
  await GroceryItem.find({
    user: req.user.id
  });

res.status(200).json(items);


} catch (error) {


res.status(500).json({
  message: error.message
});


}

};

// Get Single Item

exports.getItemById = async (
req,
res
) => {

try {


const item =
  await GroceryItem.findById(
    req.params.id
  );

if (!item) {

  return res.status(404).json({
    message: "Item not found"
  });

}

res.status(200).json(item);


} catch (error) {


res.status(500).json({
  message: error.message
});


}

};

// Update Item

exports.updateItem = async (
req,
res
) => {

try {


if (
  req.body.quantity !== undefined &&
  req.body.minStock !== undefined
) {

  req.body.isLowStock =
    req.body.quantity <=
    req.body.minStock;

}

const item =
  await GroceryItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true
    }
  );

if (!item) {

  return res.status(404).json({
    message: "Item not found"
  });

}

res.status(200).json(item);


} catch (error) {


res.status(500).json({
  message: error.message
});


}

};

// Delete Item

exports.deleteItem = async (
req,
res
) => {

try {


const item =
  await GroceryItem.findByIdAndDelete(
    req.params.id
  );

if (!item) {

  return res.status(404).json({
    message: "Item not found"
  });

}

res.status(200).json({
  message:
    "Item deleted successfully"
});


} catch (error) {


res.status(500).json({
  message: error.message
});


}

};

// Increase Stock

exports.increaseStock = async (
req,
res
) => {

try {


const { amount } = req.body;

const item =
  await GroceryItem.findById(
    req.params.id
  );

if (!item) {

  return res.status(404).json({
    message: "Item not found"
  });

}

item.quantity += amount;

item.isLowStock =
  item.quantity <= item.minStock;

await item.save();

res.status(200).json(item);


} catch (error) {


res.status(500).json({
  message: error.message
});


}

};

// Decrease Stock

exports.decreaseStock = async (
req,
res
) => {

try {


const { amount } = req.body;

const item =
  await GroceryItem.findById(
    req.params.id
  );

if (!item) {

  return res.status(404).json({
    message: "Item not found"
  });

}

if (
  item.quantity - amount < 0
) {

  return res.status(400).json({
    message:
      "Stock cannot be negative"
  });

}

item.quantity -= amount;

item.isLowStock =
  item.quantity <= item.minStock;

await item.save();

res.status(200).json(item);


} catch (error) {


res.status(500).json({
  message: error.message
});


}

};

// Low Stock Items

exports.getLowStockItems =
async (
req,
res
) => {

try {


const items =
  await GroceryItem.find({
    user: req.user.id,
    isLowStock: true
  });

res.status(200).json(items);


} catch (error) {

console.error(error);

  res.status(500).json({
    message: error.message
  });


}

};
