#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/316c5b3d21dbd853288c8f395f397d228da1ce3ea7c12524ef5d3341af57199b/contract';
import endContract from '../../snapshots/316c5b3d21dbd853288c8f395f397d228da1ce3ea7c12524ef5d3341af57199b/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d639bd1656d9430b55f200d04494e11171e2a19cecc4b3f3fe4c1eae80f5dfbd/contract';
import startContract from '../../snapshots/d639bd1656d9430b55f200d04494e11171e2a19cecc4b3f3fe4c1eae80f5dfbd/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Venue',
        column: col('instapayAddress', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Booking',
        column: 'contactEmail',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Booking',
        column: 'contactName',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Booking',
        column: 'contactPhone',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Booking',
        column: 'reference',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'Booking',
        index: 'Booking_reference_key',
        columns: ['reference'],
        extras: { unique: true },
      }),
      this.createIndex({
        schema: 'public',
        table: 'Booking',
        index: 'Booking_venueId_status_idx',
        columns: ['venueId', 'status'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
