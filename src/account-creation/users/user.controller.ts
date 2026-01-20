import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  Put,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { UserService } from './user.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { LoginUserDto } from './dtos/login-user.dto';
import { AssignTabsDto } from './dtos/assign-tabs.dto';
import { ChangePasswordDto } from './dtos/change-password.dto';

@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('create-user')
  @ApiOperation({ summary: 'Create users in bulk' })
  async createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }

  @Get('get-user/:userId')
  @ApiOperation({ summary: 'Get user by user ID' })
  async getUser(@Param('userId') userId: string) {
    return this.userService.getUser(userId);
  }

  @Get('get-userByCompany/:companyId')
  @ApiOperation({ summary: 'Get users by company ID' })
  async getUserByCompany(@Param('companyId') companyId: string) {
    return this.userService.getUserByCompany(companyId);
  }

  @Get('get-usersByDepartment/:departmentId')
  @ApiOperation({ summary: 'Get users by department ID' })
  async getUsersByDepartment(@Param('departmentId') departmentId: string) {
    return this.userService.getUsersByDepartment(departmentId);
  }

  @Get('get-all-users/:departmentId')
  @ApiOperation({ summary: 'Get all users by department ID' })
  async getAllUsers(@Param('departmentId') departmentId: string) {
    return this.userService.getAllUsers(departmentId);
  }

  @Delete('delete-user/:userId')
  @ApiOperation({ summary: 'Delete user by ID' })
  async deleteUser(@Param('userId') userId: string) {
    return this.userService.deleteUser(userId);
  }

  @Patch('update-user')
  @ApiOperation({ summary: 'Update user with userId in body' })
  async updateUser(@Body() updateData: UpdateUserDto) {
    return this.userService.updateUser(updateData);
  }


  @Patch('assign-tabs/:UserId')
  @ApiOperation({ summary: 'Assign tabs to user' })
  @ApiParam({ name: 'UserId', description: 'User ID' })
  async assignTabs(@Param('UserId') userId: string, @Body() tabsData: AssignTabsDto) {
    return this.userService.assignTabs(userId, tabsData);
  }

  
  @Post('user/login')
  @ApiOperation({ summary: 'User login - Get JWT token' })
  @ApiResponse({ status: 200, description: 'Login successful, returns JWT token' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async userLogin(@Body() loginDto: LoginUserDto) {
    return this.userService.userLogin(loginDto);
  }

  @Patch('reassign-access/:userId')
  @ApiOperation({ summary: 'Reassign access to user' })
  async reassignAccess(@Param('userId') userId: string) {
    return this.userService.reassignAccess(userId);
  }

  @Patch('suspend-user/:userId')
  @ApiOperation({ summary: 'Suspend user' })
  async suspendUser(@Param('userId') userId: string) {
    return this.userService.suspendUser(userId);
  }

  @Put('change-password')
  @ApiOperation({ summary: 'Change user password' })
  async changePassword(@Body() passwordData: ChangePasswordDto) {
    return this.userService.changePassword(passwordData);
  }

  // Keep existing methods for compatibility
  @Post('create-user-bulk')
  async createBulk(@Body() createUserDto: CreateUserDto) {
    return this.userService.createBulk(createUserDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const user = await this.userService.findOne(id);
    return { status: true, data: user };
  }

  @Get()
  async findAll() {
    return this.userService.findAll();
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.userService.remove(id);
    return { message: 'User deleted successfully' };
  }
}
