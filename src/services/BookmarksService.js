import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import { 
  InvariantError, 
  NotFoundError 
} from '../exceptions/index.js';

class BookmarksService {
  async addBookmark(userId, jobId) {
    const jobRes = await pool.query('SELECT id FROM jobs WHERE id = $1', [jobId]);
    if (!jobRes.rows.length) {
      throw new NotFoundError('Lowongan tidak ditemukan');
    }

    const checkDup = await pool.query(
      'SELECT id FROM bookmarks WHERE user_id = $1 AND job_id = $2',
      [userId, jobId],
    );
    if (checkDup.rows.length > 0) {
      throw new InvariantError('Lowongan sudah di-bookmark sebelumnya');
    }

    const id = `bookmark-${nanoid(16)}`;
    const query = {
      text: 'INSERT INTO bookmarks (id, user_id, job_id) VALUES($1, $2, $3) RETURNING id',
      values: [id, userId, jobId],
    };

    const result = await pool.query(query);
    if (!result.rows[0].id) {
      throw new InvariantError('Bookmark gagal ditambahkan');
    }
    return result.rows[0].id;
  }

  async getBookmarksByUserId(userId) {
    const query = {
      text: `SELECT
               bookmarks.*,
               jobs.company_id,
               jobs.category_id,
               jobs.title AS job_title,
               jobs.description AS job_description,
               jobs.job_type,
               jobs.experience_level,
               jobs.location_type,
               jobs.location_city,
               jobs.salary_min,
               jobs.salary_max,
               jobs.is_salary_visible,
               jobs.status AS job_status,
               companies.name AS company_name,
               companies.location AS company_location
             FROM bookmarks
             JOIN jobs ON bookmarks.job_id = jobs.id
             JOIN companies ON jobs.company_id = companies.id
             WHERE bookmarks.user_id = $1
             ORDER BY bookmarks.created_at DESC`,
      values: [userId],
    };

    const result = await pool.query(query);
    return result.rows;
  }

  async getBookmarkById(jobId, bookmarkId) {
    const query = {
      text: `SELECT bookmarks.*, jobs.title AS job_title
             FROM bookmarks
             JOIN jobs ON bookmarks.job_id = jobs.id
             WHERE bookmarks.id = $1 AND bookmarks.job_id = $2`,
      values: [bookmarkId, jobId],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Bookmark tidak ditemukan');
    }
    return result.rows[0];
  }

  async deleteBookmark(userId, jobId) {
    const query = {
      text: 'DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id',
      values: [userId, jobId],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Bookmark gagal dihapus. Data tidak ditemukan');
    }
  }
}

export default new BookmarksService();