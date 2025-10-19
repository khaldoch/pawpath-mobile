import apiClient from '../apiClient';
import { STORAGE_ENDPOINTS } from '../endpoints';
import { ApiResponse } from '../apiClient';

// Types for storage management requests and responses
export interface UploadUrlRequest {
  fileExtension: string;
  fileName?: string;
  contentType?: string;
  folder?: string;
}

export interface UploadUrlResponse {
  uploadUrl: string;
  fileUrl: string;
  expiresAt: string;
  fields: {
    key: string;
    'Content-Type': string;
    [key: string]: string;
  };
}

export interface FileInfo {
  id: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  contentType: string;
  uploadedAt: string;
  uploadedBy: number;
  folder: string;
  tags?: string[];
}

export interface UploadFileRequest {
  file: File | Blob;
  fileName?: string;
  folder?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  fileExtension?: string;
  contentType?: string;
}

export interface UploadFileResponse {
  message: string;
  file: FileInfo;
}

export interface FileListQuery {
  folder?: string;
  tags?: string[];
  limit?: number;
  offset?: number;
  sortBy?: 'uploadedAt' | 'fileName' | 'fileSize';
  sortOrder?: 'asc' | 'desc';
}

export interface FileListResponse {
  files: FileInfo[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface UpdateFileRequest {
  fileName?: string;
  tags?: string[];
  metadata?: Record<string, string>;
}

export interface UpdateFileResponse {
  message: string;
  file: FileInfo;
}

export interface DeleteFileResponse {
  message: string;
}

/**
 * Storage Management Service
 * Handles secure file uploads using presigned URLs and file management
 */
export class StorageService {
  /**
   * Generate presigned URL for secure file upload
   */
  static async getUploadUrl(request: UploadUrlRequest): Promise<ApiResponse<UploadUrlResponse>> {
    try {
      const params = new URLSearchParams({
        fileExtension: request.fileExtension,
      });
      
      if (request.fileName) params.append('fileName', request.fileName);
      if (request.contentType) params.append('contentType', request.contentType);
      if (request.folder) params.append('folder', request.folder);
      
      const response = await apiClient.get<UploadUrlResponse>(
        `${STORAGE_ENDPOINTS.UPLOAD_URL}?${params.toString()}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Upload file using presigned URL
   */
  static async uploadFile(request: UploadFileRequest): Promise<ApiResponse<UploadFileResponse>> {
    try {
      // First get the presigned URL
      const derivedExtensionFromName = request.fileName?.split('.').pop();
      const fileExtension = request.fileExtension
        || derivedExtensionFromName
        || (request.file instanceof File ? request.file.name.split('.').pop() || 'bin' : 'bin');
      const fileName = request.fileName || (request.file instanceof File ? request.file.name : `uploaded-file.${fileExtension}`);
      
      const uploadUrlResponse = await this.getUploadUrl({
        fileExtension,
        fileName,
        folder: request.folder,
        contentType: request.contentType,
      });

      if (!uploadUrlResponse.data) {
        throw new Error(uploadUrlResponse.error || 'Failed to get upload URL');
      }

      const { uploadUrl, fields } = uploadUrlResponse.data;

      // Create FormData for upload
      const formData = new FormData();
      Object.entries(fields).forEach(([key, value]) => {
        formData.append(key, value);
      });
      formData.append('file', request.file);

      // Upload to presigned URL
      const uploadResponse = await fetch(uploadUrl, {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error(`Upload failed: ${uploadResponse.statusText}`);
      }

      // Return success response
      return {
        data: {
          message: 'File uploaded successfully',
          file: {
            id: fields.key,
            fileName,
            fileUrl: uploadUrlResponse.data.fileUrl,
            fileSize: request.file.size,
            contentType: request.file.type,
            uploadedAt: new Date().toISOString(),
            uploadedBy: 0, // Will be set by backend
            folder: request.folder || 'uploads',
            tags: request.tags,
          },
        },
      };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get file information by ID
   */
  static async getFile(fileId: string): Promise<ApiResponse<FileInfo>> {
    try {
      const response = await apiClient.get<FileInfo>(`/files/${fileId}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * List files with optional filtering and pagination
   */
  static async listFiles(query?: FileListQuery): Promise<ApiResponse<FileListResponse>> {
    try {
      const params = new URLSearchParams();
      
      if (query?.folder) params.append('folder', query.folder);
      if (query?.tags) query.tags.forEach(tag => params.append('tags', tag));
      if (query?.limit) params.append('limit', query.limit.toString());
      if (query?.offset) params.append('offset', query.offset.toString());
      if (query?.sortBy) params.append('sortBy', query.sortBy);
      if (query?.sortOrder) params.append('sortOrder', query.sortOrder);
      
      const response = await apiClient.get<FileListResponse>(
        `/files?${params.toString()}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Update file metadata
   */
  static async updateFile(
    fileId: string, 
    updateData: UpdateFileRequest
  ): Promise<ApiResponse<UpdateFileResponse>> {
    try {
      const response = await apiClient.put<UpdateFileResponse>(
        `/files/${fileId}`, 
        updateData
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Delete file
   */
  static async deleteFile(fileId: string): Promise<ApiResponse<DeleteFileResponse>> {
    try {
      const response = await apiClient.delete<DeleteFileResponse>(`/files/${fileId}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Upload pet photo
   */
  static async uploadPetPhoto(
    petId: string, 
    file: File | Blob
  ): Promise<ApiResponse<UploadFileResponse>> {
    try {
      return await this.uploadFile({
        file,
        folder: `pet-photos/${petId}`,
        tags: ['pet-photo'],
      });
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Upload document
   */
  static async uploadDocument(
    file: File | Blob, 
    folder?: string
  ): Promise<ApiResponse<UploadFileResponse>> {
    try {
      return await this.uploadFile({
        file,
        folder: folder || 'documents',
        tags: ['document'],
      });
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Upload image
   */
  static async uploadImage(
    file: File | Blob, 
    folder?: string
  ): Promise<ApiResponse<UploadFileResponse>> {
    try {
      return await this.uploadFile({
        file,
        folder: folder || 'images',
        tags: ['image'],
      });
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get file download URL
   */
  static async getDownloadUrl(fileId: string): Promise<ApiResponse<{ downloadUrl: string; expiresAt: string }>> {
    try {
      const response = await apiClient.get<{ downloadUrl: string; expiresAt: string }>(
        `/files/${fileId}/download`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get storage usage statistics
   */
  static async getStorageStats(): Promise<ApiResponse<{
    totalFiles: number;
    totalSize: number;
    usedSpace: number;
    availableSpace: number;
    folders: {
      name: string;
      fileCount: number;
      totalSize: number;
    }[];
  }>> {
    try {
      const response = await apiClient.get<{
        totalFiles: number;
        totalSize: number;
        usedSpace: number;
        availableSpace: number;
        folders: {
          name: string;
          fileCount: number;
          totalSize: number;
        }[];
      }>('/files/stats');
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }
}

export default StorageService; 