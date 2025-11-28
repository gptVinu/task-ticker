const express = require('express');
const cors = require('cors');
const app = express();

//env file data import
const dotenv = require('dotenv');
dotenv.config(); //load the environment variables
const PORT = process.env.PORT || 5000;

//database and middleware
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');
// const bodyParser = require('body-parser');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

// Middleware
app.use(cors({
    origin:'http://localhost:3000',
    credentials:true
}));
app.use(express.json());

// routes
app.use('/task-ticker/auth', authRoutes);
app.use('/task-ticker/tasks', taskRoutes);
app.use(errorHandler);

//start server when database connected...
(async () => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Database connection failed:', err);
        process.exit(1); // Exit the process with failure
    }
})();