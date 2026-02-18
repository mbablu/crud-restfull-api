import { IsEmail, isEmail, IsNotEmpty, isString, IsString } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    name: string

    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsString()
    password: string
}
