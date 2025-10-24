const { check } = require("express-validator");
const slugify = require("slugify");
const validMiddleware = require("../../middlewares/validMiddleware");

// Create Validation Project
exports.CreateProgramValidate = [
  check("title")
    .notEmpty()
    .withMessage("Please Inter Title")
    .trim()
    .custom((val, { req }) => {
      req.body.slug = slugify(val);
      return true;
    }),
  check("description")
    .notEmpty()
    .withMessage("Please Inter Description")
    .trim(),
  validMiddleware,
];

exports.UpdateProgramValidate = [
  check("id").isMongoId().withMessage("Invalid Format Id"),
  check("title")
    .optional()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ min: 3 })
    .withMessage("Title must be at least 3 characters")
    .custom((val, { req }) => {
      if (val) {
        req.body.slug = slugify(val);
      }
      return true;
    }),
  validMiddleware,
];

exports.GetProgramValidate = [
  check("id").isMongoId().withMessage("Invalid Format Id"),
  validMiddleware,
];

exports.DeleteProgramValidate = [
  check("id").isMongoId().withMessage("Invalid Format Id"),
  validMiddleware,
];
