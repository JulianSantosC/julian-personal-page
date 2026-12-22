import { Transform } from 'class-transformer';
import { IsEmail, IsOptional, IsString, Length, MaxLength } from 'class-validator';
import type { ContactMessage } from '../../../domain/entities/contact-message';

function trim({ value }: { value: unknown }) {
  return typeof value === 'string' ? value.trim() : value;
}

export class CreateContactDto implements ContactMessage {
  @Transform(trim)
  @IsString({ message: 'Ingresa tu nombre.' })
  @Length(2, 100, { message: 'El nombre debe tener entre 2 y 100 caracteres.' })
  name!: string;

  @Transform(trim)
  @IsEmail({}, { message: 'Ingresa un correo válido.' })
  @MaxLength(254, { message: 'El correo debe tener hasta 254 caracteres.' })
  email!: string;

  @Transform(trim)
  @IsString({ message: 'Escribe un mensaje.' })
  @Length(20, 3000, { message: 'El mensaje debe tener entre 20 y 3000 caracteres.' })
  message!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  website?: string;
}
