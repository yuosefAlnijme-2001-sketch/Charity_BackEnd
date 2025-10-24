const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler");

const Project = require("../models/projectModel");
const Factor = require("./handelFactor");
const { uploadSingleImage } = require("../middlewares/uploadMiddleware");

exports.uploadProjectImage = uploadSingleImage("image");

// controler in width and hight and qulty
exports.resizeImage = asyncHandler(async (req, res, next) => {
  const filename = `project-${uuidv4()}-${Date.now()}.jpeg`;

  if (req.file) {
    await sharp(req.file.buffer)
      .resize(600, 600)
      .toFormat("jpeg")
      .toFormat("jpg")
      .jpeg({ quality: 100 })
      .toFile(`uploads/project/${filename}`);

    // Save image into our db
    req.body.image = filename;
  }
  next();
});

//@desc Create Project
//@route POST /api/project
//@access Private

exports.createProject = Factor.createOne(Project);

//@desc Get Projects
//@route GET /api/projects
//@access Public
exports.GetAllProject = Factor.getAll(Project);

//@desc Get Project
//@route GET /api/project
//@access Bublic
exports.GetOneProject = Factor.getOne(Project);

//@desc Update Project
//@route put /api/project
//@access Private
exports.UpdateProject = Factor.updateOne(Project);

//@desc Delete Project
//@route delete /api/project
//@access Private
exports.DeleteProject = Factor.deleteOne(Project);
