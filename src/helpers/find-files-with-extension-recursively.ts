import { extname } from 'path';
import { getAllFilesRecursively } from './get-all-files-recursively';

type Options = {
  extensionsToInclude: string[], filenameStringMatch: string
}

const defaultOptions: Options = {
  extensionsToInclude: [],
  filenameStringMatch: ''
}

export async function findFilteredFilesRecursively(dirToSearch: string, options?: Partial<Options>): Promise<string[]> {
  const allFiles = await getAllFilesRecursively(dirToSearch);
  if (allFiles.length === 0) {
    throw new Error('The search directory is empty, so there is no work to do. Check that your --inputDir contains all of the Google Takeout data, and that any zips have been extracted before running this tool');
  }

  const mergedOptions = Object.assign({}, defaultOptions, options);
  mergedOptions.extensionsToInclude = mergedOptions.extensionsToInclude.map(extension => (extension as string ?? '').toLowerCase().replace('.', ''));

  let matchingFiles = allFiles;
  if (mergedOptions.extensionsToInclude.length > 0) {
    matchingFiles = matchingFiles.filter(res => {
      const extension = extname(res).toLowerCase().replace('.', '');
      return mergedOptions.extensionsToInclude.includes(extension);
    });
  }

  if (mergedOptions.filenameStringMatch.length) {
    matchingFiles = matchingFiles.filter(res => {
      return res.toLowerCase().includes(mergedOptions.filenameStringMatch.toLowerCase());
    });
  }
  return matchingFiles;
}
