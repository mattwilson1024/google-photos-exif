import hash from 'stable-hash'

interface FilePathStore {
  [key: string]: string[];
}

const filePaths: FilePathStore = {};

export const add = (path: string, paths: string[]) => {
  const hashOfPath = hash(path);
  if (!filePaths[hashOfPath] && Array.isArray(paths)) {
    filePaths[hashOfPath] = paths;
  }
}

export const get = (path: string): string[] => {
  const hashOfPath = hash(path);
  return filePaths[hashOfPath];
}


export const getFilePaths = (): FilePathStore => {
  return filePaths;
}