import { DataSource } from 'typeorm'
import { mysqlConfig } from './mysql'

export = new DataSource(mysqlConfig)
