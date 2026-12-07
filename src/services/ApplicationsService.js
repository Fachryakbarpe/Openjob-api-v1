import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import { 
  InvariantError, 
  NotFoundError 
} from '../exceptions/index.js';


class ApplicationsService {
  async verifyUserAndJob(userId, jobId) {
    const userRes = await pool.query('SELECT id FROM users WHERE id = $1', [userId]);
    if (!userRes.rows.length) {
      throw new InvariantError('User ID tidak valid');
    }

    const jobRes = await pool.query('SELECT id FROM jobs WHERE id = $1', [jobId]);
    if (!jobRes.rows.length) {
      throw new InvariantError('Job ID tidak valid');
    }

    const dupRes = await pool.query(
      'SELECT id FROM applications WHERE user_id = $1 AND job_id = $2',
      [userId, jobId],
    );
    if (dupRes.rows.length > 0) {
      throw new InvariantError('Anda sudah melamar lowongan ini');
    }
  }

  async addApplication({ user_id: userId, job_id: jobId, status = 'pending' }) {
    await this.verifyUserAndJob(userId, jobId);

    const id = `application-${nanoid(16)}`;
    const query = {
      text: 'INSERT INTO applications (id, user_id, job_id, status) VALUES($1, $2, $3, $4) RETURNING id, user_id, job_id, status, created_at',
      values: [id, userId, jobId, status],
    };

    const result = await pool.query(query);
    if (!result.rows[0].id) {
      throw new InvariantError('Lamaran gagal ditambahkan');
    }
    return result.rows[0];
  }

  async getApplications() {
    const query = `
      SELECT
        applications.*,
        users.name AS user_name,
        users.email AS user_email,
        jobs.title AS job_title,
        jobs.job_type,
        jobs.location_type,
        jobs.location_city,
        companies.id AS company_id,
        companies.name AS company_name
      FROM applications
      JOIN users ON applications.user_id = users.id
      JOIN jobs ON applications.job_id = jobs.id
      JOIN companies ON jobs.company_id = companies.id
      ORDER BY applications.created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  async getApplicationById(id) {
    const query = {
      text: `SELECT applications.*, users.name AS user_name, jobs.title AS job_title
             FROM applications
             JOIN users ON applications.user_id = users.id
             JOIN jobs ON applications.job_id = jobs.id
             WHERE applications.id = $1`,
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lamaran tidak ditemukan');
    }
    return result.rows[0];
  }

  async getApplicationsByUserId(userId) {
    const query = {
      text: `SELECT
               applications.*,
               jobs.company_id,
               jobs.category_id,
               jobs.title AS job_title,
               jobs.job_type,
               jobs.experience_level,
               jobs.location_type,
               jobs.location_city,
               jobs.status AS job_status,
               companies.name AS company_name,
               companies.location AS company_location
             FROM applications
             JOIN jobs ON applications.job_id = jobs.id
             JOIN companies ON jobs.company_id = companies.id
             WHERE applications.user_id = $1
             ORDER BY applications.created_at DESC`,
      values: [userId],
    };

    const result = await pool.query(query);
    return result.rows;
  }

  async getApplicationsByJobId(jobId) {
    const query = {
      text: `SELECT applications.*, users.name AS user_name, jobs.title AS job_title
             FROM applications
             JOIN users ON applications.user_id = users.id
             JOIN jobs ON applications.job_id = jobs.id
             WHERE applications.job_id = $1
             ORDER BY applications.created_at DESC`,
      values: [jobId],
    };

    const result = await pool.query(query);
    return result.rows;
  }

  async editApplicationStatus(id, { status }) {
    const query = {
      text: 'UPDATE applications SET status = $1 WHERE id = $2 RETURNING id, user_id, job_id',
      values: [status, id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui status lamaran. Id tidak ditemukan');
    }
    return result.rows[0];
  }

  async deleteApplicationById(id) {
    const query = {
      text: 'DELETE FROM applications WHERE id = $1 RETURNING id, user_id, job_id',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lamaran gagal dihapus. Id tidak ditemukan');
    }
    return result.rows[0];
  }
}

export default new ApplicationsService();