import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import {LoginDto} from '../auth/dto/login.dto'
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { VerifyOtpDto } from './dto/verify-otp.dto';


@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ){}
    async login(loginDto: LoginDto){
        const {email , password} = loginDto;
        const user = await this.userService.findByEmail(email);
        if(!user){
            throw new UnauthorizedException('Invalid email or password');
        }
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash)

        if(!isPasswordValid){
            throw new UnauthorizedException('Invalid email or password');
        }

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role 
        }

        // Sign and return the token along with basic user info
    
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.memberProfile,
            }
        }
    }

    async verifyOtpAndLogin( verifyOtpDto: VerifyOtpDto ){
     const {email , otp } = verifyOtpDto;
     const user  = await this.userService.findByEmail(email);
     if (!user) throw new UnauthorizedException('User not found');

     // Check if OTP matches and is not expired
     if(user.otp !== otp || !user.otpExpiresAt || Date.now() > user.otpExpiresAt.getTime()){
        throw new UnauthorizedException('Invalid or expired OTP');
     }

     // OTP is correct! Update user in DB 
     user.isVerified = true;
     user.otp = null;
     user.otpExpiresAt = null;

     await this.userService.updateUser(user);

     const payload = {
        sub : user.id,
        email: user.email,
        role: user.role
        
     }

     return {
    message: 'Email verified successfully!',
    access_token: this.jwtService.sign(payload),
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  };


    }
}
