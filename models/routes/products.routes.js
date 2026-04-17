const express = require("express");
const router = express.Router();

const productsController = require("../../controller/products.controller");

// GET
router.get("/getProducts", productsController.allProducts);

// POST
router.post("/addProduct", productsController.createProduct);

// UPDATE
router.put("/updateProduct/:id", productsController.updateProduct);

// DELETE
router.delete("/deleteProduct/:id", productsController.deleteProduct);

module.exports = router;