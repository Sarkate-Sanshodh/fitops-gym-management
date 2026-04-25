import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, OneToMany } from "typeorm";
import { MemberProfile } from "src/member/entity/member.entity";
import { Subscription } from "src/subscription/entity/subscription.entity";
import { Payment } from "src/payment/entity/payment.entity";
import { Attendance } from "src/attendance/entity/attendance.entity";


export enum UserRole {
    ADMIN = 'admin',
    MEMBER = 'member',
    STAFF = 'staff',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name!: string;

    @Column()
    email: string;

    @Column()
    passwordHash: string;

    @Column({ type: 'varchar', nullable: true })
    phone: string;


    @Column({ type: 'enum', enum: UserRole, default: UserRole.MEMBER })
    role: UserRole;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
    MemberProfile: any;

    @OneToOne(() => MemberProfile, (profile) => profile.user)
    memberProfile: MemberProfile;

    // A User can have multiple subscriptions over time (e.g., renewing every month)
  @OneToMany(() => Subscription, (subscription) => subscription.user)
  subscriptions: Subscription[];

  @OneToMany(() => Payment, (payment) => payment.user)
  payments: Payment[];

  @OneToMany(() => Attendance, (attendance) => attendance.user)
  attendanceRecords: Attendance[];


  @Column({ type: 'boolean', default: false }) // Users start unverified
  isVerified: boolean;

  @Column({ type: 'varchar', nullable: true })
  otp: string | null;

  @Column({ type: 'timestamp', nullable: true })
  otpExpiresAt: Date | null;

}
