import { basename, dirname, extname } from 'path'

import { findFilteredFilesRecursively } from './find-files-with-extension-recursively';
import { stringSimilarity } from "string-similarity-js";

export async function getCompanionJsonPathForMediaFile(mediaFilePath: string): Promise<string | null> {
  const directoryPath = dirname(mediaFilePath);

  const mediaFileExtension = extname(mediaFilePath);
  let mediaFileNameWithoutExtension = basename(mediaFilePath, mediaFileExtension);

  // Sometimes (if the photo has been edited inside Google Photos) we get files with a `-edited` suffix
  // These images don't have their own .json sidecars - for these we'd want to use the JSON sidecar for the original image
  // so we can ignore the "-edited" suffix if there is one
  mediaFileNameWithoutExtension = mediaFileNameWithoutExtension.replace(/[-]edited$/i, '');
  const mediaFileStringMatchToFindJSON = mediaFileNameWithoutExtension.split((/[\s-_]+/))[0];
  // The naming pattern for the JSON sidecar files provided by Google Takeout seem to be inconsistent. For `foo.jpg`,
  // the JSON file is sometimes `foo.json` but sometimes it's `foo.jpg.json`. Here we start building up a list of potential
  // JSON filenames so that we can try to find them later
  const jsonFiles = await findFilteredFilesRecursively(directoryPath, { extensionsToInclude: ['.json'], filenameStringMatch: mediaFileStringMatchToFindJSON });
  let maxSimilarityIndex = -1
  let maxSimilarity = 0;
  for (let i = 0; i < jsonFiles.length; i++) {
    const jsonFile = jsonFiles[i];
    const jsonExt = extname(jsonFile);
    let jsonFileNoExt = basename(jsonFile, jsonExt);
    const similarity = stringSimilarity(mediaFileNameWithoutExtension + 'supplemental-metadata', jsonFileNoExt);
    if (similarity > maxSimilarity) {
      maxSimilarity = similarity;
      maxSimilarityIndex = i;
    }
  }

  if (maxSimilarityIndex === -1 || maxSimilarity < 0.66666) {
    console.log(`No JSON file found for ${mediaFilePath}`);
    return null;
  }
  return jsonFiles[maxSimilarityIndex];
}
