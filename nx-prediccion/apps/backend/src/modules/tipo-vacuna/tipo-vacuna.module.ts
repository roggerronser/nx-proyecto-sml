import { Module } from '@nestjs/common';
import { TipoVacunaService } from './tipo-vacuna.service';
import { TipoVacunaController } from './tipo-vacuna.controller';

@Module({
  providers: [TipoVacunaService],
  controllers: [TipoVacunaController]
})
export class TipoVacunaModule {}
