#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/4f4c97087023314640cc0aeb9e958ec683222290b27d21f02ce16d9d5105db74/contract';
import startContract from '../../snapshots/4f4c97087023314640cc0aeb9e958ec683222290b27d21f02ce16d9d5105db74/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d639bd1656d9430b55f200d04494e11171e2a19cecc4b3f3fe4c1eae80f5dfbd/contract';
import endContract from '../../snapshots/d639bd1656d9430b55f200d04494e11171e2a19cecc4b3f3fe4c1eae80f5dfbd/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('photo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
