import type { ContactMessage } from '../entities/contact-message';
import type { ContactMailer } from '../services/contact-mailer';

export class SendContactMessage {
  constructor(private readonly mailer: ContactMailer) {}

  execute(message: ContactMessage): Promise<void> {
    return this.mailer.send(message);
  }
}
