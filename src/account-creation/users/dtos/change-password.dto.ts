// TEST/account-creation/users/dtos/change-password.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({ description: 'User ID', example: '507f1f77bcf86cd799439011' })
  @IsString()
  @IsNotEmpty()
  _id: string;

  @ApiProperty({ description: 'New password (min 7 characters)', example: 'NewSecurePass123' })
  @IsString()
  @MinLength(7)
  Password: string;
}
