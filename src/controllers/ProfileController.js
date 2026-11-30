import usersService from '../services/UsersService.js';
import applicationsService from '../services/ApplicationsService.js';
import bookmarksService from '../services/BookmarksService.js';

const ProfileController = {
  async getProfile(req, res, next) {
    try {
      const { id } = req.user;
      const user = await usersService.getUserById(id);

      return res.status(200).json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      return next(error);
    }
  },

  async getProfileApplications(req, res, next) {
    try {
      const { id } = req.user;
      const applications = await applicationsService.getApplicationsByUserId(id);

      return res.status(200).json({
        status: 'success',
        data: {
          applications,
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getProfileBookmarks(req, res, next) {
    try {
      const { id } = req.user;
      const bookmarks = await bookmarksService.getBookmarksByUserId(id);

      return res.status(200).json({
        status: 'success',
        data: {
          bookmarks,
        },
      });
    } catch (error) {
      return next(error);
    }
  },
};

export default ProfileController;