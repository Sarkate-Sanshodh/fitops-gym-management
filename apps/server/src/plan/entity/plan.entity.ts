import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { Subscription } from "src/subscription/entity/subscription.entity";

@Entity('plans')
export class Plan {
   @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  // Using decimal for money to prevent rounding errors
  @Column({ type: 'decimal', precision: 10, scale: 2 }) 
  price: number;

  @Column({ type: 'int' }) // E.g., 30 for monthly, 365 for yearly
  durationInDays: number;

  @Column({ type: 'boolean', default: true }) // Gym owners can disable old plans
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Subscription, (subscription) => subscription.plan)
  subscriptions: Subscription[];
}