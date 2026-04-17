const productsModel = require("../models/products.model");

// GET ALL API
const allProducts = (req, res) => {
    res.status(200).json(productsModel);
};

// POST API
const createProduct = (req, res) => {

    const { productName, description, Stock } = req.body || {};

    if (!productName || !description || Stock === undefined) {
        return res.status(400).json({
            success: false,
            message: "Please provide productName, description and Stock"
        });
    }

    // Create new product
    const newProduct = {
        productId: productsModel.length + 1,
        productName,
        description,
        Stock
    };

    // Add to array
    productsModel.push(newProduct);

    // Success response
    res.status(201).json({
        success: true,
        message: "Product added successfully",
        data: newProduct
    });
};

// UPDATE PRODUCT
const updateProduct = (req, res) => {
    const id = parseInt(req.params.id);

    const { productName, description, Stock } = req.body || {};

    const product = productsModel.find(data => data.productId === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    product.productName = productName || product.productName;
    product.description = description || product.description;
    product.Stock = Stock !== undefined ? Stock : product.Stock;

    res.status(200).json(product);
};


// DELETE PRODUCT
const deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);

    const index = productsModel.findIndex(data => data.productId === id);

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    productsModel.splice(index, 1);

    res.status(200).json({ message: "Product deleted" });
};

module.exports = {allProducts,createProduct,updateProduct,deleteProduct};