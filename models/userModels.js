const mongoose = require("mongoose");
const bcript = require("bcryptjs");

const Schema = mongoose.Schema;

const UserSchema = new Schema(
  {
    name: {
      type: String,
      minlength: 3,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      lowercase: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      required: [true, "Email is required"],
      unique: [true, "email is unique"],
    },
    password: {
      type: String,
      trim: true,
      required: [true, "Pssword is required"],
      minlength: [3, "Too short password"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { new: true }
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcript.hash(this.password, 12);
  next();
});

const UserModel = mongoose.model("User", UserSchema);

module.exports = UserModel;
