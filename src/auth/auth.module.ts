// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RolesGuard } from './guards/roles.guard';
import { TabPermissionGuard } from './guards/tab-permission.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { User, UserSchema } from '../account-creation/users/schemas/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  providers: [RolesGuard, TabPermissionGuard, JwtAuthGuard],
  exports: [RolesGuard, TabPermissionGuard, JwtAuthGuard],
})
export class AuthModule {}
