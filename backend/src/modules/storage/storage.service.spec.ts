import { StorageService } from './storage.service';

describe('StorageService', () => {
  let storageService: StorageService;

  beforeEach(() => {
    storageService = new StorageService();
  });

  it('should upload, delete, and get signed URLs locally', async () => {
    const mockFile = {
      originalname: 'test.txt',
      size: 100,
      mimetype: 'text/plain',
      buffer: Buffer.from('hello world'),
    };

    // Upload
    const result = await storageService.uploadFile(mockFile);
    expect(result).toBeDefined();
    expect(result.key).toContain('test.txt');

    // Get Signed URL
    const signedUrl = await storageService.getSignedUrl(result.key);
    expect(signedUrl).toContain(result.key);

    // Delete
    await expect(storageService.deleteFile(result.key)).resolves.not.toThrow();
  });
});
