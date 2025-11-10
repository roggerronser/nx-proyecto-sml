import { Module } from '@nestjs/common';
import { ResultadoService } from './resultado.service';
import { ResultadoController } from './resultado.controller';

@Module({
  providers: [ResultadoService],
  controllers: [ResultadoController]
})
export class ResultadoModule {}
