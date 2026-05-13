const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static(__dirname));

app.get('/api/v1/data', (req, res) => {
    const products = [
        { id: 1, name: "Flormar sheer up 013", price: 15, category: "Best Seller" },
        { id: 2, name: "Foundation Nars", price: 80, category: "Best Seller" },
        { id: 3, name: "Perfume", price: 90, category: "Best Seller" },
        { id: 4, name: "SKIN1004 CENTELLA", price: 18, category: "Sun Cream" }
    ];
    res.status(200).json({
        status: "success",
        results: products.length,
        data: products
    });
});
app.post('/api/v1/data', (req, res) => {
    const payload = req.body;

    console.log("Serverə gələn məlumat:", payload);
    res.status(201).json({
        status: "created",
        message: "Məlumat server tərəfindən uğurla qəbul edildi.",
        receivedData: payload
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`[SERVER]: Safina Care&Beauty sistemi http://localhost:${PORT} ünvanında aktivdir.`);
});