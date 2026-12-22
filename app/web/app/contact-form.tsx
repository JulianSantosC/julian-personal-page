'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState, type FormEvent } from 'react';

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? (process.env.NODE_ENV === 'development' ? 'http://localhost:4000' : '');

export function ContactForm() {
  const [status, setStatus] = useState({ kind: 'idle', message: '' });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === 'pending') return;
    const form = event.currentTarget;

    if (!apiUrl) {
      setStatus({ kind: 'error', message: 'El formulario no está disponible en este momento.' });
      return;
    }

    const payload = Object.fromEntries(new FormData(form));
    setStatus({ kind: 'pending', message: 'Enviando tu mensaje…' });
    try {
      const response = await fetch(`${apiUrl.replace(/\/$/, '')}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(90_000),
      });
      if (response.status === 204) {
        form.reset();
        setStatus({ kind: 'success', message: 'Tu mensaje fue enviado. Gracias por escribirme.' });
        return;
      }
      if (response.status === 429) {
        setStatus({ kind: 'error', message: 'Espera un minuto antes de volver a intentarlo.' });
        return;
      }
      if (response.status === 400) {
        const result = await response.json();
        const errors = Array.isArray(result.message) ? result.message : [];
        setStatus({ kind: 'error', message: errors[0] ?? 'Revisa los datos del formulario.' });
        return;
      }
      throw new Error('Contact request failed');
    } catch {
      setStatus({ kind: 'error', message: 'No fue posible enviar el mensaje. Tus datos siguen en el formulario para que puedas reintentar.' });
    }
  }

  return (
    <form onSubmit={submit} className="contact-form">
      <fieldset disabled={status.kind === 'pending'}>
        <label>Nombre <input autoComplete="name" name="name" placeholder="Tu nombre" required minLength={2} maxLength={100} /></label>
        <label>Correo <input autoComplete="email" name="email" type="email" placeholder="tu@correo.com" required maxLength={254} /></label>
        <label className="message-field">Mensaje <textarea name="message" placeholder="Cuéntame qué tienes en mente" required minLength={20} maxLength={3000} rows={4} /></label>
        <div className="trap" aria-hidden="true"><label>Sitio web <input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <button className="button primary" type="submit">Enviar mensaje <ArrowUpRight aria-hidden="true" size={17} /></button>
      </fieldset>
      <p role="status" className={`form-status ${status.kind}`}>{status.message}</p>
    </form>
  );
}
