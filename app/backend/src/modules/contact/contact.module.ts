import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { ContactMailer } from './domain/services/contact-mailer';
import { SendContactMessage } from './domain/use-cases/send-contact-message';
import { ResendContactMailer } from './infrastructure/resend-contact-mailer';
import { ContactController } from './transport/http/controllers/contact.controller';

@Module({
  imports: [ThrottlerModule.forRoot([{ ttl: 60_000, limit: 5 }])],
  controllers: [ContactController],
  providers: [
    {
      provide: ContactMailer,
      useFactory: () => new ResendContactMailer({
        apiKey: process.env.RESEND_API_KEY,
        from: process.env.CONTACT_FROM,
        to: process.env.CONTACT_TO,
      }),
    },
    {
      provide: SendContactMessage,
      inject: [ContactMailer],
      useFactory: (mailer: ContactMailer) => new SendContactMessage(mailer),
    },
  ],
})
export class ContactModule {}
