import { Module } from '@nestjs/common';
import { UsersModule } from './module/user/user.module';

@Module({
  imports: [UsersModule],
})
export class AppModule {}
