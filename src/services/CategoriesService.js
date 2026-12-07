import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import {
  InvariantError, 
  NotFoundError
} from '../exceptions/index.js';

class CategoriesService {
  async addCategory({ name }) {
    const checkQuery = {
      text: 'SELECT id FROM categories WHERE LOWER(name) = LOWER($1)',
      values: [name],
    };
    const checkResult = await pool.query(checkQuery);
    if (checkResult.rows.length > 0) {
      throw new InvariantError('Gagal menambahkan kategori. Nama kategori sudah ada');
    }

    const id = `category-${nanoid(16)}`;
    const query = {
      text: 'INSERT INTO categories (id, name) VALUES($1, $2) RETURNING id',
      values: [id, name],
    };

    const result = await pool.query(query);
    if (!result.rows[0].id) {
      throw new InvariantError('Kategori gagal ditambahkan');
    }
    return result.rows[0].id;
  }

  async getCategories() {
    const result = await pool.query('SELECT id, name, NULL AS description, created_at FROM categories');
    return result.rows;
  }

  async getCategoryById(id) {
    const query = {
      text: 'SELECT id, name, created_at FROM categories WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Kategori tidak ditemukan');
    }
    return result.rows[0];
  }

  async editCategoryById(id, { name }) {
    const query = {
      text: 'UPDATE categories SET name = $1 WHERE id = $2 RETURNING id',
      values: [name, id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui kategori. Id tidak ditemukan');
    }
  }

  async deleteCategoryById(id) {
    const query = {
      text: 'DELETE FROM categories WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Kategori gagal dihapus. Id tidak ditemukan');
    }
  }
}

export default new CategoriesService();