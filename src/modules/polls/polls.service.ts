import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SQL, and, asc, eq, gte, lte } from 'drizzle-orm';
import { MESSAGES } from '../../common/constants';
import { PollStatus } from '../../common/enums';
import { DRIZZLE, Database } from '../../database/database.provider';
import { pollOptions, pollVotes, polls } from '../../database/schema';
import { CastPollVoteDto } from './dto/cast-poll-vote.dto';
import { CreatePollDto } from './dto/create-poll.dto';
import { PollCalendarQueryDto } from './dto/poll-calendar-query.dto';

@Injectable()
export class PollsService {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async create(createPollDto: CreatePollDto, createdById: string) {
    return this.db.transaction(async (tx) => {
      const [poll] = await tx
        .insert(polls)
        .values({
          title: createPollDto.title,
          description: createPollDto.description,
          playDate: createPollDto.playDate,
          location: createPollDto.location,
          createdById,
        })
        .returning();

      if (!poll) {
        throw new InternalServerErrorException(MESSAGES.POLL_CREATION_FAILED);
      }

      const options = await tx
        .insert(pollOptions)
        .values(
          createPollDto.options.map((option) => ({
            pollId: poll.id,
            label: option.label,
            startsAt: new Date(option.startsAt),
            endsAt: new Date(option.endsAt),
            courtName: option.courtName,
            maxPlayers: option.maxPlayers,
          })),
        )
        .returning();

      return {
        ...poll,
        options,
      };
    });
  }

  async closePoll(pollId: string) {
    const [poll] = await this.db
      .update(polls)
      .set({
        status: PollStatus.CLOSED,
        updatedAt: new Date(),
      })
      .where(eq(polls.id, pollId))
      .returning();

    return poll;
  }

  async castVote(pollId: string, userId: string, castPollVoteDto: CastPollVoteDto) {
    const [vote] = await this.db
      .insert(pollVotes)
      .values({
        pollId,
        userId,
        optionId: castPollVoteDto.optionId,
        available: castPollVoteDto.available,
        note: castPollVoteDto.note,
      })
      .onConflictDoUpdate({
        target: [pollVotes.userId, pollVotes.optionId],
        set: {
          available: castPollVoteDto.available,
          note: castPollVoteDto.note,
          updatedAt: new Date(),
        },
      })
      .returning();

    return vote;
  }

  async findAll() {
    return this.db.query.polls.findMany({
      with: {
        options: true,
      },
      orderBy: [asc(polls.playDate), asc(polls.createdAt)],
    });
  }

  async getCalendar(query: PollCalendarQueryDto) {
    const now = new Date();
    const year = query.year ?? now.getUTCFullYear();
    const month = query.month ?? now.getUTCMonth() + 1;
    const from = `${year}-${String(month).padStart(2, '0')}-01`;
    const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const to = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;

    const filters: SQL[] = [eq(polls.status, PollStatus.OPEN)];

    filters.push(gte(polls.playDate, from));
    filters.push(lte(polls.playDate, to));

    const rows = await this.db.query.polls.findMany({
      where: filters.length ? and(...filters) : undefined,
      with: {
        options: true,
      },
      orderBy: [asc(polls.playDate), asc(polls.createdAt)],
    });

    const grouped = rows.reduce<Record<string, Array<(typeof rows)[number]>>>(
      (calendar, poll) => {
        calendar[poll.playDate] = calendar[poll.playDate] ?? [];
        calendar[poll.playDate].push(poll);
        return calendar;
      },
      {},
    );

    return {
      year,
      month,
      days: Array.from({ length: lastDay }, (_, index) => {
        const day = index + 1;
        const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        return {
          date,
          polls: grouped[date] ?? [],
        };
      }),
    };
  }
}
