const express = require("express");

const router = express.Router();

const {
  uploadProgramImage,
  resizeImage,
  createProgram,
  GetAllProgram,
  GetOneProgram,
  UpdateProgram,
  DeleteProgram,
} = require("../services/programControlls");
const {
  CreateProgramValidate,
  GetProgramValidate,
  UpdateProgramValidate,
  DeleteProgramValidate,
} = require("../utils/validator/programValidate");

const authServices = require("../services/authControlls");

router
  .route("/")
  .post(
    authServices.protect,
    authServices.allowedTo("admin"),
    uploadProgramImage,
    resizeImage,
    CreateProgramValidate,
    createProgram
  )
  .get(GetAllProgram);
router
  .route("/:id")
  .get(GetProgramValidate, GetOneProgram)
  .put(
    authServices.protect,
    authServices.allowedTo("admin"),
    uploadProgramImage,
    resizeImage,
    UpdateProgramValidate,
    UpdateProgram
  )
  .delete(
    authServices.protect,
    authServices.allowedTo("admin"),
    DeleteProgramValidate,
    DeleteProgram
  );

module.exports = router;
