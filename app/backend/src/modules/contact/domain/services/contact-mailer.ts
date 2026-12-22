import type { ContactMessage } from '../entities/contact-message';

export abstract class ContactMailer {
  abstract send(message: ContactMessage): Promise<void>;
}
