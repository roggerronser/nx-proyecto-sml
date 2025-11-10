import { Module } from '@nestjs/common';
import { VacunaService } from './vacuna.service';
import { VacunaController } from './vacuna.controller';

@Module({
  providers: [VacunaService],
  controllers: [VacunaController]
})
export class VacunaModule {}
