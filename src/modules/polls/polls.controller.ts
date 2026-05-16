import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Request } from 'express';
import { DEFAULT_VERSION } from '../../common/constants';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums';
import { RolesGuard } from '../../common/guards/roles.guard';
import { RequestUser } from '../../common/types/request-user.type';
import { CastPollVoteDto } from './dto/cast-poll-vote.dto';
import { CreatePollDto } from './dto/create-poll.dto';
import { PollCalendarQueryDto } from './dto/poll-calendar-query.dto';
import { PollEntity } from './entities/poll.entity';
import { PollsService } from './polls.service';

type AuthenticatedRequest = Request & {
  user: RequestUser;
};

@ApiTags('polls')
@Controller({
  path: 'polls',
  version: DEFAULT_VERSION,
})
export class PollsController {
  constructor(private readonly pollsService: PollsService) {}

  @Get()
  @ApiOperation({ summary: 'List all polls' })
  @ApiOkResponse({ type: [PollEntity] })
  findAll() {
    return this.pollsService.findAll();
  }

  @Get('calendar')
  @ApiOperation({ summary: 'List open polls grouped by play date' })
  @ApiOkResponse({
    description: 'Calendar map keyed by YYYY-MM-DD play date.',
  })
  getCalendar(@Query() query: PollCalendarQueryDto) {
    return this.pollsService.getCalendar(query);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a poll. Admin only.' })
  @ApiCreatedResponse({ type: PollEntity })
  create(@Body() createPollDto: CreatePollDto, @Req() req: AuthenticatedRequest) {
    return this.pollsService.create(createPollDto, req.user.id);
  }

  @Patch(':pollId/close')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Close a poll. Admin only.' })
  @ApiOkResponse({ type: PollEntity })
  closePoll(@Param('pollId', ParseUUIDPipe) pollId: string) {
    return this.pollsService.closePoll(pollId);
  }

  @Post(':pollId/votes')
  @UseGuards(RolesGuard)
  @Roles(UserRole.USER, UserRole.ADMIN, UserRole.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cast or update a poll vote. User and admin.' })
  @ApiCreatedResponse({ description: 'The created or updated poll vote.' })
  castVote(
    @Param('pollId', ParseUUIDPipe) pollId: string,
    @Body() castPollVoteDto: CastPollVoteDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.pollsService.castVote(pollId, req.user.id, castPollVoteDto);
  }
}
