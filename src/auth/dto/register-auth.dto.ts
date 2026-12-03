import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterAuthDto {
    @IsString()
    @MinLength(3, { message: 'Panjang nama minimal 3' })
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    major: string;

    @IsString()
    @MinLength(8)
    @MaxLength(72)
    password: string;
}