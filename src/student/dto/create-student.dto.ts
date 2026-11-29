import { IsEmail, IsString, MinLength } from "class-validator";

export class CreateStudentDto {
    @IsString()
    id: string;

    @IsString()
    @MinLength(3,{message : "Panjang nama minimal 3"})
    name:string;

    @IsEmail()
    email:string;

    @IsString()
    major:string;
}
