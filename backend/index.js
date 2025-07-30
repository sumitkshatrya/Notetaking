const cors = require('cors');
const connectToMongo = require('./db');
const express = require('express');

// Connect to MongoDB
connectToMongo();

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Available Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

// Start Server
app.listen(port, () => {
  console.log(`🟢 iNotebook backend listening at http://localhost:${port}`);
});
