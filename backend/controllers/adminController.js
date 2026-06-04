


// import { User, Store, Rating, sequelize } from '../models/index.js';
// import bcrypt from 'bcryptjs';
// import { Op } from 'sequelize';

// export const getDashboardStats = async (req, res) => {
//   try {
//     const totalUsers = await User.count();
//     const totalStores = await Store.count();
//     const totalRatings = await Rating.count();
//     res.json({ totalUsers, totalStores, totalRatings });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// export const createUser = async (req, res) => {
//   try {
//     const { name, email, password, address, role } = req.body;
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await User.create({ name, email, password: hashedPassword, address, role });
//     res.status(201).json(user);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// export const addStore = async (req, res) => {
//   try {
//     const { name, email, address, owner_id } = req.body;
//     const store = await Store.create({ name, email, address, owner_id: owner_id || null });
//     res.status(201).json(store);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// export const getAllStores = async (req, res) => {
//   try {
//     const { search, sortBy = 'name', order = 'ASC' } = req.query;
//     let whereClause = {};
//     if (search) {
//       whereClause = {
//         [Op.or]: [
//           { name: { [Op.like]: `%${search}%` } },
//           { address: { [Op.like]: `%${search}%` } }
//         ]
//       };
//     }
//     const stores = await Store.findAll({
//       where: whereClause,
//       attributes: [
//         'id', 'name', 'email', 'address',
//         [sequelize.fn('AVG', sequelize.col('Ratings.rating')), 'overallRating']
//       ],
//       include: [{ model: Rating, attributes: [] }],
//       group: ['Store.id'],
//       order: [[sortBy, order]]
//     });
//     res.json(stores);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


// export const getAllUsers = async (req, res) => {
//   try {
//     const { search, sortBy = 'name', order = 'ASC' } = req.query;
//     let whereClause = {};

//     if (search) {
//       whereClause = {
//         [Op.or]: [
//           { name: { [Op.like]: `%${search}%` } },
//           { email: { [Op.like]: `%${search}%` } },
//           { address: { [Op.like]: `%${search}%` } },
//           { role: { [Op.like]: `%${search}%` } }
//         ]
//       };
//     }

//     const users = await User.findAll({
//       where: whereClause,
//       order: [[sortBy, order]],
//       // Explicitly pull the managed store data to check ratings in the front-end
//       include: [{ 
//         model: Store, 
//         as: 'managedStore', 
//         attributes: ['id', 'name', [sequelize.fn('AVG', sequelize.col('managedStore->Ratings.rating')), 'storeRating']],
//         include: [{ model: Rating, attributes: [] }]
//       }],
//       group: ['User.id', 'managedStore.id']
//     });
    
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };




import { User, Store, Rating, sequelize } from '../models/index.js';
import bcrypt from 'bcryptjs';
import { Op } from 'sequelize';

// HELPER VALIDATION FUNCTION (Matches Challenge Document Rules Exactly)
const validateUserData = (name, email, password, address) => {
  if (!name || name.length < 20 || name.length > 60) {
    throw new Error('Name must be between 20 and 60 characters long.');
  }
  if (!address || address.length > 400) {
    throw new Error('Address must not exceed 400 characters.');
  }
  
  // Standard email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    throw new Error('Invalid email format structure.');
  }

  // 8-16 chars, 1 uppercase, 1 special character
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,16}$/;
  if (!password || !passwordRegex.test(password)) {
    throw new Error('Password must be 8-16 characters with at least one uppercase letter and one special character.');
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    
    // Execute Challenge Form Validations
    validateUserData(name, email, password, address);

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(400).json({ error: 'Email already registered.' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, address, role });
    
    // Safety sanitation: do not return password string to front-end client
    const userResponse = user.toJSON();
    delete userResponse.password;

    res.status(201).json(userResponse);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const addStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    if (!name || !email || !address) {
      return res.status(400).json({ error: 'Name, email, and address are required.' });
    }

    // Verify Owner Role if ID provided
    if (owner_id) {
      const owner = await User.findByPk(owner_id);
      if (!owner || owner.role !== 'StoreOwner') {
        return res.status(400).json({ error: 'Assigned owner ID must exist and have the StoreOwner role.' });
      }
    }

    const store = await Store.create({ name, email, address, owner_id: owner_id || null });
    res.status(201).json(store);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', order = 'ASC' } = req.query;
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
        'id', 'name', 'email', 'address',
        [sequelize.fn('COALESCE', sequelize.fn('AVG', sequelize.col('Ratings.rating')), 0), 'overallRating']
      ],
      include: [{ model: Rating, attributes: [] }],
      // Fixed: Explicit group array parameters prevent strict SQL runtime rejection
      group: ['Store.id', 'Store.name', 'Store.email', 'Store.address'],
      order: [[sortBy, order]]
    });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export const getAllUsers = async (req, res) => {
  try {
    const { search, sortBy = 'name', order = 'ASC' } = req.query;
    let whereClause = {};

    if (search) {
      whereClause = {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } },
          { role: { [Op.like]: `%${search}%` } }
        ]
      };
    }

    const users = await User.findAll({
      where: whereClause,
      // CONSOLIDATED ATTRIBUTES FIXED HERE:
      attributes: [
        'id', 'name', 'email', 'address', 'role',
        [
          sequelize.literal(`(
            SELECT COALESCE(AVG(r.rating), 0)
            FROM ratings AS r
            WHERE r.store_id = \`managedStore\`.\`id\`
          )`),
          'storeRating'
        ]
      ],
      order: [[sortBy, order]],
      include: [{ 
        model: Store, 
        as: 'managedStore', 
        attributes: ['id', 'name'],
        include: [{ 
          model: Rating, 
          attributes: [] 
        }]
      }]
    });
    
    res.json(users);
  } catch (err) {
    // Returns 500 error array safely to keep backend logs readable
    res.status(500).json({ error: err.message });
  }
};

// export const getAllUsers = async (req, res) => {
//   try {
//     const { search, sortBy = 'name', order = 'ASC' } = req.query;
//     let whereClause = {};

//     if (search) {
//       whereClause = {
//         [Op.or]: [
//           { name: { [Op.like]: `%${search}%` } },
//           { email: { [Op.like]: `%${search}%` } },
//           { address: { [Op.like]: `%${search}%` } },
//           { role: { [Op.like]: `%${search}%` } }
//         ]
//       };
//     }

//     const users = await User.findAll({
//       where: whereClause,
//       attributes: ['id', 'name', 'email', 'address', 'role'],
//       order: [[sortBy, order]],
//       include: [{ 
//         model: Store, 
//         as: 'managedStore', 
//         attributes: ['id', 'name'],
//         include: [{ 
//           model: Rating, 
//           attributes: [] 
//         }]
//       }],
//       // Injected manual sub-selection calculation to prevent aggregate collisions on multi-row records
//       attributes: {
//         include: [
//           [
//             sequelize.literal(`(
//               SELECT COALESCE(AVG(r.rating), 0)
//               FROM ratings AS r
//               WHERE r.store_id = \`managedStore\`.\`id\`
//             )`),
//             'storeRating'
//           ]
//         ]
//       }
//     });
    
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };




