import { Body, Controller, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthenticatedUser, JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ExploreQueryDto, UpdateProfileDto } from './dto/users.dto';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('me') @UseGuards(JwtAuthGuard) @ApiBearerAuth() @ApiOperation({ summary: 'Current user profile' })
  me(@CurrentUser() user: AuthenticatedUser) { return this.users.me(user.id); }

  @Patch('me') @UseGuards(JwtAuthGuard) @ApiBearerAuth() @ApiOperation({ summary: 'Update current user profile' })
  updateMe(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpdateProfileDto) { return this.users.updateMe(user.id, dto); }

  // Declared before :username so "explore" is not captured as a username.
  @Get('explore') @UseGuards(JwtAuthGuard) @ApiBearerAuth() @ApiOperation({ summary: 'Explore public users by search/category/mode/sort' })
  explore(@CurrentUser() user: AuthenticatedUser, @Query() query: ExploreQueryDto) { return this.users.explore(query, user.id); }

  @Get(':username') @ApiOperation({ summary: 'Public profile by username' })
  byUsername(@Param('username') username: string) { return this.users.byUsername(username); }
}
