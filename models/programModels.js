const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ProgramSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      minLength: 3,
      unique: [true, "Title Project is Required"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    description: {
      type: String,
      minLength: 12,
    },
    image: String,
  },
  { new: true }
);
const setImageUrl = (doc) => {
  if (doc.image) {
    const imageUrl = `${process.env.BASE_URL}/program/${doc.image}`;
    doc.image = imageUrl;
  }
};
ProgramSchema.post("init", function (doc) {
  setImageUrl(doc);
});
ProgramSchema.post("save", function (doc) {
  setImageUrl(doc);
});
const ProgramModels = mongoose.model("Program", ProgramSchema);

module.exports = ProgramModels;
