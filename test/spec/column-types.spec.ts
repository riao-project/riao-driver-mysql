import 'jasmine';
import { ColumnType } from '@riao/dbal';
import { MySqlDataDefinitionBuilder } from '../../src/ddl-builder';
import { MySqlQueryBuilder } from '../../src/query-builder';

describe('MySQL column types', () => {
	it('uses the same dialect types for DDL and queries', () => {
		const ddl = new MySqlDataDefinitionBuilder();
		const types = ddl.getColumnTypes();

		expect(types.TIMESTAMP).toBe('DATETIME');
		expect(new MySqlQueryBuilder().getColumnTypes()).toEqual(types);
		expect(ddl.getQueryBuilder().getColumnTypes()).toEqual(types);
		expect(ddl.createColumnType({
			name: 'created',
			type: ColumnType.TIMESTAMP,
		})
			.toDatabaseQuery().sql).toBe('DATETIME');
	});
});
