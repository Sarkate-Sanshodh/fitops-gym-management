import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { from } from 'rxjs';

@Injectable()
export class MailService {
    private transporter;
    
 constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('SMTP_HOST'),
      port: this.configService.get<number>('SMTP_PORT'),
      secure: false, // true for 465, false for other ports
      auth: {
        user: this.configService.get<string>('SMTP_USER'),
        pass: this.configService.get<string>('SMTP_PASS'),
      },
    });
  }

  async sendUserOtp(email: string , otp: string){
    const mailOptions = { 
    from: this.configService.get<string>('SMTP_USER'),
    to: email,
    subject: 'Welcome to FitSync! Verify your Email',
      html: `
        <h2>Welcome to FitSync Gym!</h2>
        <p>Your One-Time Password (OTP) to complete your registration is:</p>
        <h1 style="color: #4CAF50; letter-spacing: 5px;">${otp}</h1>
        <p>This code will expire in 10 minutes.</p>
      `,
  };

  await this.transporter.sendMail(mailOptions);
}

}
