#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/06450fc23aa6305ac5df4ed4ff8ca591083a468356c4dec1277733dcf62e1414/contract';
import startContract from '../../snapshots/06450fc23aa6305ac5df4ed4ff8ca591083a468356c4dec1277733dcf62e1414/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/4f4c97087023314640cc0aeb9e958ec683222290b27d21f02ce16d9d5105db74/contract';
import endContract from '../../snapshots/4f4c97087023314640cc0aeb9e958ec683222290b27d21f02ce16d9d5105db74/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('profilePicture', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
