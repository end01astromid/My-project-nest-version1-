import { Body, Controller, Post, Get, HttpCode, HttpStatus, UseGuards,Request } from "@nestjs/common";
import { AuthService, LoginService } from "./auth.service";
import { RegisterDto,LoginDto } from "./dto";
import { JwtAuthGurad } from "./jwt-auth.guard";

@Controller()
export class AuthController {
    constructor(private readonly Authservice: AuthService ){}
    @Post('register')
    register(@Body() dto: RegisterDto){
        return this.Authservice.register(dto)
    }
}

@Controller()
export class LoginController{
  constructor(private readonly Loginservice: LoginService) {}
  @Post('login')
   @HttpCode(HttpStatus.OK)
  logins(@Body() Logindto:LoginDto ){
      return this.Loginservice.login(Logindto)
  }
}



@Controller('profile')
export class ProfileController {
    @UseGuards(JwtAuthGurad)
    @Get()
    getProfile(@Request() req) {
        return req.user
       
    }
}