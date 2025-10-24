const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const SliderSchema = new Schema(
  {
    title: {
      type: String,
      unique: [true, "title unique"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    description: {
      type: String,
    },
    image: {
      type: String,
      required: [true, "Image required"],
    },
  },
  { new: true }
);

const setImageUrl = (doc) => {
  if (doc.image) {
    const imageUrl = `${process.env.BASE_URL}/slider/${doc.image}`;
    doc.image = imageUrl;
  }
};
SliderSchema.post("init", function (doc) {
  setImageUrl(doc);
});
SliderSchema.post("save", function (doc) {
  setImageUrl(doc);
});

const sliderModel = mongoose.model("Slider", SliderSchema);

module.exports = sliderModel;
