import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class RequestEmailChangeOtpDto {
  @ApiProperty({ example: 'new-admin@webin10.com', description: 'New email address to update to' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'New email address is required' })
  newEmail!: string;
}

export class VerifyEmailChangeOtpDto {
  @ApiProperty({ example: 'new-admin@webin10.com', description: 'New email address being verified' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'New email address is required' })
  newEmail!: string;

  @ApiProperty({ example: '123456', description: '6-digit verification code sent to new email' })
  @IsString()
  @IsNotEmpty({ message: 'Verification code is required' })
  @Length(6, 6, { message: 'Verification code must be exactly 6 digits' })
  otp!: string;
}
