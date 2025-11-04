import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { hashPasswordHelper } from '@/helpers/util';
import aqp from 'api-query-params';
import { CreateAuthDto } from '@/auth/dto/create-auth.dto';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';



@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) 
    private userModel: Model<User>,
    
  ) {}

  isEmailExist = async(email : string) => {
    const user = await this.userModel.exists({email : email})
    if(user){
      return true;
    }
    return false;
  }
  async create(createUserDto: CreateUserDto) {
    const {name , password , email} = createUserDto

    // Check email exist
    const isExist = await this.isEmailExist(email);
    if(isExist){
      throw new BadRequestException(`Email đã tồn tại: ${email}. Vui lòng sử dụng email khác!`);
    }

    // Hash password
    const hashPassword = await hashPasswordHelper(password);  
    
    // Create user
    const user = await this.userModel.create({
      name, email, password: hashPassword
    })
    
    return {
      _id : user._id
    };
  }

  async findAll(query : string, page : number , limit : number) {
    const {filter , sort} = aqp(query);

    if(filter.page) delete filter.page
    if(filter.limit) delete filter.limit

    let current = page;
    let pageSize = limit;

    filter.isActive = true;

    if(current === 0){
      throw new BadRequestException(`gia tri cua current phai lon hon 0`)
    }

    if(pageSize <= 0 || pageSize >= 100){
      throw new BadRequestException("gia tri cua pageSize phai lon hon 0 va nho hon 100")
    }

    if(!current) current = 1;
    if(!pageSize) pageSize = 10;

    const totalItems = ((await this.userModel.find(filter)).length)
    const totalPages = Math.ceil(totalItems / pageSize);
    const skip = (current - 1) * (pageSize)

    const result = await this.userModel
                              .find(filter)
                              .limit(pageSize)
                              .skip(skip)
                              .sort(sort as any)
                              
                              
          
    return {
      result ,
      totalPages
    };
  }

  async findOne(id: string) {
    const user = await this.userModel.findById(id).select('-password'); ;
    if (!user) {
      throw new BadRequestException(`Không tìm thấy user với id: ${id}`);
    }
    return user;
  }

  async findByEmail(email : string) {
    return await this.userModel.findOne({email})
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const isExist = await this.isEmailExist(updateUserDto.email)
    if(isExist){
      throw new BadRequestException("email da ton tai trong he thong")
    }
    const user = await this.userModel.findByIdAndUpdate(
      id, 
      updateUserDto,
      { new: true } // Trả về document sau khi update
    );
    
    if (!user) {
      throw new BadRequestException(`Không tìm thấy user với id: ${id}`);
    }
    
    return user;
  }

  async remove(id: string) {
    const user = await this.userModel.findByIdAndUpdate(
      id,
      {isActive : false},
      {new : true}
    );
    
    if (!user) {
      throw new BadRequestException(`Không tìm thấy user với id: ${id}`);
    }
    
    return {
      message: `Đã xóa user với id: ${id}`,
      deletedUser: user
    };
  }

  async handleRegister(registerDto : CreateAuthDto){
     const {email , password , name} = registerDto

    // Check email exist
    const isExist = await this.isEmailExist(email);
    if(isExist){
      throw new BadRequestException(`Email đã tồn tại: ${email}. Vui lòng sử dụng email khác!`);
    }

    // Hash password
    const hashPassword = await hashPasswordHelper(password);  
    
    // Create user
    const user = await this.userModel.create({
      name, 
      email, 
      password: hashPassword,
      isActive : false,
      codeId : uuidv4(),
      codeExpired : dayjs().add(1,'hours')
    })

    //tra ra phan hoi
    return {
      user : user
    }

    //send Email 
    
    return {
      _id : user._id
    };  
  }
}
