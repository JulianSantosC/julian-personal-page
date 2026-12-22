import {
  Body, Controller, HttpCode, Logger, Post, ServiceUnavailableException, UseGuards,
} from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { SendContactMessage } from '../../../domain/use-cases/send-contact-message';
import { CreateContactDto } from '../dto/create-contact.dto';

@Controller('contact')
@UseGuards(ThrottlerGuard)
export class ContactController {
  private readonly logger = new Logger(ContactController.name);

  constructor(private readonly sendContactMessage: SendContactMessage) {}

  @Post()
  @HttpCode(204)
  async send(@Body() { name, email, message, website }: CreateContactDto) {
    if (website) return;

    try {
      await this.sendContactMessage.execute({ name, email, message });
    } catch (error) {
      this.logger.warn(`Contact delivery failed: ${error instanceof Error ? error.message : 'unknown error'}`);
      throw new ServiceUnavailableException('El correo no está disponible por el momento.');
    }
  }
}
