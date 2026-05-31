const GroceryItem =
require("../models/GroceryItem");

exports.getDashboard =
async (req, res) => {

try {


console.log(
  "User:",
  req.user
);

const items =
  await GroceryItem.find({
    user: req.user.id
  });

console.log(
  "Items Found:",
  items.length
);

const totalItems =
  items.length;

const lowStockCount =
  items.filter(
    item => item.isLowStock
  ).length;

const expiringSoon =
  items.filter(item => {

    if (!item.expiryDate)
      return false;

    const expiry =
      new Date(
        item.expiryDate
      );

    const next7Days =
      new Date();

    next7Days.setDate(
      next7Days.getDate() + 7
    );

    return expiry <= next7Days;

  });

const categoryStats = {};

items.forEach(item => {

  const category =
    item.category ||
    "Unknown";

  categoryStats[
    category
  ] =
    (categoryStats[
      category
    ] || 0) + 1;

});

res.status(200).json({
  totalItems,
  lowStockCount,
  expiringSoonCount:
    expiringSoon.length,
  categoryStats
});


} catch (error) {

console.error(
  "Dashboard Error:"
);

console.error(error);

res.status(500).json({
  message:
    error.message
});


}

};
