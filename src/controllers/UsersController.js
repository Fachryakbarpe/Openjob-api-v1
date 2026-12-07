import usersService from '../services/UsersService.js';
import CacheServices from '../cache/CacheServices.js';

const UsersController = {
  async postUser(req, res, next) {
    try {
      const { name, email, password, role } = req.body;
      const userId = await usersService.addUser({ name, email, password, role });

      return res.status(201).json({
        status: 'success',
        message: 'User berhasil ditambahkan',
        data: {
          id: userId,
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getUserById(req, res, next) {
    try {
      const { id } = req.params;
      const cacheKey = `user:${id}`

      try{
        const cachedUser = await CacheServices.get(cacheKey);

        res.setHeader('X-Data-Source', 'cache');
        return res.status(200).json({
          status: 'success',
          data: JSON.parse(cachedUser),
        });

      }catch {
        const user = await usersService.getUserById(id);
        await CacheServices.set(cacheKey, JSON.stringify(user), 3600);

        res.setHeader('X-Data-Source', 'database');
        return res.status(200).json({
          status: 'success',
          data: user,
        });
      }

    } catch (error) {
      return next(error);
    }
  },
};

export default UsersController;