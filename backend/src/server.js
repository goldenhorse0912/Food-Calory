const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const { authMiddleware } = require('./middleware/authMiddleware');

dotenv.config();   // must come first
connectDB();

const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Simple Calories App API Running...');
});
app.use("/api/food", authMiddleware, require("./routes/foodRoutes"));
app.use("/api/report", authMiddleware, require("./routes/reportRoutes"));
app.get('/protected', authMiddleware, (req, res) => {
    res.json({ message: `You are logged in as ${req.user.role}` });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
