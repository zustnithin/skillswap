import { ApiPropertyOptional } from '@nestjs/swagger';
import { Mode } from '@prisma/client';
import { IsBoolean, IsEnum, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) displayName?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(500) bio?: string;
  @ApiPropertyOptional() @IsOptional() @IsUrl() avatarUrl?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(120) location?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(60) timezone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(200) availability?: string;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isPublic?: boolean;
}

export class ExploreQueryDto {
  @ApiPropertyOptional() @IsOptional() @IsString() search?: string;
  @ApiPropertyOptional({ description: 'Category slug' }) @IsOptional() @IsString() category?: string;
  @ApiPropertyOptional({ enum: Mode }) @IsOptional() @IsEnum(Mode) mode?: Mode;
  @ApiPropertyOptional({ enum: ['newest', 'rating', 'name'] }) @IsOptional() @IsString() sort?: string;
}
