const express = require('express');

const api = express();

api.use(express.json());

const ConsultaRoutes = require('./routes/ConsultaRoutes');
api.use('/consulta', ConsultaRoutes);

api.get('/teste', (req, res) => {
    res.send('Testando API');
});

api.listen(3000, () => {
    console.log('API is running on http://localhost:3000');
})