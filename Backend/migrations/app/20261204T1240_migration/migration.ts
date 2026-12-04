#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/e9118cfa5f5e3237a48f2863ca985e891cc48ddad57f8786ae9a5c768cadaca6/contract';
import endContract from '../../snapshots/e9118cfa5f5e3237a48f2863ca985e891cc48ddad57f8786ae9a5c768cadaca6/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e9810c6032a0815f8192db682cf21df19aed8780409b17eee39d1164e74f2158/contract';
import startContract from '../../snapshots/e9810c6032a0815f8192db682cf21df19aed8780409b17eee39d1164e74f2158/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'ContactStatus',
        members: ['new', 'read', 'resolved'],
      }),
      this.createTable({
        schema: 'public',
        table: 'ContactMessage',
        columns: [
          col('createdAt', 'timestamp(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamp-string@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('message', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', '"ContactStatus"', {
            notNull: true,
            default: lit('new'),
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'ContactStatus' } },
          }),
          col('updatedAt', 'timestamp(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamp-string@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ContactMessage',
        index: 'ContactMessage_status_createdAt_idx',
        columns: ['status', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ContactMessage',
        index: 'ContactMessage_userId_idx',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ContactMessage',
        foreignKey: {
          name: 'ContactMessage_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
          onUpdate: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
