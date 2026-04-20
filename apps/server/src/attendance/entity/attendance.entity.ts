import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../../user/entity/user.entity';

@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Who checked in?
  @ManyToOne(() => User, (user) => user.attendanceRecords)
  user: User;

  @CreateDateColumn()
  checkInTime: Date; // Automatically logs the exact second they scan in

  // Nullable, because they might not scan out when they leave
  @Column({ type: 'timestamp', nullable: true })
  checkOutTime: Date; 
}  