import { ColumnType } from '@riao/dbal';

export const mysqlColumnTypes = {
	...ColumnType,
	TIMESTAMP: 'DATETIME',
};
