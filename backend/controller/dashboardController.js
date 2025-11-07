const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");

const getAllHolding =  async (req, res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
}

const getAllPosition = async (req, res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
}

const getAllOreder = async (req, res) => {
    let allorders = await OrdersModel.find({});
    res.json(allorders);
};

const newOrder = async (req, res) => {
    let newOrder = new OrdersModel({
        name: req.body.name,
        qty: req.body.qty,
        price: req.body.price,
        mode: req.body.mode,
    });
    newOrder.save();
    res.send("Order saved!");
}

module.exports = {getAllHolding, getAllPosition, getAllOreder, newOrder} ;