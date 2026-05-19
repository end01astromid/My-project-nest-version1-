import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthService,LoginService } from './auth.service';
import { AuthController,LoginController, ProfileController } from './auth.controller';
import { User, UserSchema } from '../users/user.schema';
import {JwtModule} from '@nestjs/jwt'
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || "your-secret-key",
      signOptions: {expiresIn: '60m'}
    })
  ],
  controllers: [AuthController,LoginController, ProfileController ],
  providers: [AuthService,LoginService, JwtStrategy],
})

export class AuthModule {}
