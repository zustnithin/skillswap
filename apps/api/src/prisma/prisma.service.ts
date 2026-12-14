import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import Redis from 'ioredis';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  /** Optional cache; null when REDIS_URL is unset or Redis is unreachable. */
  readonly redis: Redis | null;

  constructor() {
    super();
    if (process.env.REDIS_URL) {
      this.redis = new Redis(process.env.REDIS_URL, { lazyConnect: true, maxRetriesPerRequest: 1 });
      this.redis.on('error', (err: Error) => this.logger.warn(`Redis unavailable, continuing without cache: ${err.message}`));
    } else {
      this.redis = null;
    }
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
    if (this.redis) { try { await this.redis.connect(); } catch { /* cache is optional */ } }
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
    this.redis?.disconnect();
  }
}
