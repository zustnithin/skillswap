import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Mode, SkillLevel } from '@prisma/client';
import { IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class TeachSkillDto {
  @ApiProperty({ description: 'Existing skill id' }) @IsString() skillId!: string;
  @ApiPropertyOptional({ enum: SkillLevel }) @IsOptional() @IsEnum(SkillLevel) level?: SkillLevel;
  @ApiPropertyOptional({ enum: Mode }) @IsOptional() @IsEnum(Mode) mode?: Mode;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(500) description?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) @Max(60) yearsExperience?: number;
}

export class LearnSkillDto {
  @ApiProperty({ description: 'Existing skill id' }) @IsString() skillId!: string;
  @ApiPropertyOptional({ enum: SkillLevel }) @IsOptional() @IsEnum(SkillLevel) level?: SkillLevel;
  @ApiPropertyOptional({ enum: Mode }) @IsOptional() @IsEnum(Mode) mode?: Mode;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(500) goal?: string;
}
