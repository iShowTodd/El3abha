#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/316c5b3d21dbd853288c8f395f397d228da1ce3ea7c12524ef5d3341af57199b/contract';
import startContract from '../../snapshots/316c5b3d21dbd853288c8f395f397d228da1ce3ea7c12524ef5d3341af57199b/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/4b14bfbc981f3930de20aac5fb53a0a1108381a23c05a1b149b5590d061264a0/contract';
import endContract from '../../snapshots/4b14bfbc981f3930de20aac5fb53a0a1108381a23c05a1b149b5590d061264a0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropIndex({ schema: 'public', table: 'Booking', index: 'Booking_reference_key' }),
      this.dropColumn({ schema: 'public', table: 'Booking', column: 'reference' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
