const Product = require('../models/product');

const getAllProducts = async (req, res) => {

    const { name, sort, select } = req.query;
    const queryObject = {};

    if (name) {
        queryObject.name = { $regex: name, $options: 'i' }; // case-insensitive search
        console.log(queryObject.name);

    }

    let apiData = Product.find(queryObject)

    if (sort) {
        let sortFix = sort.split(",").join(" ");
        apiData = apiData.sort(sortFix)
    }
    if (select) {
        let selectFix = select.split(",").join(" ");
        apiData = apiData.select(selectFix)
    }

    let page = Number(req.query.page) || 1;
    let limit = Number(req.query.limit) || 10;

    let skip = (page - 1) * limit;

    apiData = apiData.skip(skip).limit(limit);

    console.log(queryObject)

    const Products = await apiData;
    res.status(200).json({ Products, nbHits: Products.length });
}


const getAllProductsTesting = async (req, res) => {
    const myDataTesting = await Product.find(req.query);
    res.status(200).json({ myDataTesting });
}

module.exports = { getAllProducts, getAllProductsTesting }