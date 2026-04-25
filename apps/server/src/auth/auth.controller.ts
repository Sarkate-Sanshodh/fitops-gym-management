import { Body, Controller, Post } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UserService } from 'src/user/user.service';
import {LoginDto} from './dto/login.dto';
import {AuthService} from './auth.service';
import { VerifyOtpDto } from './dto/verify-otp.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly userService:UserService,private readonly authService:AuthService){}

   @Post('register')
   async register(@Body() registerDto: RegisterDto) {
    // Pass the entire DTO directly to the service
    const user = await this.userService.createUser(registerDto);
    
    return {
      message: 'User registered successfully',
      user,
    };
  }

  // --- NEW LOGIN ENDPOINT ---
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    // Pass the DTO straight to the service
    return this.authService.login(loginDto);
  }

@Post('verify-otp')
async verifyOtp(@Body() verifyOtpDto: VerifyOtpDto) {
  return this.authService.verifyOtpAndLogin(verifyOtpDto);
}
}