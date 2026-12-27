// Assisted-by: Antigravity:Gemini Neon (2026-12-27)
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class GenerateProductDraftDto {
  @IsString({ message: 'Catatan produk harus berupa teks.' })
  @IsNotEmpty({ message: 'Catatan produk wajib diisi.' })
  @MinLength(10, { message: 'Catatan produk minimal 10 karakter.' })
  @MaxLength(1000, { message: 'Catatan produk maksimal 1000 karakter.' })
  prompt: string;
}
