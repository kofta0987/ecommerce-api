const router = require("express").Router();
const ctrl = require("../controllers/cartController");
router.post("/", ctrl.addItem);
router.get("/", ctrl.getCart);
router.patch("/", ctrl.updateItem);
router.delete("/:productId", ctrl.removeItem);
router.delete("/", ctrl.clearCart);
module.exports = router;