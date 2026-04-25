import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entity/user.entity';
import { UserService } from './user.service';
import { MemberProfile } from '../member/entity/member.entity';
import { MailModule } from 'src/mail/mail.module';

@Module({
    imports: [
      TypeOrmModule.forFeature([User, MemberProfile]),
      MailModule
    ],
    exports: [TypeOrmModule, UserService],
    providers: [UserService],
})
export class UserModule {}
