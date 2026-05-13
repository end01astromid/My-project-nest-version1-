import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthService,LoginService } from './auth.service';
import { AuthController,LoginController } from './auth.controller';
import { User, UserSchema } from '../users/user.schema';
import {JwtModule} from '@nestjs/jwt'

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    JwtModule.register({
      global: true,
      secret: 'SECRET_KEY',
      signOptions: {expiresIn: '60m'}
    })
  ],
  controllers: [AuthController,LoginController ],
  providers: [AuthService,LoginService],
})

export class AuthModule {}
