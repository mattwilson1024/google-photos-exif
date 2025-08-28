import { basename, extname, resolve } from 'path';

import { CONFIG } from '../config';
import { MediaFileInfo } from '../models/media-file-info';
import { doesFileSupportExif } from './does-file-support-exif';
import { existsSync } from 'fs';
import { findFilteredFilesRecursively } from './find-files-with-extension-recursively';
import { generateUniqueOutputFileName } from './generate-unique-output-file-name';
import { getCompanionJsonPathForMediaFile } from './get-companion-json-path-for-media-file';

export async function findSupportedMediaFiles(inputDir: string, outputDir: string): Promise<MediaFileInfo[]> {
  const supportedMediaFileExtensions = CONFIG.supportedMediaFileTypes.map(fileType => fileType.extension);
  const mediaFilePaths = await findFilteredFilesRecursively(inputDir, { extensionsToInclude: supportedMediaFileExtensions });
  const mediaFiles: MediaFileInfo[] = [];

  for (let i = 0; i < mediaFilePaths.length; i++) {
    const mediaFilePath = mediaFilePaths[i];
    const mediaFileName = basename(mediaFilePath);
    const mediaFileExtension = extname(mediaFilePath);
    const supportsExif = doesFileSupportExif(mediaFilePath);
    const jsonFilePath = await getCompanionJsonPathForMediaFile(mediaFilePath);
    const jsonFileName = jsonFilePath ? basename(jsonFilePath) : null;
    const jsonFileExists = jsonFilePath ? existsSync(jsonFilePath) : false;
    const outputFileName = generateUniqueOutputFileName(mediaFilePath);
    const outputFilePath = resolve(outputDir, outputFileName);

    const mediaFile = {
      mediaFilePath,
      mediaFileName,
      mediaFileExtension,
      supportsExif,
      jsonFilePath,
      jsonFileName,
      jsonFileExists,
      outputFileName,
      outputFilePath,
    }
    mediaFiles.push(mediaFile);
    console.log(`${i + 1} of ${mediaFilePaths.length} files processed\n`);
  }

  return mediaFiles;
}
