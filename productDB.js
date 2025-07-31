require("dotenv").config();
const connectDB = require("./db/connect");
const Product = require("./models/product");

const ProductJson = require("./products.json");

const start = async () => {
    try {
        await connectDB(process.env.MONGODB_URL);
        await Product.deleteMany(); // Clear existing products
        await Product.create(ProductJson);
        console.log("Products added on DB successfully ******************");

    } catch (error) {
        console.error("Error connecting to the database or creating product:", error);
    }
}

start();