import { add as addFilePaths, get as getFilePaths } from '../services/filepaths';

import { promises as fspromises } from 'fs';
import { resolve } from 'path';

const { readdir } = fspromises;

async function _getAllFilesRecursively(dir: string): Promise<string[]> {
  const directoryEntries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(directoryEntries.map(directoryEntry => {
    const res = resolve(dir, directoryEntry.name);
    return directoryEntry.isDirectory() ? _getAllFilesRecursively(res) : [res];
  }));
  return Array.prototype.concat(...files) ?? [];
}

export async function getAllFilesRecursively(dir: string): Promise<string[]> {
  const paths = getFilePaths(dir);
  if (Array.isArray(paths)) {
    return paths;
  }
  const files = await _getAllFilesRecursively(dir);
  addFilePaths(dir, files);
  return files;
}
