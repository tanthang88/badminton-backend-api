import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class CastPollVoteDto {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  optionId: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  available: boolean;

  @ApiPropertyOptional({ example: 'Can play after 7 PM.' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  note?: string;
}
