import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import {
  InvariantError, 
  NotFoundError
} from '../exceptions/index.js';

class CompaniesService {
  async addCompany({ name, location, description = null, ownerId = null }) {
    const id = `company-${nanoid(16)}`;
    const query = {
      text: 'INSERT INTO companies (id, name, location, description, owner_id) VALUES($1, $2, $3, $4, $5) RETURNING id',
      values: [id, name, location, description, ownerId],
    };

    const result = await pool.query(query);
    if (!result.rows[0].id) {
      throw new InvariantError('Company gagal ditambahkan');
    }
    return result.rows[0].id;
  }

  async getCompanies() {
    const result = await pool.query('SELECT id, name, location, description, created_at, owner_id FROM companies');
    return result.rows;
  }

  async getCompanyById(id) {
    const query = {
      text: 'SELECT id, name, location, description, owner_id, created_at FROM companies WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Company tidak ditemukan');
    }
    return result.rows[0];
  }

  async editCompanyById(id, { name, location, description = null }) {
    const query = {
      text: 'UPDATE companies SET name = $1, location = $2, description = $3 WHERE id = $4 RETURNING id',
      values: [name, location, description, id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui company. Id tidak ditemukan');
    }
  }

  async deleteCompanyById(id) {
    const query = {
      text: 'DELETE FROM companies WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Company gagal dihapus. Id tidak ditemukan');
    }
  }
}

export default new CompaniesService();