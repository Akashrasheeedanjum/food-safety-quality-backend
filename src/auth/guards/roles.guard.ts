// src/auth/guards/roles.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserDocument } from '../../account-creation/users/schemas/user.schema';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user: UserDocument = request.user;

    return this.hasRequiredRole(user, requiredRoles);
  }

  private hasRequiredRole(user: UserDocument, requiredRoles: string[]): boolean {
    const userRoles = this.getUserRoles(user);
    return requiredRoles.some(role => userRoles.includes(role));
  }

  private getUserRoles(user: UserDocument): string[] {
    const roles: string[] = [];
    
    if (user.isEmployee) roles.push('employee');
    if (user.isTrainer) roles.push('trainer');
    if (user.isAuditor) roles.push('auditor');
    if (user.isProcessOwner) roles.push('process-owner');
    if (user.isDeputyOwner) roles.push('deputy-owner');
    if (user.isMember) roles.push('member');
    
    return roles;
  }
}
