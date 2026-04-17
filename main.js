const express = require('express');
const app = express();

app.use(express.json());

const productsRoutes = require("./models/routes/products.routes");


app.use('/products', productsRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});

