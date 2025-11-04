
import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '@/modules/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { comparePasswordHelper } from '@/helpers/util';
import { CreateAuthDto } from './dto/create-auth.dto';


@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}


  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(username);
    const isValidPassword = await comparePasswordHelper(pass, user.password)
    
    if(!user || !isValidPassword) {
      return null;
    }

    if(!user.isActive){
      throw new UnauthorizedException("tai khoan da bi vo hieu hoa")
    }

    return user;
  }

   async login(user: any) {
    const payload = { 
      username: user.email, 
      sub: user._id,
      name : user.name,
      role : user.role
    };
    return {
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        address: user.address,
        role: user.role,
        accountType: user.accountType,
        isActive: user.isActive,
      },
      access_token: this.jwtService.sign(payload),
    };
  }

  handleRegister = async(registerDto : CreateAuthDto) => {
    return await this.usersService.handleRegister(registerDto)
  }

}
