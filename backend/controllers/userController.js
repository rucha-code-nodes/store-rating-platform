

import { Store, Rating, sequelize } from '../models/index.js';
import { Op } from 'sequelize'; 

export const getStoresForUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const { search, sortBy = 'name', order = 'ASC' } = req.query; // Added query support
    
    let whereClause = {};
    if (search) {
      whereClause = {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } }
        ]
      };
    }

    const stores = await Store.findAll({
      where: whereClause,
      attributes: [
        'id', 'name', 'address',
        [sequelize.fn('COALESCE', sequelize.fn('AVG', sequelize.col('Ratings.rating')), 0), 'overallRating']
      ],
      include: [{ model: Rating, attributes: [] }],
      group: ['Store.id', 'Store.name', 'Store.address'],
      order: [[sortBy, order]] // Added sorting capability
    });

    const userRatings = await Rating.findAll({ where: { user_id: userId } });
    const ratingMap = {};
    userRatings.forEach(r => { ratingMap[r.store_id] = r.rating; });

    const results = stores.map(store => ({
      ...store.toJSON(),
      overallRating: parseFloat(store.get('overallRating')) || 0,
      userRating: ratingMap[store.id] || null
    }));

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// export const getStoresForUser = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const stores = await Store.findAll({
//       attributes: [
//         'id', 'name', 'address',
//         [sequelize.fn('AVG', sequelize.col('Ratings.rating')), 'overallRating']
//       ],
//       include: [{ model: Rating, attributes: [] }],
//       group: ['Store.id']
//     });

//     const userRatings = await Rating.findAll({ where: { user_id: userId } });
//     const ratingMap = {};
//     userRatings.forEach(r => { ratingMap[r.store_id] = r.rating; });

//     const results = stores.map(store => ({
//       ...store.toJSON(),
//       overallRating: parseFloat(store.get('overallRating')) || 0,
//       userRating: ratingMap[store.id] || null
//     }));

//     res.json(results);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

export const submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    const [userRating, created] = await Rating.findOrCreate({
      where: { user_id: userId, store_id: storeId },
      defaults: { rating }
    });

    if (!created) {
      userRating.rating = rating;
      await userRating.save();
    }
    res.json({ message: 'Rating updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};