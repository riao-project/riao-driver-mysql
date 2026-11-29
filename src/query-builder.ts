import { DatabaseQueryBuilder } from '@riao/dbal';
import { MySqlBuilder } from './sql-builder';
import { mysqlColumnTypes } from './column-types';

export class MySqlQueryBuilder extends DatabaseQueryBuilder {
	protected columnTypes = { ...mysqlColumnTypes };

	public constructor() {
		super();
	}

	protected getSqlType() {
		return MySqlBuilder;
	}
}
