const router = require("express").Router();
const ctrl = require("../controllers/orderController");
router.post("/", ctrl.checkout);
router.get("/", ctrl.getOrders);
router.get("/:id", ctrl.getOrderById);
router.patch("/:id", ctrl.updateOrderStatus);
module.exports = router;