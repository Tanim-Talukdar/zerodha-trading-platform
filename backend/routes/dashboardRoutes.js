const { getAllHolding, getAllOreder, getAllPosition, newOrder } = require( "../controller/dashboardController");

const { Router } = require("express");

const router = Router();

router.route("/allHoldings").get(getAllHolding)
router.route("/allPositions").get(getAllPosition)
router.route("/allOrders").get(getAllOreder)
router.route("/newOrder").post(newOrder)

module.exports = router;