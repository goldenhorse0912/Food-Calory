const express = require("express");
const FoodEntry = require("../models/FoodEntryModel");
const router = express.Router();
const dayjs = require("dayjs");

const CALORIE_LIMIT = parseInt(process.env.CALORIE_LIMIT || "2100");

// @route POST /api/food
router.post("/", async (req, res) => {
    try {
        const { foodName, calories, dateTime, excludeFromCalculation } = req.body;

        if (!foodName || !calories) {
            return res.status(400).json({ error: "Food name and calories required" });
        }

        const newEntry = new FoodEntry({
            userId: req.user.id,
            foodName,
            calories,
            dateTime: dateTime || new Date(),
            excludeFromCalculation: excludeFromCalculation || false,
        });

        const saved = await newEntry.save();
        res.json(saved);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// @route GET /api/food
// @desc Get food entries + daily totals + warnings
router.get("/", async (req, res) => {
    try {
        let { dateFrom, dateTo } = req.query;

        let filter = {};
        if (req.user.role === "user") {
            filter.userId = req.user.id;
        }

        if (dateFrom || dateTo) {
            filter.dateTime = {};
            if (dateFrom) filter.dateTime.$gte = dayjs(dateFrom).startOf("day").toDate();
            if (dateTo) filter.dateTime.$lte = dayjs(dateTo).endOf("day").toDate();
        }

        const entries = await FoodEntry.find(filter).sort({ dateTime: -1 });

        // Calculate daily totals (excluding cheated items)
        const totals = {};
        const warnings = {};
        entries.forEach(entry => {
            if (!entry.excludeFromCalculation) {
                const day = dayjs(entry.dateTime).format("YYYY-MM-DD");
                totals[day] = (totals[day] || 0) + entry.calories;
                if (totals[day] > CALORIE_LIMIT) {
                    warnings[day] = true;
                }
            }
        });

        res.json({ entries, dailyTotals: totals, warnings });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// PUT & DELETE unchanged from Day 2...
router.put("/:id", async (req, res) => {
    try {
        const entry = await FoodEntry.findById(req.params.id);
        if (!entry) return res.status(404).json({ error: "Entry not found" });

        if (req.user.role !== "admin" && entry.userId !== req.user.id) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        const { foodName, calories, dateTime, excludeFromCalculation } = req.body;
        if (foodName) entry.foodName = foodName;
        if (calories) entry.calories = calories;
        if (dateTime) entry.dateTime = dateTime;
        if (excludeFromCalculation !== undefined)
            entry.excludeFromCalculation = excludeFromCalculation;

        const updated = await entry.save();
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const entry = await FoodEntry.findById(req.params.id);
        if (!entry) return res.status(404).json({ error: "Entry not found" });

        if (req.user.role !== "admin" && entry.userId !== req.user.id) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        await entry.deleteOne();
        res.json({ message: "Entry deleted" });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
