const express = require('express');
const cors = require('cors');
require('dotenv').config();

const registerRoute = require('./routes/auth/register');
const loginRoute = require('./routes/auth/login');
const coursesRoute = require('./routes/courses');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth/register', registerRoute);
app.use('/api/auth/login', loginRoute);
app.use('/api/courses', coursesRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
