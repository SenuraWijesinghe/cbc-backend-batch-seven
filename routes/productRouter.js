import express from 'express';
import {createProducts,deleteProduct,getProductId,getProducts, updateProduct } from '../controllers/productController.js';

const productRouter = express.Router();

productRouter.get("/",getProducts)
productRouter.post("/",createProducts)
productRouter.delete("/:productID",deleteProduct)
productRouter.put("/:productID",updateProduct)
productRouter.get("/:productID",getProductId)

export default productRouter;