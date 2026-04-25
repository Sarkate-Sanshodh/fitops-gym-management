// apps/server/src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { PlanModule } from './plan/plan.module';
import { MemberModule } from './member/member.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { PaymentModule } from './payment/payment.module';
import { AttendanceModule } from './attendance/attendance.module';
import { AuthModule } from './auth/auth.module';
import { MailModule } from './mail/mail.module';

@Module({
  imports: [
    // 1. Load Environment Variables globally
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // 2. Configure Database Connection securely
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        autoLoadEntities: true, // Automatically loads entities registered in feature modules
        synchronize: true, // Automatically creates database tables based on your code (Development ONLY)
      }),
    }),
    UserModule,
    PlanModule,
    MemberModule,
    SubscriptionModule,
    PaymentModule,
    AttendanceModule,
    AuthModule,
    MailModule,
  ],
})
export class AppModule {}
