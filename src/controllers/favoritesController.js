const FavoriteList = require("../models/FavoriteList");
const { v4: uuidv4 } = require("uuid");

const getFavorites = async (req, res) => {
  try {
    const { sessionId } = req.params;

    let favoriteList = await FavoriteList.findOne({ sessionId });

    if (!favoriteList) {
      favoriteList = new FavoriteList({
        shareId: uuidv4(),
        sessionId,
        movies: [],
      });
      await favoriteList.save();
    }

    res.json(favoriteList);
  } catch (error) {
    console.error("Erro ao buscar favoritos:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};

const addFavorite = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const movieData = req.body;

    let favoriteList = await FavoriteList.findOne({ sessionId });

    if (!favoriteList) {
      favoriteList = new FavoriteList({
        shareId: uuidv4(),
        sessionId,
        movies: [],
      });
    }

    const movieExists = favoriteList.movies.some(
      (movie) => movie.id === movieData.id
    );

    if (movieExists) {
      return res.status(400).json({ message: "Filme já está nos favoritos" });
    }

    favoriteList.movies.push(movieData);
    await favoriteList.save();

    res.status(201).json(favoriteList);
  } catch (error) {
    console.error("Erro ao adicionar favorito:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};

const removeFavorite = async (req, res) => {
  try {
    const { sessionId, movieId } = req.params;

    const favoriteList = await FavoriteList.findOne({ sessionId });

    if (!favoriteList) {
      return res.status(404).json({ message: "Lista não encontrada" });
    }

    favoriteList.movies = favoriteList.movies.filter(
      (movie) => movie.id != movieId
    );
    await favoriteList.save();

    res.json(favoriteList);
  } catch (error) {
    console.error("Erro ao remover favorito:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};

const getSharedList = async (req, res) => {
  try {
    const { shareId } = req.params;

    const favoriteList = await FavoriteList.findOne({ shareId });

    if (!favoriteList) {
      return res
        .status(404)
        .json({ message: "Lista compartilhada não encontrada" });
    }

    res.json({
      shareId: favoriteList.shareId,
      movies: favoriteList.movies,
      createdAt: favoriteList.createdAt,
    });
  } catch (error) {
    console.error("Erro ao buscar lista compartilhada:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};

const generateShareLink = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const favoriteList = await FavoriteList.findOne({ sessionId });

    if (!favoriteList) {
      return res.status(404).json({ message: "Lista não encontrada" });
    }

    const shareLink = `${
      process.env.FRONTEND_URL || "http://localhost:3000"
    }/shared/${favoriteList.shareId}`;

    res.json({
      shareId: favoriteList.shareId,
      shareLink,
    });
  } catch (error) {
    console.error("Erro ao gerar link de compartilhamento:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite,
  getSharedList,
  generateShareLink,
};
