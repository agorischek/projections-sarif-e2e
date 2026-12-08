import {readFileSync} from 'node:fs'
process.stdout.write(readFileSync('extraction.json'))
