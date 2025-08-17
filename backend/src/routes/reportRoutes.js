const express = require("express");
const router = express.Router();
const FoodEntry = require("../models/FoodEntryModel");
const dayjs = require("dayjs");

// @route GET /api/report
// @desc Admin-only report
router.get("/", async (req, res) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ error: "Access denied. Admins only." });
    }

    try {
        const now = dayjs();
        const sevenDaysAgo = now.subtract(7, "day").toDate();
        const fourteenDaysAgo = now.subtract(14, "day").toDate();

        // Last 7 days entries
        const last7 = await FoodEntry.find({ dateTime: { $gte: sevenDaysAgo } });

        // Previous 7 days (day -14 to -7)
        const prev7 = await FoodEntry.find({
            dateTime: { $gte: fourteenDaysAgo, $lt: sevenDaysAgo },
        });

        // Average calories per user in last 7 days (excluding cheated items)
        const validEntries = last7.filter(e => !e.excludeFromCalculation);

        const userTotals = {};
        validEntries.forEach(entry => {
            if (!userTotals[entry.userId]) userTotals[entry.userId] = 0;
            userTotals[entry.userId] += entry.calories;
        });

        const avgCalories =
            Object.values(userTotals).reduce((a, b) => a + b, 0) /
            (Object.keys(userTotals).length || 1);

        res.json({
            entriesLast7Days: last7.length,
            entriesPrevious7Days: prev7.length,
            avgCaloriesPerUserLast7Days: avgCalories,
        });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
