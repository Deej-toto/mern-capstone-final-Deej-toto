const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const RecipeSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  ingredients: [String],
  steps: [String],
  tags: [String],
  images: [{ url: String, name: String }],
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date
});
module.exports = mongoose.model('Recipe', RecipeSchema);
