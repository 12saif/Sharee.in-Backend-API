const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: [true, "Image URL must be provided"]
    },
    price: {
        type: Number,
        required: [true, "Price must be provided"]
    },
    description: {
        type: String,
        required: [true, "Product description is required"]
    },
    category: {
        type: String,
        required: [true, "Product category is required"]
    },
    rating: {
        type: Number,
        default: 4.9,
        min: 0,
        max: 5
    },
    reviews: {
        type: Number,
        default: 0,
        min: 0
    },
    featured: {
        type: Boolean,
        default: false
    },
    brand: {
        type: String,
        required: [true, "Brand is required"]
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
    company: {
        type: String,
        enum: {
            values: ["ikea", "liddy", "marcos", "caressa"],
            message: `{VALUE} is not supported`
        }
    }
});

module.exports = mongoose.model("Product", productSchema);
