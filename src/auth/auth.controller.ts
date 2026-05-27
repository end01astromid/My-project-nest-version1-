import { Body, Controller, Post, Get,Patch, HttpCode, HttpStatus, UseGuards,Request } from "@nestjs/common";
import { AuthService} from "./auth.service";
import { RegisterDto,LoginDto, UpdateProfileDto } from "./dto";
import { JwtAuthGurad } from "./jwt-auth.guard";

@Controller()
export class AuthController {
    constructor(private readonly Authservice: AuthService,){}
    @Post('register')
    register(@Body() dto: RegisterDto){
        return this.Authservice.register(dto)
    }


 @Post('login')
   @HttpCode(HttpStatus.OK)
   logins(@Body() Logindto:LoginDto ){
      return this.Authservice.login(Logindto)
  }

@UseGuards(JwtAuthGurad)
@Patch("update-profile")
updateProfile(
    @Request() req,
    @Body() dto: UpdateProfileDto
) {
    return this.Authservice.updateProfile(
        req.user.userId,
        dto
    );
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