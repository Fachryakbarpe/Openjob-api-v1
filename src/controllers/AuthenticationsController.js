import usersService from '../services/UsersService.js';
import authenticationsService from '../services/AuthenticationsService.js';
import TokenManager from '../tokenize/TokenManager.js';

const AuthenticationsController = {
  async postAuthentication(req, res, next) {
    try {
      const { email, password } = req.body;
      const id = await usersService.verifyUserCredential(email, password);

      const accessToken = TokenManager.generateAccessToken({ id });
      const refreshToken = TokenManager.generateRefreshToken({ id });

      await authenticationsService.addRefreshToken(refreshToken);

      return res.status(200).json({
        status: 'success',
        message: 'Authentication berhasil ditambahkan',
        data: {
          accessToken,
          refreshToken,
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  async putAuthentication(req, res, next) {
    try {
      const { refreshToken } = req.body;

      await authenticationsService.verifyRefreshToken(refreshToken);
      const { id } = TokenManager.verifyRefreshToken(refreshToken);

      const accessToken = TokenManager.generateAccessToken({ id });

      return res.status(200).json({
        status: 'success',
        message: 'Access Token berhasil diperbarui',
        data: {
          accessToken,
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  async deleteAuthentication(req, res, next) {
    try {
      const { refreshToken } = req.body;

      await authenticationsService.verifyRefreshToken(refreshToken);
      await authenticationsService.deleteRefreshToken(refreshToken);

      return res.status(200).json({
        status: 'success',
        message: 'Refresh token berhasil dihapus',
      });
    } catch (error) {
      return next(error);
    }
  },
};

export default AuthenticationsController;