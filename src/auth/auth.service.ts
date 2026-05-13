import { Injectable,ConflictException, UnauthorizedException } from "@nestjs/common";
import { Model } from "mongoose";
import { User } from "../users/user.schema";
import * as bcrypt from 'bcrypt'
import { RegisterDto,LoginDto } from "./dto";
import { InjectModel } from "@nestjs/mongoose";
import { JwtService } from "@nestjs/jwt";
import { access } from "fs";

@Injectable()
export class AuthService {
    constructor(@InjectModel(User.name) private userModel :Model<User>){}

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
    
}




@Injectable()
export class LoginService {
    constructor(@InjectModel(User.name)private Usermodel: Model<User>, private JwtService: JwtService) {}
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
}