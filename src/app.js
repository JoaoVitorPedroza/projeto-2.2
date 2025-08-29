
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');


dotenv.config();

const connectDB = require('./config/db');
const userRoutes = require('./routes/user.route');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


connectDB();

app.use('/', userRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});