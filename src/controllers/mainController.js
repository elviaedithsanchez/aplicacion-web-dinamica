const axios = require('axios');
const Favorite = require('../models/Favorite');

const mainController = {
  getHome: async (req, res) => {
    try {
      const response = await axios.get('https://dummyjson.com/quotes?limit=12');
      const mediaItems = response.data.quotes.map(item => ({
        id: item.id,
        title: item.author,
        body: `"${item.quote}"`
      }));
      res.render('home', { mediaItems });
    } catch (error) {
      console.error('Error fetching external API:', error);
      res.render('home', { error: 'Error al cargar las historias.' });
    }
  },

  getFavorites: async (req, res) => {
    try {
      const favorites = await Favorite.findAll({ 
        where: { claps: { [require('sequelize').Op.gt]: 0 } },
        order: [['claps', 'DESC']],
        raw: true 
      });
      res.render('favorites', { favorites });
    } catch (error) {
      console.error('Error fetching favorites:', error);
      res.render('favorites', { error: 'Error al cargar la colección.' });
    }
  },

  clapQuote: async (req, res) => {
    try {
      const { externalId, title, body } = req.body;
      const [quote, created] = await Favorite.findOrCreate({
        where: { externalId: externalId.toString() },
        defaults: { title, body, claps: 0 }
      });
      
      await quote.increment('claps');
      
      // Redirect back to the same page (referer) to allow multiple claps
      res.redirect(req.get('referer'));
    } catch (error) {
      console.error('Error clapping:', error);
      res.redirect('/');
    }
  },
  
  removeFavorite: async (req, res) => {
      try {
          const { id } = req.params;
          await Favorite.destroy({ where: { id } });
          res.redirect('/favorites');
      } catch (error) {
          console.error('Error removing favorite:', error);
          res.redirect('/favorites');
      }
  }
};

module.exports = mainController;
