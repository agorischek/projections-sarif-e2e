// Reports
// Read straight from the database for now.
import {query} from '../db/index.js'
export const reports = () => query('reports')
