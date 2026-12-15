import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { createHash, randomBytes } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';

export function publicUser(user: User & { profile?: unknown }) {
  const { passwordHash: _passwordHash, ...rest } = user;
  return rest;
}

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService) {}

  async register(dto: RegisterDto) {
    const email = dto.email.toLowerCase().trim();
    const existing = await this.prisma.user.findFirst({ where: { OR: [{ email }, { username: dto.username }] } });
    if (existing) throw new ConflictException(existing.email === email ? 'Email already registered' : 'Username already taken');
    const user = await this.prisma.user.create({
      data: {
        email, username: dto.username,
        passwordHash: await bcrypt.hash(dto.password, 12),
        profile: { create: { displayName: dto.displayName ?? dto.username, bio: dto.bio, location: dto.location } },
      },
      include: { profile: true },
    });
    return this.issueTokens(user);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
      include: { profile: true },
    });
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.issueTokens(user);
  }

  private async issueTokens(user: User & { profile?: unknown }) {
    const accessToken = await this.jwt.signAsync({ sub: user.id, email: user.email, username: user.username, role: user.role });
    const refreshToken = randomBytes(48).toString('hex');
    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: createHash('sha256').update(refreshToken).digest('hex'),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });
    return { accessToken, refreshToken, tokenType: 'Bearer', user: publicUser(user) };
  }
}
