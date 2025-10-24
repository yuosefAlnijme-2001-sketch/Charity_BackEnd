const express = require("express");

const router = express.Router();

const {
  uploadSliderImage,
  resizeImage,
  createSlider,
  GetAllSlider,
  GetOneSlider,
  UpdateSlider,
  DeleteSlider,
} = require("../services/sliderControlls");
const {
  CreateSliderValidate,
  GetSliderValidate,
  DeleteSliderValidate,
  UpdateSliderValidate,
} = require("../utils/validator/sliderVlidation");

const authServices = require("../services/authControlls");

router
  .route("/")
  .post(
    authServices.protect,
    authServices.allowedTo("admin"),
    uploadSliderImage,
    resizeImage,
    CreateSliderValidate,
    createSlider
  )
  .get(GetAllSlider);
router
  .route("/:id")
  .get(GetSliderValidate, GetOneSlider)
  .put(
    authServices.protect,
    authServices.allowedTo("admin"),
    uploadSliderImage,
    resizeImage,
    UpdateSliderValidate,
    UpdateSlider
  )
  .delete(
    authServices.protect,
    authServices.allowedTo("admin"),
    DeleteSliderValidate,
    DeleteSlider
  );

module.exports = router;
