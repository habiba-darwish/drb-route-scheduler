const express = require("express");
const router = express.Router();

const driverController = require("../controllers/driver.controller");
const { driverSchema } = require("../validations/driverValidation");
const validate = require("../middlewares/validate");

router.post("/", validate(driverSchema), driverController.AddDriver);
router.get("/:id/history", driverController.getDriverHistory);

module.exports = router;
