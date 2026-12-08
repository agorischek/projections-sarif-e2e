// Reports
// Read straight from the database for now.
// TODO: go through the API.

import {query, transaction} from '../db/index.js'
export const reports = () => query('reports')
