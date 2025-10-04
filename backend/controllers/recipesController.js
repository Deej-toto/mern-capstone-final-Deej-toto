const Recipe = require('../models/Recipe');
const Comment = require('../models/Comment');

exports.createRecipe = async (req, res, next) => {
  try {
    const data = req.body;
    data.createdBy = req.user?.id;
    const r = await Recipe.create(data);
    const io = req.app.get('io');
    if (io) io.emit('recipe:created', r);
    res.status(201).json(r);
  } catch (e) { next(e); }
};

exports.getRecipe = async (req, res, next) => {
  try { const r = await Recipe.findById(req.params.id); res.json(r); } catch (e) { next(e); }
};

exports.updateRecipe = async (req, res, next) => {
  try {
    const updated = await Recipe.findByIdAndUpdate(req.params.id, { ...req.body, updatedAt: new Date() }, { new: true });
    const io = req.app.get('io');
    if (io) io.emit('recipe:updated', updated);
    res.json(updated);
  } catch (e) { next(e); }
};

exports.deleteRecipe = async (req, res, next) => {
  try { await Recipe.findByIdAndDelete(req.params.id); res.json({ success: true }); } catch (e) { next(e); }
};

exports.listRecipes = async (req, res, next) => {
  try {
    const q = {};
    if (req.query.tag) q.tags = req.query.tag;
    const list = await Recipe.find(q).sort({ createdAt: -1 }).limit(50);
    res.json(list);
  } catch (e) { next(e); }
};

exports.addComment = async (req, res, next) => {
  try {
    const c = await Comment.create({ recipeId: req.params.id, author: req.user.id, body: req.body.body });
    const io = req.app.get('io');
    if (io) io.to(req.params.id).emit('comment:added', c);
    res.status(201).json(c);
  } catch (e) { next(e); }
};
