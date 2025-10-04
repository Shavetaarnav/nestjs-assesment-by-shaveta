import { CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { ROLE_PERMISSIONS, USERS } from '../module/user/data'

export function PermissionGuard(requiredPermission: string) {
  return class implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
      const request = context.switchToHttp().getRequest();
      const userId = Number(request.headers['authorization']);

      const user = USERS.find(u => u.id === userId);
      if (!user) throw new ForbiddenException('User not found');

      const userPermissions = user.roles.flatMap(role => {
        const roleData = ROLE_PERMISSIONS.find(r => r.code === role);
        return roleData ? roleData.permissions : [];
      });

      if (!userPermissions.includes(requiredPermission)) {
        throw new ForbiddenException('Not allowed to perform action due to insufficient permissions.');
      }

      return true;
    }
  };
}
