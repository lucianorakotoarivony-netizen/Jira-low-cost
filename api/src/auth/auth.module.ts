import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports:[
    PassportModule,
    JwtModule.register({
      publicKey: process.env.JWT_PUBLIC_KEY,
      signOptions: { algorithm: process.env.algorithm as any }
    }),
  ],
  providers:[ JwtStrategy],
  exports: [ JwtModule, PassportModule],
})
export class AuthModule {}
