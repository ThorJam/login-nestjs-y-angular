import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateSessionDto {

  @IsNotEmpty()
  id: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  token: string;

  @IsNotEmpty()
  refreshToken: string;
}
