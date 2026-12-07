import companiesService from '../services/CompaniesService.js';
import CacheServices from '../cache/CacheServices.js';

const CompaniesController = {
  async postCompany(req, res, next) {
    try {
      const { name, location, description } = req.body;
      const ownerId = req.user ? req.user.id : null;
      const companyId = await companiesService.addCompany({
        name,
        location,
        description,
        ownerId,
      });

      await CacheServices.delete(`company:${companyId}`)

      return res.status(201).json({
        status: 'success',
        message: 'Company berhasil ditambahkan',
        data: { id: companyId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getCompanies(req, res, next) {
    try {
      const companies = await companiesService.getCompanies();
      return res.status(200).json({
        status: 'success',
        data: { companies },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getCompanyById(req, res, next) {
    try {
      const { id } = req.params;
      const cacheKey = `company:${id}`;

      try {
        const cachedCompany = await CacheServices.get(cacheKey);
        res.setHeader('X-Data-Source', 'cache');
        return res.status(200).json({
          status: 'success',
          data: JSON.parse(cachedCompany),
        });
      } catch {
        const company = await companiesService.getCompanyById(id);
        await CacheServices.set(cacheKey, JSON.stringify(company), 3600);
        res.setHeader('X-Data-Source', 'database');
        return res.status(200).json({
          status: 'success',
          data: company,
        });
      }
    } catch (error) {
      return next(error);
    }
  },

  async putCompanyById(req, res, next) {
    try {
      const { id } = req.params;
      await companiesService.editCompanyById(id, req.body);
      await CacheServices.delete(`company:${id}`);

      return res.status(200).json({
        status: 'success',
        message: 'Company berhasil diperbarui',
      });
    } catch (error) {
      return next(error);
    }
  },

  async deleteCompanyById(req, res, next) {
    try {
      const { id } = req.params;
      await companiesService.deleteCompanyById(id);
      await CacheServices.delete(`company:${id}`);

      return res.status(200).json({
        status: 'success',
        message: 'Company berhasil dihapus',
      });
      
    } catch (error) {
      return next(error);
    }
  },
};

export default CompaniesController;