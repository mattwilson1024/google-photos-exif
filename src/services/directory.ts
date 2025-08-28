import type { Directories } from '../models/directories'
let directories: Directories = {
    input: '',
    output: '',
    error: '',
}

export const set = (dirs:Directories) => {
    directories.input = dirs.input
    directories.output = dirs.output
    directories.error = dirs.error
}

export const get = () => {
    return directories
}