import { Config } from './models/config-models';

export const CONFIG: Config = {
  supportedMediaFileTypes: [
    { extension: '.3gp', supportsExif: true },
    { extension: '.asf', supportsExif: true },
    { extension: '.avi', supportsExif: true },
    { extension: '.cr2', supportsExif: true },
    { extension: '.dng', supportsExif: true },
    { extension: '.gif', supportsExif: true },
    { extension: '.h264', supportsExif: true },
    { extension: '.heic', supportsExif: true },
    { extension: '.heif', supportsExif: true },
    { extension: '.jpeg', supportsExif: true },
    { extension: '.jpg', supportsExif: true },
    { extension: '.mkv', supportsExif: true },
    { extension: '.mov', supportsExif: true },
    { extension: '.mp4', supportsExif: true },
    { extension: '.nef', supportsExif: true },
    { extension: '.png', supportsExif: true },
    { extension: '.webp', supportsExif: true },
  ],
};
