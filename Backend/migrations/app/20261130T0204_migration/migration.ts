#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/06450fc23aa6305ac5df4ed4ff8ca591083a468356c4dec1277733dcf62e1414/contract';
import endContract from '../../snapshots/06450fc23aa6305ac5df4ed4ff8ca591083a468356c4dec1277733dcf62e1414/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/6042681c5ba98b476f67e1eaaa3860ea739baa42f3ba8973bb5f67b7823b4a33/contract';
import startContract from '../../snapshots/6042681c5ba98b476f67e1eaaa3860ea739baa42f3ba8973bb5f67b7823b4a33/contract.json' with { type: 'json' };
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
        typeName: 'BookingStatus',
        members: ['pending', 'confirmed', 'rejected', 'cancelled'],
      }),
      this.createTable({
        schema: 'public',
        table: 'Booking',
        columns: [
          col('createdAt', 'timestamp(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamp-string@1', typeParams: { precision: 3 } },
          }),
          col('date', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('depositPaid', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('endTime', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('playerId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('receiptPublicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('receiptUrl', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rejectionReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('remaining', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('startTime', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', '"BookingStatus"', {
            notNull: true,
            default: lit('pending'),
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'BookingStatus' } },
          }),
          col('totalPrice', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('venueId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Booking',
        index: 'Booking_playerId_idx',
        columns: ['playerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Booking',
        index: 'Booking_venueId_date_idx',
        columns: ['venueId', 'date'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Booking',
        index: 'Booking_venueId_date_startTime_key',
        columns: ['venueId', 'date', 'startTime'],
        extras: { unique: true },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Booking',
        foreignKey: {
          name: 'Booking_playerId_fkey',
          columns: ['playerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Booking',
        foreignKey: {
          name: 'Booking_venueId_fkey',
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
