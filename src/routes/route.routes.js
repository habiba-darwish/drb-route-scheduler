const express = require("express");
const router = express.Router();

const routeController = require("../controllers/route.controller");
const { routeSchema } = require("../validations/routeValidation");
const validate = require("../middlewares/validate");

router.post("/", validate(routeSchema), routeController.addRoute);

module.exports = router;
