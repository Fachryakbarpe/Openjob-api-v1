import companiesService from '../services/CompaniesService.js';

const CompaniesController = {
  async postCompany(req, res, next) {
    try {
      const companyId = await companiesService.addCompany(req.body);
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
      const company = await companiesService.getCompanyById(req.params.id);
      return res.status(200).json({
        status: 'success',
        data: company,
      });
    } catch (error) {
      return next(error);
    }
  },

  async putCompanyById(req, res, next) {
    try {
      await companiesService.editCompanyById(req.params.id, req.body);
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
      await companiesService.deleteCompanyById(req.params.id);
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