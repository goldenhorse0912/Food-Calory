const mongoose = require("mongoose");

const foodEntrySchema = new mongoose.Schema({
    userId: { type: String, required: true },
    foodName: { type: String, required: true },
    calories: { type: Number, required: true },
    dateTime: { type: Date, default: Date.now },
    excludeFromCalculation: { type: Boolean, default: false }
});

module.exports = mongoose.model("FoodEntry", foodEntrySchema);

