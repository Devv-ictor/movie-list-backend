const express = require("express");
const router = express.Router();
const {
  getFavorites,
  addFavorite,
  removeFavorite,
  getSharedList,
  generateShareLink,
} = require("../controllers/favoritesController");

router.get("/:sessionId", getFavorites);
router.post("/:sessionId", addFavorite);
router.delete("/:sessionId/:movieId", removeFavorite);
router.get("/:sessionId/share", generateShareLink);
router.get("/shared/:shareId", getSharedList);

module.exports = router;
