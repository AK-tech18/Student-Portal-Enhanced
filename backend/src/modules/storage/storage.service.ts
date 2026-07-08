import fs from 'fs';
import path from 'path';

export interface StorageResult {
  url: string;
  key: string;
  size: number;
  mimeType: string;
}

export class StorageService {
  private uploadDir = path.join(process.cwd(), 'uploads');
  private provider = process.env.STORAGE_PROVIDER || 'local';

  constructor() {
    if (this.provider === 'local' && !fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async uploadFile(file: { originalname: string; size: number; mimetype: string; buffer: Buffer }, type?: string): Promise<StorageResult> {
    const key = `${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`;
    
    if (this.provider === 'cloudinary') {
      // Mock Cloudinary upload
      return {
        url: `https://res.cloudinary.com/demo/image/upload/${key}`,
        key,
        size: file.size,
        mimeType: file.mimetype,
      };
    } else if (this.provider === 's3') {
      // Mock S3 upload
      const bucket = process.env.S3_BUCKET || 'student-portal-bucket';
      return {
        url: `https://${bucket}.s3.amazonaws.com/${key}`,
        key,
        size: file.size,
        mimeType: file.mimetype,
      };
    } else {
      // Local Storage
      const filePath = path.join(this.uploadDir, key);
      await fs.promises.writeFile(filePath, file.buffer);
      
      const port = process.env.PORT || 5000;
      const host = process.env.APP_HOST || `http://localhost:${port}`;
      return {
        url: `${host}/uploads/${key}`,
        key,
        size: file.size,
        mimeType: file.mimetype,
      };
    }
  }

  async deleteFile(key: string): Promise<void> {
    if (this.provider === 'cloudinary') {
      return;
    } else if (this.provider === 's3') {
      return;
    } else {
      const filePath = path.join(this.uploadDir, key);
      if (fs.existsSync(filePath)) {
        await fs.promises.unlink(filePath);
      }
    }
  }

  async getSignedUrl(key: string): Promise<string> {
    if (this.provider === 'cloudinary') {
      return `https://res.cloudinary.com/demo/image/upload/${key}`;
    } else if (this.provider === 's3') {
      const bucket = process.env.S3_BUCKET || 'student-portal-bucket';
      return `https://${bucket}.s3.amazonaws.com/${key}?signature=mock_sig`;
    } else {
      const port = process.env.PORT || 5000;
      const host = process.env.APP_HOST || `http://localhost:${port}`;
      return `${host}/uploads/${key}`;
    }
  }
}
