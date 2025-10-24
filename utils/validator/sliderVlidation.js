const { check } = require("express-validator");
const slugify = require("slugify");
const validMiddleware = require("../../middlewares/validMiddleware");

// Create Validation Slider
// Create Validation Slider - Debug Version
exports.CreateSliderValidate = [
  check("title")
    .exists()
    .withMessage("Title field is missing")
    .bail()
    .notEmpty()
    .withMessage("Please Inter Title Slider")
    .bail()
    .isString()
    .withMessage("Title must be a string")
    .bail()
    .isLength({ min: 3 })
    .withMessage("Title must be at least 3 characters")
    .bail()
    .custom((val, { req }) => {
      console.log("Title value:", val, "Type:", typeof val);
      if (val && typeof val === "string") {
        req.body.slug = slugify(val);
        console.log("Generated slug:", req.body.slug);
      }
      return true;
    }),
  validMiddleware,
];

exports.UpdateSliderValidate = [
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

exports.GetSliderValidate = [
  check("id").isMongoId().withMessage("Invalid Format Id"),
  validMiddleware,
];

exports.DeleteSliderValidate = [
  check("id").isMongoId().withMessage("Invalid Format Id"),
  validMiddleware,
];
