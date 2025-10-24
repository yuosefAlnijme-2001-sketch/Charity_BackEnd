const express = require("express");

const router = express.Router();

const {
  uploadProjectImage,
  resizeImage,
  createProject,
  GetAllProject,
  GetOneProject,
  UpdateProject,
  DeleteProject,
} = require("../services/projectContolls");
const {
  CreateProjectValidate,
  GetProjectValidate,
  UpdateProjectValidate,
  DeleteProjectValidate,
} = require("../utils/validator/projectValidation");

const authServices = require("../services/authControlls");

router
  .route("/")
  .post(
    authServices.protect,
    authServices.allowedTo("admin"),
    uploadProjectImage,
    resizeImage,
    CreateProjectValidate,
    createProject
  )
  .get(GetAllProject);
router
  .route("/:id")
  .get(GetProjectValidate, GetOneProject)
  .put(
    authServices.protect,
    authServices.allowedTo("admin"),
    uploadProjectImage,
    resizeImage,
    UpdateProjectValidate,
    UpdateProject
  )
  .delete(
    authServices.protect,
    authServices.allowedTo("admin"),
    DeleteProjectValidate,
    DeleteProject
  );

module.exports = router;
