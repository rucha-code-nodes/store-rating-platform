



import { Store, Rating, User } from '../models/index.js';

export const getStoreAnalytics = async (req, res) => {
  try {
    const store = await Store.findOne({ where: { owner_id: req.user.id } });
    if (!store) return res.status(404).json({ message: 'No store managed by this user' });

    const ratings = await Rating.findAll({
      where: { store_id: store.id },
      include: [{ model: User, as: 'user', attributes: ['name', 'email'] }]
    });

    const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
    const avg = ratings.length ? (sum / ratings.length).toFixed(1) : 0;

    res.json({ averageRating: avg, reviews: ratings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};