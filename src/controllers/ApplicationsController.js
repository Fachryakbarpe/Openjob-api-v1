import applicationsService from '../services/ApplicationsService.js';
import CacheService from '../cache/CacheServices.js';
import ProducerService from '../services/ProducerService.js';

const ApplicationsController = {
  async postApplication(req, res, next) {
    try {
      const application = await applicationsService.addApplication(req.body);

      await CacheService.delete(`applications:user:${application.user_id}`);
      await CacheService.delete(`applications:job:${application.job_id}`);

      await ProducerService.sendMessage(
        'applications',
        JSON.stringify({ application_id: application.id }),
      );

      return res.status(201).json({
        status: 'success',
        message: 'Lamaran berhasil dikirim',
        data: application,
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
      const { id } = req.params;
      const cacheKey = `application:${id}`;

      try{
        const cachedApp = await CacheService.get(cacheKey);
        res.setHeader('X-Data-Source', 'cache');
        return res.status(200).json({
          status: 'success',
          data: JSON.parse(cachedApp),
        });
      } catch {
          const application = await applicationsService.getApplicationById(id);
          await CacheService.set(cacheKey, JSON.stringify(application), 3600);
          res.setHeader('X-Data-Source', 'database');
          return res.status(200).json({
            status: 'success',
            data: application,
          });
      }
      
    } catch (error) {
      return next(error);
    }
  },

  async getApplicationsByUserId(req, res, next) {
    try {
      const { userId } = req.params;
      const cacheKey = `applications:user:${userId}`;

      try {
        const cachedApps = await CacheService.get(cacheKey);
        res.setHeader('X-Data-Source', 'cache');
        return res.status(200).json({
          status: 'success',
          data: { applications: JSON.parse(cachedApps) },
        });
      } catch {
        const applications = await applicationsService.getApplicationsByUserId(userId);
        await CacheService.set(cacheKey, JSON.stringify(applications), 3600);
        res.setHeader('X-Data-Source', 'database');
        return res.status(200).json({
          status: 'success',
          data: { applications },
        });
      }
    } catch (error) {
      return next(error);
    }
  },

  async getApplicationsByJobId(req, res, next) {
    try {
      const { jobId } = req.params;
      const cacheKey = `applications:job:${jobId}`;

      try {
        const cachedApps = await CacheService.get(cacheKey);
        res.setHeader('X-Data-Source', 'cache');
        return res.status(200).json({
          status: 'success',
          data: { applications: JSON.parse(cachedApps) },
        });
      } catch {
        const applications = await applicationsService.getApplicationsByJobId(jobId);
        await CacheService.set(cacheKey, JSON.stringify(applications), 3600);
        res.setHeader('X-Data-Source', 'database');
        return res.status(200).json({
          status: 'success',
          data: { applications },
        });
      }
    } catch (error) {
      return next(error);
    }
  },

  async putApplicationById(req, res, next) {
    try {
      const { id } = req.params;
      const updatedApp = await applicationsService.editApplicationStatus(id, req.body);

      await CacheService.delete(`application:${id}`);
      await CacheService.delete(`applications:user:${updatedApp.user_id}`);
      await CacheService.delete(`applications:job:${updatedApp.job_id}`);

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
      const { id } = req.params;
      const deletedApp = await applicationsService.deleteApplicationById(id);

      await CacheService.delete(`application:${id}`);
      await CacheService.delete(`applications:user:${deletedApp.user_id}`);
      await CacheService.delete(`applications:job:${deletedApp.job_id}`);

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