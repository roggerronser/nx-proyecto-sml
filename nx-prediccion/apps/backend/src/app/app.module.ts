import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HttpModule } from '@nestjs/axios';
import { AdminModule } from '../modules/admin/admin.module';
import { HttpClientModule } from '@angular/common/http';

@Module({
  imports: [HttpModule,AdminModule,HttpClientModule], 
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
