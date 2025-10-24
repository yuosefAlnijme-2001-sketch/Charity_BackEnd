const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ProjectSchema = new Schema(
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
    const imageUrl = `${process.env.BASE_URL}/project/${doc.image}`;
    doc.image = imageUrl;
  }
};
ProjectSchema.post("init", function (doc) {
  setImageUrl(doc);
});
ProjectSchema.post("save", function (doc) {
  setImageUrl(doc);
});

const ProjectModels = mongoose.model("Project", ProjectSchema);

module.exports = ProjectModels;
