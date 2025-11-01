import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsEmail, IsOptional } from 'class-validator';

export class UpdateUserDto {
    @IsOptional()
    @IsEmail()
    email?: string;
    
    @IsOptional()
    name?: string;
    
    @IsOptional()
    phone?: string;
    
    @IsOptional()
    address?: string;
    
    @IsOptional()
    image?: string;

    @IsOptional()
    isActive?: boolean
}
