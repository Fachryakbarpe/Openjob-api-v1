import jobsService from '../services/JobService.js';

const JobsController = {
  async postJob(req, res, next) {
    try {
      const jobId = await jobsService.addJob(req.body);
      return res.status(201).json({
        status: 'success',
        message: 'Lowongan berhasil ditambahkan',
        data: { id: jobId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getJobs(req, res, next) {
    try {
      const { title, 'company-name': companyName } = req.query;
      const jobs = await jobsService.getJobs({ title, companyName });
      return res.status(200).json({
        status: 'success',
        data: { jobs },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getJobsByCompanyId(req, res, next) {
    try {
      const jobs = await jobsService.getJobsByCompanyId(req.params.companyId);
      return res.status(200).json({
        status: 'success',
        data: { jobs },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getJobsByCategoryId(req, res, next) {
    try {
      const jobs = await jobsService.getJobsByCategoryId(req.params.categoryId);
      return res.status(200).json({
        status: 'success',
        data: { jobs },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getJobById(req, res, next) {
    try {
      const job = await jobsService.getJobById(req.params.id);
      return res.status(200).json({
        status: 'success',
        data: job,
      });
    } catch (error) {
      return next(error);
    }
  },

  async putJobById(req, res, next) {
    try {
      await jobsService.editJobById(req.params.id, req.body);
      return res.status(200).json({
        status: 'success',
        message: 'Lowongan berhasil diperbarui',
      });
    } catch (error) {
      return next(error);
    }
  },

  async deleteJobById(req, res, next) {
    try {
      await jobsService.deleteJobById(req.params.id);
      return res.status(200).json({
        status: 'success',
        message: 'Lowongan berhasil dihapus',
      });
    } catch (error) {
      return next(error);
    }
  },
};

export default JobsController;