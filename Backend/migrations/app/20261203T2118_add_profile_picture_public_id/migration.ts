#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/85fee5f0ced062b5d9c630f3a999d47538341f91074017fe124262be2fc661fc/contract';
import startContract from '../../snapshots/85fee5f0ced062b5d9c630f3a999d47538341f91074017fe124262be2fc661fc/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e9810c6032a0815f8192db682cf21df19aed8780409b17eee39d1164e74f2158/contract';
import endContract from '../../snapshots/e9810c6032a0815f8192db682cf21df19aed8780409b17eee39d1164e74f2158/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('profilePicturePublicId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
