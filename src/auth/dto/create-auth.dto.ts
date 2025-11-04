import { IsNotEmpty, IsOptional } from "class-validator";

export class CreateAuthDto {
    @IsNotEmpty({message : 'email là không được bỏ trống'})
    email : string
    @IsNotEmpty({message : 'password là không được bỏ trống'})
    password : string

    @IsOptional()
    name : string
}
