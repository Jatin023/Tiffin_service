require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

connectDB();

app.use('/api/auth', require('./routes/auth'));
app.use('/api/tiffins', require('./routes/tiffins'));
app.use('/api/menu', require('./routes/menu'));
const subscriptionRoutes = require("./routes/subscription");
app.use("/api/subscriptions", subscriptionRoutes);


const PORT = process.env.PORT || 5000;  
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
