import { Body, Controller, Post, HttpCode, HttpStatus } from "@nestjs/common";
import { AuthService, LoginService } from "./auth.service";
import { RegisterDto,LoginDto } from "./dto";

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


