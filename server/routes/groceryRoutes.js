const express =
require("express");

const router =
express.Router();

const protect =
require("../middleware/authMiddleware");

const {
addItem,
getItems,
getItemById,
updateItem,
deleteItem,
increaseStock,
decreaseStock,
getLowStockItems
} =
require("../controllers/groceryController");

router.post(
"/",
protect,
addItem
);

router.get(
"/",
protect,
getItems
);

router.get(
"/low-stock",
protect,
getLowStockItems
);

router.get(
"/:id",
protect,
getItemById
);

router.put(
"/:id",
protect,
updateItem
);

router.delete(
"/:id",
protect,
deleteItem
);

router.put(
"/increase/:id",
protect,
increaseStock
);

router.put(
"/decrease/:id",
protect,
decreaseStock
);

module.exports =
router;
