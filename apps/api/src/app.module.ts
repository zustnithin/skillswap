import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SkillsModule } from './skills/skills.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    // JWT_SECRET must be set in production; the fallback is a labelled dev-only default.
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET ?? 'dev-only-change-me',
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN ?? '7d' },
    }),
    PrismaModule, AuthModule, UsersModule, SkillsModule, HealthModule,
  ],
})
export class AppModule {}
