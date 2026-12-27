// Assisted-by: Antigravity:Gemini Neon (2026-12-27)
import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AiService } from './ai.service';
import { GenerateProductDraftDto } from './dto/generate-product-draft.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @Post('product-draft')
  @HttpCode(HttpStatus.OK)
  async generateProductDraft(@Body() dto: GenerateProductDraftDto) {
    const result = await this.aiService.generateProductDraft(dto.prompt);
    return {
      statusCode: HttpStatus.OK,
      message: result.usedFallback
        ? 'Draf produk dibuat dengan penyesuaian fallback aman. Harap tinjau sebelum menyimpan.'
        : 'Draf produk berhasil dibuat oleh AI. Harap tinjau sebelum menyimpan.',
      data: result.draft,
      meta: {
        model: result.model,
        usedFallback: result.usedFallback,
        warnings: result.warnings,
      },
    };
  }
}
