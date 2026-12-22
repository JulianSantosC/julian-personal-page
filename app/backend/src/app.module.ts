import { Module } from '@nestjs/common';
import { HealthController } from './health/transport/http/health.controller';
import { ContactModule } from './modules/contact/contact.module';

@Module({ imports: [ContactModule], controllers: [HealthController] })
export class AppModule {}
