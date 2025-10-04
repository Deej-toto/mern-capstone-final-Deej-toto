require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth');
const recipesRoutes = require('./routes/recipes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
app.set('io', io);

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipesRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

io.on('connection', socket => {
  socket.on('joinRecipeRoom', recipeId => socket.join(recipeId));
  socket.on('leaveRecipeRoom', recipeId => socket.leave(recipeId));
});

const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> server.listen(PORT, ()=> console.log('Server running on', PORT)))
  .catch(err => console.error('Mongo error', err));
