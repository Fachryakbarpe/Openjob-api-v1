import categoriesService from '../services/CategoriesService.js';

const CategoriesController = {
  async postCategory(req, res, next) {
    try {
      const categoryId = await categoriesService.addCategory(req.body);
      return res.status(201).json({
        status: 'success',
        message: 'Kategori berhasil ditambahkan',
        data: { id: categoryId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getCategories(req, res, next) {
    try {
      const categories = await categoriesService.getCategories();
      return res.status(200).json({
        status: 'success',
        data: { categories },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getCategoryById(req, res, next) {
    try {
      const category = await categoriesService.getCategoryById(req.params.id);
      return res.status(200).json({
        status: 'success',
        data: category,
      });
    } catch (error) {
      return next(error);
    }
  },

  async putCategoryById(req, res, next) {
    try {
      await categoriesService.editCategoryById(req.params.id, req.body);
      return res.status(200).json({
        status: 'success',
        message: 'Kategori berhasil diperbarui',
      });
    } catch (error) {
      return next(error);
    }
  },

  async deleteCategoryById(req, res, next) {
    try {
      await categoriesService.deleteCategoryById(req.params.id);
      return res.status(200).json({
        status: 'success',
        message: 'Kategori berhasil dihapus',
      });
    } catch (error) {
      return next(error);
    }
  },
};

export default CategoriesController;