import express from "express";
const app = express();
// app.get("/", (req, res) => {
//     res.send('server ready');
//     });

app.get("/api/products", (req, res) => {
    const products = [
        { id: 1, name: 'Product 1', price: 10 },
        { id: 2, name: 'Product 2', price: 20 },
        { id: 3, name: 'Product 3', price: 30 },
    ];
    res.send(products);
    });
const PORT = process.env.PORT || 3000;
 app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
 });
