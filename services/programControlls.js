const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler");

const Program = require("../models/programModels");
const Factor = require("./handelFactor");
const { uploadSingleImage } = require("../middlewares/uploadMiddleware");

exports.uploadProgramImage = uploadSingleImage("image");

// controler in width and hight and qulty
exports.resizeImage = asyncHandler(async (req, res, next) => {
  const filename = `program-${uuidv4()}-${Date.now()}.jpeg`;

  if (req.file) {
    await sharp(req.file.buffer)
      .resize(600, 600)
      .toFormat("jpeg")
      .toFormat("jpg")
      .jpeg({ quality: 100 })
      .toFile(`uploads/program/${filename}`);

    // Save image into our db
    req.body.image = filename;
  }
  next();
});

//@desc Create Program
//@route POST /api/project
//@access Private

exports.createProgram = Factor.createOne(Program);

//@desc Get Programs
//@route GET /api/programs
//@access Public
exports.GetAllProgram = Factor.getAll(Program);

//@desc Get Program
//@route GET /api/program
//@access Bublic
exports.GetOneProgram = Factor.getOne(Program);

//@desc Update Program
//@route put /api/program
//@access Private
exports.UpdateProgram = Factor.updateOne(Program);

//@desc Delete Program
//@route delete /api/program
//@access Private
exports.DeleteProgram = Factor.deleteOne(Program);
