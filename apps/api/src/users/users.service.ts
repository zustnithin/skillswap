import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ExploreQueryDto, UpdateProfileDto } from './dto/users.dto';

const profileInclude = {
  profile: true,
  teachSkills: { include: { skill: { include: { category: true } } } },
  learnSkills: { include: { skill: { include: { category: true } } } },
  reviewsReceived: { select: { rating: true } },
} satisfies Prisma.UserInclude;

type UserWithProfile = Prisma.UserGetPayload<{ include: typeof profileInclude }>;

export function presentUser(user: UserWithProfile) {
  const { passwordHash: _passwordHash, reviewsReceived, ...rest } = user;
  const averageRating = reviewsReceived.length
    ? Math.round((reviewsReceived.reduce((sum, r) => sum + r.rating, 0) / reviewsReceived.length) * 10) / 10
    : null;
  return { ...rest, averageRating, reviewCount: reviewsReceived.length };
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId }, include: profileInclude });
    if (!user) throw new NotFoundException('User not found');
    return presentUser(user);
  }

  async updateMe(userId: string, dto: UpdateProfileDto) {
    await this.prisma.profile.upsert({
      where: { userId },
      update: dto,
      create: { userId, displayName: dto.displayName ?? 'SkillSwap user', ...dto },
    });
    return this.me(userId);
  }

  async explore(query: ExploreQueryDto, currentUserId?: string) {
    const blockedIds = currentUserId
      ? (await this.prisma.block.findMany({
          where: { OR: [{ blockerId: currentUserId }, { blockedId: currentUserId }] },
          select: { blockerId: true, blockedId: true },
        })).flatMap((b) => [b.blockerId, b.blockedId])
      : [];
    const where: Prisma.UserWhereInput = {
      profile: { isPublic: true },
      ...(currentUserId ? { id: { notIn: [...new Set([currentUserId, ...blockedIds])] } } : {}),
      ...(query.category || query.mode
        ? { teachSkills: { some: { ...(query.mode ? { mode: query.mode } : {}), ...(query.category ? { skill: { category: { slug: query.category } } } : {}) } } }
        : {}),
      ...(query.search
        ? {
            OR: [
              { username: { contains: query.search, mode: 'insensitive' } },
              { profile: { displayName: { contains: query.search, mode: 'insensitive' } } },
              { profile: { bio: { contains: query.search, mode: 'insensitive' } } },
              { teachSkills: { some: { skill: { name: { contains: query.search, mode: 'insensitive' } } } } },
              { learnSkills: { some: { skill: { name: { contains: query.search, mode: 'insensitive' } } } } },
            ],
          }
        : {}),
    };
    const users = await this.prisma.user.findMany({
      where, include: profileInclude, take: 100,
      orderBy: query.sort === 'name' ? { username: 'asc' } : { createdAt: 'desc' },
    });
    const presented = users.map(presentUser);
    if (query.sort === 'rating') presented.sort((a, b) => (b.averageRating ?? 0) - (a.averageRating ?? 0));
    return presented;
  }

  async byUsername(username: string) {
    const user = await this.prisma.user.findUnique({ where: { username }, include: profileInclude });
    if (!user || user.profile?.isPublic === false) throw new NotFoundException('User not found');
    return presentUser(user);
  }
}
