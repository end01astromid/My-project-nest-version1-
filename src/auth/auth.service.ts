import { Injectable,ConflictException, UnauthorizedException, BadRequestException } from "@nestjs/common";
import { Model } from "mongoose";
import { User } from "../users/user.schema";
import * as bcrypt from 'bcrypt'
import { RegisterDto,LoginDto, UpdateProfileDto } from "./dto";
import { InjectModel } from "@nestjs/mongoose";
import { JwtService } from "@nestjs/jwt";
import { access } from "fs";

@Injectable()
export class AuthService {
    constructor(@InjectModel(User.name) private userModel :Model<User>, @InjectModel(User.name) private Usermodel: Model<User>, private JwtService: JwtService){}

    async register(dto: RegisterDto){
        const {email, password} = dto

        const candidate = await this.userModel.findOne({email})
        if(candidate) {
            throw new ConflictException('Пользователь с таким email уже существует');
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new this.userModel({
            email,
            password: hashedPassword,
        })

        const usersave = await newUser.save()

        return {
            id: usersave._id,
            email: usersave.email,
        }
    }
    
    
    async login(dto:LoginDto ){
        const {email,password} = dto
        const chekUser = await this.Usermodel.findOne({email})

    if (!chekUser) {
      throw new UnauthorizedException('Неверный email или пароль');
}     
   // 2. Сравнение хэша пароля из БД с паролем от клиента
    const isPasswordValid = await bcrypt.compare(password, chekUser.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Неверный email или пароль');
    }  

    const payload = {sub: chekUser._id, email: chekUser.email};
    return {
        message: "Успех",
        access_token: await this.JwtService.signAsync(payload),
    }
  }




  async updateProfile(userId:string, dto: UpdateProfileDto){
    const updateData: any = {}

    if(dto.email) {
        const existingUser = await this.Usermodel.findOne({
            email: dto.email
        })
    }
    else {
        throw new BadRequestException('Email уже занят');
    }

    updateData.email = dto.email;
  
    if(dto.password) {
        const hashedPassword = await bcrypt.hash(dto.password, 10)
        updateData.password = hashedPassword
    }

    return this.Usermodel.findByIdAndUpdate(
        userId,
        updateData,
        {new: true},
    )

}

}





