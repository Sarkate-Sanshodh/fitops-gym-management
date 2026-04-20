import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemberProfile } from './entity/member.entity';

@Module({
    imports: [TypeOrmModule.forFeature([MemberProfile])],
    exports: [TypeOrmModule],
})
export class MemberModule { }
