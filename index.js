const express = require('express')
const { getConnection } = require('./db/connect-mongo-db');
const cors = require('cors');
require('dotenv').config();

const app = express()
const port = process.env.PORT || 4000

app.use(cors());

app.use(express.json());

getConnection();

app.use('/marca', require('./routes/marca'));
app.use('/tipoEquipo', require('./routes/tipoEquipo'));
app.use('/usuario', require('./routes/usuario'));
app.use('/estadoEquipo', require('./routes/estadoEquipo'));
app.use('/inventario', require('./routes/inventario'));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
