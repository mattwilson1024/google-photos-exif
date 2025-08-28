import { basename, extname, resolve } from 'path';
import { existsSync, mkdirSync } from 'fs';

import { get as getDirectories } from '../services/directory'

/**
 * Given the name of a file that we want to copy to the output directory, generate a unique output filename.
 * The function takes in the filename that we wish to copy and an array of all output files so far (all converted to lower case).
 *
 * If the filename doesn't already exist in the array, it just returns the original file name.
 *
 * If the filename already exists (e.g. its a duplicate), then add a numbered suffix to the end, counting up until
 * the resultant filename is unique.
 *
 * For example if the array contains `picture.jpg` and `picture_1.jpg` then this will return `picture_2.jpg`
 */
export function generateUniqueOutputFileName(filePath: string): string {
  const { input: inputDir, output: outputDir } = getDirectories();
  const fileName = basename(filePath);
  const folderPath = filePath.replace(inputDir, '').replace(fileName, '');
  const outputFolderPath = (outputDir + folderPath).replace('//', '/');
  checkAndCreateDirIfNotFound(outputFolderPath);
  const outputFilePath = checkIfFileExistsAndGetUniqueFileName(resolve(outputFolderPath, fileName));
  return outputFilePath
}

async function checkAndCreateDirIfNotFound(dirPath: string) {
  if (existsSync(dirPath)) {
    return;
  }
  try {
    mkdirSync(dirPath, { recursive: true });
  } catch (error) {
    console.error(`Error creating directory ${dirPath}: ${error}`);
    throw error;
  }
}

function checkIfFileExistsAndGetUniqueFileName(outputFilePath: string): string {
  if (!existsSync(outputFilePath)) {
    return outputFilePath;
  }
  const fileExtension = extname(outputFilePath);
  const newFileName = outputFilePath.replace(fileExtension, `_1${fileExtension}`);
  return checkIfFileExistsAndGetUniqueFileName(newFileName);
}