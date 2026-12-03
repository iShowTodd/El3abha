#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/85fee5f0ced062b5d9c630f3a999d47538341f91074017fe124262be2fc661fc/contract';
import endContract from '../../snapshots/85fee5f0ced062b5d9c630f3a999d47538341f91074017fe124262be2fc661fc/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b4944620b4b5de14b561046be587f745b6e25c540412f916096ccfd18499a190/contract';
import startContract from '../../snapshots/b4944620b4b5de14b561046be587f745b6e25c540412f916096ccfd18499a190/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'BlockedSlot',
        columns: [
          col('createdAt', 'timestamp(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamp-string@1', typeParams: { precision: 3 } },
          }),
          col('date', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('endTime', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('reason', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('startTime', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('venueId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BlockedSlot',
        index: 'BlockedSlot_venueId_date_idx',
        columns: ['venueId', 'date'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BlockedSlot',
        foreignKey: {
          name: 'BlockedSlot_venueId_fkey',
          columns: ['venueId'],
          references: { schema: 'public', table: 'Venue', columns: ['id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
