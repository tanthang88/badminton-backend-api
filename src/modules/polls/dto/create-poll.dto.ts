import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePollOptionDto {
  @ApiProperty({ example: 'Court A - 19:00' })
  @IsString()
  @MaxLength(120)
  label: string;

  @ApiProperty({ example: '2026-06-01T12:00:00.000Z' })
  @IsDateString()
  startsAt: string;

  @ApiProperty({ example: '2026-06-01T14:00:00.000Z' })
  @IsDateString()
  endsAt: string;

  @ApiPropertyOptional({ example: 'Court A' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  courtName?: string;

  @ApiPropertyOptional({ example: 8 })
  @IsOptional()
  @IsInt()
  @Min(1)
  maxPlayers?: number;
}

export class CreatePollDto {
  @ApiProperty({ example: 'Friday Badminton Session' })
  @IsString()
  @MaxLength(180)
  title: string;

  @ApiPropertyOptional({ example: 'Vote for your preferred court time.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '2026-06-01' })
  @IsDateString()
  playDate: string;

  @ApiPropertyOptional({ example: 'Thanh Da Sports Center' })
  @IsOptional()
  @IsString()
  @MaxLength(180)
  location?: string;

  @ApiProperty({ type: [CreatePollOptionDto] })
  @ValidateNested({ each: true })
  @Type(() => CreatePollOptionDto)
  @ArrayMinSize(1)
  options: CreatePollOptionDto[];
}
