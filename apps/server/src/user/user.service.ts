// apps/server/src/user/user.service.ts
import { Injectable, ConflictException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../user/entity/user.entity';
import { MemberProfile } from '../member/entity/member.entity';
import { RegisterDto } from '../auth/dto/register.dto'; // <-- Import the DTO
import * as bcrypt from 'bcrypt';
import { MailService } from 'src/mail/mail.service';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  async updateUser(user: User): Promise<User> {
      return this.userRepository.save(user);
  }
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(MemberProfile)
    private memberProfileRepository: Repository<MemberProfile>,
    private readonly mailService: MailService,
  ) {}

  // Accept the DTO directly
  async createUser(registerDto: RegisterDto): Promise<User> {
    const { email, password, name, role } = registerDto;

    // Generate a random 6-digit OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Log it to the terminal for easy testing
    this.logger.log(`Generated OTP for ${email}: ${generatedOtp}`);

    // Set expiry to 10 minutes from now
  const otpExpiry = new Date();
  otpExpiry.setMinutes(otpExpiry.getMinutes() + 10);

    // 1. Check if user already exists
    const existingUser = await this.userRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Email already in use');
    }

    // 2. Hash the password securely
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // 3. Create the User entity
    const newUser = this.userRepository.create({
      email,
      passwordHash,
      name,
      role: role || UserRole.MEMBER, // Default to MEMBER if not provided
      otp: generatedOtp,
      otpExpiresAt: otpExpiry,
    });

    const savedUser = await this.userRepository.save(newUser);



    // 4. Automatically create their blank MemberProfile
    const newProfile = this.memberProfileRepository.create({
      user: savedUser,
    });
    await this.memberProfileRepository.save(newProfile);

    await this.mailService.sendUserOtp(newUser.email , generatedOtp)
 

    // Return user without sensitive data
    delete (savedUser as any).passwordHash;
    delete (savedUser as any).otp;
    delete (savedUser as any).otpExpiresAt;
    return savedUser;

    // Fire off the email in the background
    // return { message: 'Registration initiated. Please check your email for the OTP.' };

  }
  
  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }
}