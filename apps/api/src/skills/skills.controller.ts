import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthenticatedUser, JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { LearnSkillDto, TeachSkillDto } from './dto/skills.dto';
import { SkillsService } from './skills.service';

@ApiTags('skills')
@Controller('skills')
export class SkillsController {
  constructor(private readonly skills: SkillsService) {}

  @Get('categories') @ApiOperation({ summary: 'List categories with their skills' })
  categories() { return this.skills.categories(); }

  @Post('teach') @UseGuards(JwtAuthGuard) @ApiBearerAuth() @ApiOperation({ summary: 'Add/update a skill the current user teaches' })
  teach(@CurrentUser() user: AuthenticatedUser, @Body() dto: TeachSkillDto) { return this.skills.teach(user.id, dto); }

  @Post('learn') @UseGuards(JwtAuthGuard) @ApiBearerAuth() @ApiOperation({ summary: 'Add/update a skill the current user wants to learn' })
  learn(@CurrentUser() user: AuthenticatedUser, @Body() dto: LearnSkillDto) { return this.skills.learn(user.id, dto); }
}
