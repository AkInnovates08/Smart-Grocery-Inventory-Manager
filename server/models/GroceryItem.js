const mongoose = require("mongoose");

const grocerySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    itemName: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      default: 0
    },

    unit: {
      type: String,
      default: "pcs"
    },

    minStock: {
      type: Number,
      default: 5
    },

    expiryDate: {
      type: Date
    },

    isLowStock: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "GroceryItem",
  grocerySchema
);