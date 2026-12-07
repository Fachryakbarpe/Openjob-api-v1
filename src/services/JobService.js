import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import {
  InvariantError, 
  NotFoundError
} from '../exceptions/index.js';

class JobsService {
  async verifyCompanyAndCategory(companyId, categoryId) {
    const companyRes = await pool.query('SELECT id FROM companies WHERE id = $1', [companyId]);
    if (!companyRes.rows.length) {
      throw new InvariantError('Company ID tidak valid');
    }

    const categoryRes = await pool.query('SELECT id FROM categories WHERE id = $1', [categoryId]);
    if (!categoryRes.rows.length) {
      throw new InvariantError('Category ID tidak valid');
    }
  }

  async addJob(payload) {
    const {
      company_id: companyId,
      category_id: categoryId,
      title,
      description,
      job_type: jobType,
      experience_level: experienceLevel,
      location_type: locationType,
      location_city: locationCity = null,
      salary_min: salaryMin = null,
      salary_max: salaryMax = null,
      is_salary_visible: isSalaryVisible = true,
      status = 'open',
    } = payload;

    await this.verifyCompanyAndCategory(companyId, categoryId);

    const id = `job-${nanoid(16)}`;
    const query = {
      text: `INSERT INTO jobs (
        id, company_id, category_id, title, description, job_type,
        experience_level, location_type, location_city, salary_min,
        salary_max, is_salary_visible, status
      ) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING id`,
      values: [
        id, companyId, categoryId, title, description, jobType,
        experienceLevel, locationType, locationCity, salaryMin,
        salaryMax, isSalaryVisible, status,
      ],
    };

    const result = await pool.query(query);
    if (!result.rows[0].id) {
      throw new InvariantError('Lowongan pekerjaan gagal ditambahkan');
    }
    return result.rows[0].id;
  }

  async getJobs({ title = '', companyName = '' }) {
    const values = [];
    const conditions = [];

    if (title && title.trim() !== '') {
      values.push(`%${title.trim()}%`);
      conditions.push(`jobs.title ILIKE $${values.length}`);
    }

    if (companyName && companyName.trim() !== '') {
      values.push(`%${companyName.trim()}%`);
      conditions.push(`companies.name ILIKE $${values.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const query = {
      text: `SELECT
               jobs.id,
               jobs.company_id,
               jobs.category_id,
               jobs.title,
               jobs.description,
               jobs.job_type,
               jobs.experience_level,
               jobs.location_type,
               jobs.location_city,
               jobs.salary_min,
               jobs.salary_max,
               jobs.status,
               companies.name AS company_name
             FROM jobs
             JOIN companies ON jobs.company_id = companies.id
             JOIN categories ON jobs.category_id = categories.id
             ${whereClause}
             ORDER BY jobs.created_at DESC`,
      values,
    };

    const result = await pool.query(query);
    return result.rows;
  }

  async getJobsByCompanyId(companyId) {
    const query = {
      text: `SELECT jobs.*, companies.name AS company_name, categories.name AS category_name
             FROM jobs
             JOIN companies ON jobs.company_id = companies.id
             JOIN categories ON jobs.category_id = categories.id
             WHERE jobs.company_id = $1`,
      values: [companyId],
    };

    const result = await pool.query(query);
    return result.rows;
  }

  async getJobsByCategoryId(categoryId) {
    const query = {
      text: `SELECT jobs.*, companies.name AS company_name, categories.name AS category_name
             FROM jobs
             JOIN companies ON jobs.company_id = companies.id
             JOIN categories ON jobs.category_id = categories.id
             WHERE jobs.category_id = $1`,
      values: [categoryId],
    };

    const result = await pool.query(query);
    return result.rows;
  }

  async getJobById(id) {
    const query = {
      text: `SELECT jobs.*, companies.name AS company_name, categories.name AS category_name
             FROM jobs
             JOIN companies ON jobs.company_id = companies.id
             JOIN categories ON jobs.category_id = categories.id
             WHERE jobs.id = $1`,
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lowongan pekerjaan tidak ditemukan');
    }
    return result.rows[0];
  }

  async editJobById(id, payload) {
    const {
      company_id: companyId,
      category_id: categoryId,
      title,
      description,
      job_type: jobType,
      experience_level: experienceLevel,
      location_type: locationType,
      location_city: locationCity = null,
      salary_min: salaryMin = null,
      salary_max: salaryMax = null,
      is_salary_visible: isSalaryVisible = true,
      status = 'open',
    } = payload;

    await this.verifyCompanyAndCategory(companyId, categoryId);

    const query = {
      text: `UPDATE jobs SET
        company_id = $1, category_id = $2, title = $3, description = $4,
        job_type = $5, experience_level = $6, location_type = $7,
        location_city = $8, salary_min = $9, salary_max = $10,
        is_salary_visible = $11, status = $12
        WHERE id = $13 RETURNING id`,
      values: [
        companyId, categoryId, title, description, jobType,
        experienceLevel, locationType, locationCity, salaryMin,
        salaryMax, isSalaryVisible, status, id,
      ],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui lowongan. Id tidak ditemukan');
    }
  }

  async deleteJobById(id) {
    const query = {
      text: 'DELETE FROM jobs WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lowongan gagal dihapus. Id tidak ditemukan');
    }
  }
}

export default new JobsService();