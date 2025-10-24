const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler");

const Slider = require("../models/SliderModel");
const Factor = require("./handelFactor");
const { uploadSingleImage } = require("../middlewares/uploadMiddleware");

exports.uploadSliderImage = uploadSingleImage("image");

// controler in width and hight and qulty
exports.resizeImage = asyncHandler(async (req, res, next) => {
  const filename = `slider-${uuidv4()}-${Date.now()}.jpeg`;

  if (req.file) {
    await sharp(req.file.buffer)
      .resize(600, 600)
      .toFormat("jpeg")
      .toFormat("jpg")
      .jpeg({ quality: 100 })
      .toFile(`uploads/slider/${filename}`);

    // Save image into our db
    req.body.image = filename;
  }
  next();
});

//@desc Create Slider
//@route POST /api/slider
//@access Private

exports.createSlider = Factor.createOne(Slider);

//@desc Get Sliderss
//@route GET /api/sliders
//@access Public
exports.GetAllSlider = Factor.getAll(Slider);

//@desc Get Slider
//@route GET /api/slider
//@access Bublic
exports.GetOneSlider = Factor.getOne(Slider);

//@desc Update Slider
//@route put /api/slider
//@access Private
exports.UpdateSlider = Factor.updateOne(Slider);

//@desc Delete Slider
//@route delete /api/slider
//@access Private
exports.DeleteSlider = Factor.deleteOne(Slider);
