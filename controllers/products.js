const Product = require('../models/product');

const getAllProducts = async (req, res) => {

    const { name } = req.query;
    const queryObject = {};

    if (name) {
        queryObject.name = { $regex: name, $options: 'i' }; // case-insensitive search
        console.log(queryObject.name);

    }

    const myData = await Product.find(queryObject).sort("-price");
    res.status(200).json({ myData });
}


const getAllProductsTesting = async (req, res) => {
    const myDataTesting = await Product.find(req.query);
    res.status(200).json({ myDataTesting });
}

module.exports = { getAllProducts, getAllProductsTesting }