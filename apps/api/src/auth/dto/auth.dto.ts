import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'demo@skillswap.app' }) @IsEmail() email!: string;
  @ApiProperty({ example: 'demo' }) @IsString() @Matches(/^[a-z0-9_]{3,30}$/, { message: 'username must be 3-30 lowercase letters, numbers or underscores' }) username!: string;
  @ApiProperty({ example: 'demo1234' }) @IsString() @MinLength(8) @MaxLength(72) password!: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() @MaxLength(80) displayName?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() @MaxLength(500) bio?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() @MaxLength(120) location?: string;
}

export class LoginDto {
  @ApiProperty({ example: 'demo@skillswap.app' }) @IsEmail() email!: string;
  @ApiProperty({ example: 'demo1234' }) @IsString() @MinLength(1) @MaxLength(72) password!: string;
}
