import {
  IsEmail,
  IsString,
  MinLength,
  IsOptional,
  IsEnum,
} from 'class-validator';
// import { Role } from "../../user/enum/role.enum";
import { UserRole } from '../../user/entity/user.entity';

export class RegisterDto {
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email!: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password!: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsEnum(UserRole, { message: 'Role must be ADMIN, STAFF, or MEMBER' })
  role!: UserRole;
}
