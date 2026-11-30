import applicationsService from '../services/ApplicationsService.js';

const ApplicationsController = {
  async postApplication(req, res, next) {
    try {
      const applicationId = await applicationsService.addApplication(req.body);
      return res.status(201).json({
        status: 'success',
        message: 'Lamaran berhasil dikirim',
        data: { id: applicationId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getApplications(req, res, next) {
    try {
      const applications = await applicationsService.getApplications();
      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getApplicationById(req, res, next) {
    try {
      const application = await applicationsService.getApplicationById(req.params.id);
      return res.status(200).json({
        status: 'success',
        data: application,
      });
    } catch (error) {
      return next(error);
    }
  },

  async getApplicationsByUserId(req, res, next) {
    try {
      const applications = await applicationsService.getApplicationsByUserId(req.params.userId);
      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getApplicationsByJobId(req, res, next) {
    try {
      const applications = await applicationsService.getApplicationsByJobId(req.params.jobId);
      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  },

  async putApplicationById(req, res, next) {
    try {
      await applicationsService.editApplicationStatus(req.params.id, req.body);
      return res.status(200).json({
        status: 'success',
        message: 'Status lamaran berhasil diperbarui',
      });
    } catch (error) {
      return next(error);
    }
  },

  async deleteApplicationById(req, res, next) {
    try {
      await applicationsService.deleteApplicationById(req.params.id);
      return res.status(200).json({
        status: 'success',
        message: 'Lamaran berhasil dihapus',
      });
    } catch (error) {
      return next(error);
    }
  },
};

export default ApplicationsController;