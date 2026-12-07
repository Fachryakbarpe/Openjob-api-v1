import path from 'path';
import fs from 'fs';
import DocumentsService from '../services/DocumentService.js';
import { NotFoundError } from '../exceptions/index.js';

class DocumentsController {
  static async postDocument(req, res, next) {
    try {
      const { id: userId } = req.user;
      const { filename, originalname, size } = req.file;

      const document = await DocumentsService.addDocument({
        userId,
        filename,
        originalName: originalname,
        size,
      });

      return res.status(201).json({
        status: 'success',
        message: 'Dokumen berhasil diunggah',
        data: {
          documentId: document.id,
          filename: document.filename,
          originalName: document.original_name,
          size: document.size,
        },
      });
    } catch (error) {
      return next(error);
    }
  }

  static async getDocuments(req, res, next) {
    try {
      const documents = await DocumentsService.getDocuments();

      return res.status(200).json({
        status: 'success',
        data: {
          documents,
        },
      });
    } catch (error) {
      return next(error);
    }
  }

  static async getDocumentById(req, res, next) {
    try {
      const { id } = req.params;
      const document = await DocumentsService.getDocumentById(id);

      const filePath = path.resolve('uploads', document.filename);
      if (!fs.existsSync(filePath)) {
        throw new NotFoundError('Berkas fisik dokumen tidak ditemukan');
      }

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename="${document.original_name}"`);
      return res.sendFile(filePath);
    } catch (error) {
      return next(error);
    }
  }

  static async deleteDocumentById(req, res, next) {
    try {
      const { id } = req.params;
      await DocumentsService.deleteDocumentById(id);

      return res.status(200).json({
        status: 'success',
        message: 'Dokumen berhasil dihapus',
      });
    } catch (error) {
      return next(error);
    }
  }
}

export default DocumentsController;