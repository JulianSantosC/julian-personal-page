import { ContactMailer } from '../domain/services/contact-mailer';
import type { ContactMessage } from '../domain/entities/contact-message';

export class ResendContactMailer implements ContactMailer {
  constructor(private readonly config: {
    apiKey?: string;
    from?: string;
    to?: string;
  }) {}

  async send({ name, email, message }: ContactMessage) {
    const { apiKey, from, to } = this.config;
    if (!apiKey || !from || !to) throw new Error('Email delivery is not configured');

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(12_000),
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: 'Nuevo mensaje desde el portafolio',
        text: `Nombre: ${name}\nCorreo: ${email}\n\n${message}`,
      }),
    });

    await response.body?.cancel();
    if (!response.ok) throw new Error(`Email provider returned HTTP ${response.status}`);
  }
}
