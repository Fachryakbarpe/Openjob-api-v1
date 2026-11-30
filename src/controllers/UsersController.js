import usersService from '../services/UsersService.js';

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
      const user = await usersService.getUserById(id);

      return res.status(200).json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      return next(error);
    }
  },
};

export default UsersController;