import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get() @ApiOperation({ summary: 'Health check (database + optional Redis)' })
  async health() {
    let database = 'ok';
    try { await this.prisma.$queryRaw`SELECT 1`; } catch { database = 'unavailable'; }
    let redis = 'not-configured';
    if (this.prisma.redis) {
      try { redis = (await this.prisma.redis.ping()) === 'PONG' ? 'ok' : 'unavailable'; } catch { redis = 'unavailable'; }
    }
    return { status: database === 'ok' ? 'ok' : 'degraded', database, redis, timestamp: new Date().toISOString() };
  }
}
