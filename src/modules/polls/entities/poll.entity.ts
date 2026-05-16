import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BaseEntity } from '../../../common/entities/base.entity';
import { POLL_STATUS_VALUES, PollStatus } from '../../../common/enums';

export class PollOptionEntity {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  label: string;

  @ApiProperty()
  startsAt: Date;

  @ApiProperty()
  endsAt: Date;

  @ApiPropertyOptional()
  courtName?: string | null;

  @ApiPropertyOptional()
  maxPlayers?: number | null;
}

export class PollEntity extends BaseEntity {
  @ApiProperty()
  title: string;

  @ApiPropertyOptional()
  description?: string | null;

  @ApiProperty({ example: '2026-06-01' })
  playDate: string;

  @ApiProperty({ enum: POLL_STATUS_VALUES })
  status: PollStatus;

  @ApiProperty({ format: 'uuid' })
  createdById: string;

  @ApiProperty({ type: [PollOptionEntity] })
  options: PollOptionEntity[];
}
