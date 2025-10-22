// The main entry point of the application. It typically sets up the server (e.g., using Express), connects to the database, imports routes, and starts listening for requests.

const express =  require('express');
const dotenv = require('dotenv');
// const connectDB = require('./config/db');
const cors = require('cors');
const mongoose = require('mongoose');

dotenv.config();
console.log('Loading MONGO_URI:', process.env.MONGO_URI);

const app = express();

// --- 🎯 New Request Logging Middleware ---
const requestLogger = (req, res, next) => {
    // Log the current timestamp, HTTP method, and URL
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // IMPORTANT: Call next() to pass control to the next middleware/route handler
};

// Connect to MongoDB
// connectDB();
app.use(express.json());
app.use(cors());
app.use(requestLogger);

// --- Simple route for testing ---
app.get('/', (req, res) => {
    res.send('API is running...');
})
mongoose.connect(process.env.MONGO_URI)
    
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

app.listen(process.env.PORT || 5000, () => ('Server is running on port 5000'));