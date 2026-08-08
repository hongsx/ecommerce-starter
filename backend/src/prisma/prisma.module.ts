import { Module } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prismaProvider = {
  provide: 'PRISMA',
  useFactory: () => {
    const client = new PrismaClient();
    return client;
  },
};

@Module({
  providers: [prismaProvider],
  exports: [prismaProvider],
})
export class PrismaModule {}
