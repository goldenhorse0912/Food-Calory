const authMiddleware = (req, res, next) => {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
        return res.status(401).json({ error: "Access denied. No token." });
    }

    if (token === process.env.USER_TOKEN) {
        req.user = { id: "user1", role: "user" };
        return next();
    }

    if (token === process.env.ADMIN_TOKEN) {
        req.user = { id: "admin1", role: "admin" };
        return next();
    }

    res.status(403).json({ error: "Invalid or unauthorized token" });
};

module.exports = { authMiddleware }