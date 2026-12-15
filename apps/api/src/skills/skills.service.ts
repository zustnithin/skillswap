import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LearnSkillDto, TeachSkillDto } from './dto/skills.dto';

@Injectable()
export class SkillsService {
  constructor(private readonly prisma: PrismaService) {}

  categories() {
    return this.prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: { skills: { orderBy: { name: 'asc' } } },
    });
  }

  private async ensureSkill(skillId: string): Promise<void> {
    const skill = await this.prisma.skill.findUnique({ where: { id: skillId }, select: { id: true } });
    if (!skill) throw new NotFoundException('Skill not found');
  }

  async teach(userId: string, dto: TeachSkillDto) {
    await this.ensureSkill(dto.skillId);
    const { skillId, ...rest } = dto;
    return this.prisma.userTeachSkill.upsert({
      where: { userId_skillId: { userId, skillId } },
      update: rest,
      create: { userId, skillId, ...rest },
      include: { skill: { include: { category: true } } },
    });
  }

  async learn(userId: string, dto: LearnSkillDto) {
    await this.ensureSkill(dto.skillId);
    const { skillId, ...rest } = dto;
    return this.prisma.userLearnSkill.upsert({
      where: { userId_skillId: { userId, skillId } },
      update: rest,
      create: { userId, skillId, ...rest },
      include: { skill: { include: { category: true } } },
    });
  }
}
