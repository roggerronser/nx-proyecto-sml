import { Module } from '@nestjs/common';
import { SintomaService } from './sintoma.service';
import { SintomaController } from './sintoma.controller';

@Module({
  providers: [SintomaService],
  controllers: [SintomaController]
})
export class SintomaModule {}
