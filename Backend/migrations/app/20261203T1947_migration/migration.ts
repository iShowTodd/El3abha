#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/41b3b86d9a1df259037c5871a1ffdb1f0fee311cc3bbd5a13d1a1d7aa93e452c/contract';
import endContract from '../../snapshots/41b3b86d9a1df259037c5871a1ffdb1f0fee311cc3bbd5a13d1a1d7aa93e452c/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/4b14bfbc981f3930de20aac5fb53a0a1108381a23c05a1b149b5590d061264a0/contract';
import startContract from '../../snapshots/4b14bfbc981f3930de20aac5fb53a0a1108381a23c05a1b149b5590d061264a0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Favorite',
        columns: [
          col('createdAt', 'timestamp(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamp-string@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('venueId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Favorite',
        index: 'Favorite_userId_idx',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Favorite',
        index: 'Favorite_userId_venueId_key',
        columns: ['userId', 'venueId'],
        extras: { unique: true },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Favorite',
        foreignKey: {
          name: 'Favorite_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Favorite',
        foreignKey: {
          name: 'Favorite_venueId_fkey',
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
