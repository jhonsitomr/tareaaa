const express = require('express');
const app = express();
app.use(express.json());

let productos = [];

// GET - Ver productos
app.get('/productos', (req, res) => {
    res.json(productos);
});

// POST - Agregar producto
app.post('/productos', (req, res) => {
    productos.push(req.body);
    res.json({ mensaje: 'Producto agregado' });
});

// Ruta que solo permite GET
app.get('/info', (req, res) => {
    res.json({ mensaje: 'Solo GET funciona aquí' });
});

// Error 405 para otros métodos en /info
app.post('/info', (req, res) => {
    res.status(405).json({ error: 'Método no permitido' });
});

app.listen(3000, () => {
    console.log('Servidor en puerto 3000');
});