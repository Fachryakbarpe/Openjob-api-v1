import fs from 'fs';
import path from 'path';
import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import { 
  InvariantError,
  NotFoundError 
} from '../exceptions/index.js';


class DocumentsService {
  static async addDocument({ userId, filename, originalName, size }) {
    const id = `doc-${nanoid(16)}`;
    const query = {
      text: `INSERT INTO documents (id, user_id, filename, original_name, size)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id, filename, original_name, size`,
      values: [id, userId, filename, originalName, size],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new InvariantError('Gagal menyimpan dokumen');
    }

    return result.rows[0];
  }

  static async getDocuments() {
    const query = {
      text: 'SELECT id, user_id, filename, original_name, size, created_at FROM documents ORDER BY created_at DESC',
    };
    const result = await pool.query(query);
    return result.rows;
  }

  static async getDocumentById(id) {
    const query = {
      text: 'SELECT id, user_id, filename, original_name, size, created_at FROM documents WHERE id = $1',
      values: [id],
    };
    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError('Dokumen tidak ditemukan');
    }

    return result.rows[0];
  }

  static async deleteDocumentById(id) {
    const query = {
      text: 'DELETE FROM documents WHERE id = $1 RETURNING filename',
      values: [id],
    };
    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError('Gagal menghapus dokumen. Id tidak ditemukan');
    }

    const filePath = path.resolve('uploads', result.rows[0].filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}

export default DocumentsService;