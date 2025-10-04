const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const recipesController = require('../controllers/recipesController');

router.post('/', auth, recipesController.createRecipe);
router.get('/:id', recipesController.getRecipe);
router.patch('/:id', auth, recipesController.updateRecipe);
router.delete('/:id', auth, recipesController.deleteRecipe);
router.get('/', recipesController.listRecipes);
router.post('/:id/comments', auth, recipesController.addComment);

module.exports = router;
