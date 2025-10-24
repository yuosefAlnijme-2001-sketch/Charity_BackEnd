const express = require("express");
const SliderRouter = require("./sliderRouter");
const ProjectRouter = require("./projectRouter");
const ProgramRouter = require("./programRouter");
const AuthRouter = require("./authRouter");

const router = express.Router();

router.use("/slider", SliderRouter);
router.use("/project", ProjectRouter);
router.use("/program", ProgramRouter);
router.use("/auth", AuthRouter);
module.exports = router;
