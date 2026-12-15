import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register') @ApiOperation({ summary: 'Register and receive JWT tokens' })
  register(@Body() dto: RegisterDto) { return this.auth.register(dto); }

  @Post('login') @ApiOperation({ summary: 'Log in and receive JWT tokens' })
  login(@Body() dto: LoginDto) { return this.auth.login(dto); }
}
