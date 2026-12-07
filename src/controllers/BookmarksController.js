import bookmarksService from '../services/BookmarksService.js';
import CacheServices from '../cache/CacheServices.js';

const BookmarksController = {
  async postBookmark(req, res, next) {
    try {
      const { id: userId } = req.user;
      const { jobId } = req.params;
      const bookmarkId = await bookmarksService.addBookmark(userId, jobId);

      await CacheServices.delete(`bookmarks:${userId}`);

      return res.status(201).json({
        status: 'success',
        message: 'Lowongan berhasil di-bookmark',
        data: { id: bookmarkId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getUserBookmarks(req, res, next) {
    try {
      const { id: userId } = req.user;
      const cacheKey = `bookmarks:${userId}`;

      try{
        const cachedBookmarks = await CacheServices.get(cacheKey);
        res.setHeader('X-Data-Source', 'cache');
        return res.status(200).json({
          status: 'success',
          data: { bookmarks: JSON.parse(cachedBookmarks) },
        });
      } catch {
        const bookmarks = await bookmarksService.getBookmarksByUserId(userId);
        await CacheServices.set(cacheKey, JSON.stringify(bookmarks), 3600);
        res.setHeader('X-Data-Source', 'database');

        return res.status(200).json({
          status: 'success',
          data: { bookmarks },
        });
      }
      
    } catch (error) {
      return next(error);
    }
  },

  async getBookmarkById(req, res, next) {
    try {
      const { jobId, id } = req.params;
      const bookmark = await bookmarksService.getBookmarkById(jobId, id);

      return res.status(200).json({
        status: 'success',
        data: bookmark,
      });
    } catch (error) {
      return next(error);
    }
  },

  async deleteBookmark(req, res, next) {
    try {
      const { id: userId } = req.user;
      const { jobId } = req.params;
      await bookmarksService.deleteBookmark(userId, jobId);

      await CacheServices.delete(`bookmarks:${userId}`);

      return res.status(200).json({
        status: 'success',
        message: 'Bookmark berhasil dihapus',
      });
      
    } catch (error) {
      return next(error);
    }
  },
};

export default BookmarksController;