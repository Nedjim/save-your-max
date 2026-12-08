import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateExercisesDto } from './dto/create-exercise.dto';

@Injectable()
export class ExercisesService {
  constructor(private prisma: PrismaService) {}

  async create(profileId: string, dto: CreateExercisesDto) {
    try {
      return await this.prisma.exercise.create({
        data: {
          title: dto.title.trim(),
          prCalculations: dto.prCalculations ?? [],
          profile: {
            connect: { id: profileId },
          },
        },
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException(
          'An exercise with this title already exists',
        );
      }

      throw error;
    }
  }

  async delete(profileId: string, exerciseId: string) {
    const deleted = await this.prisma.exercise.deleteMany({
      where: {
        profileId,
        id: exerciseId,
      },
    });

    if (deleted.count === 0) {
      throw new Error('Exercise not found or not authorized');
    }

    return deleted;
  }

  async findOne(profileId: string, exerciseId: string) {
    const exercise = await this.prisma.exercise.findUnique({
      where: {
        profileId,
        id: exerciseId,
      },
    });

    if (!exercise) {
      throw new NotFoundException('Exercise not found');
    }

    return exercise;
  }

  async findAll(profileId: string) {
    return this.prisma.exercise.findMany({
      where: { profileId },
      orderBy: { title: 'asc' },
    });
  }
}
