import { Prisma } from '@prisma/client';
import { ExerciseSortValue } from '../types';

type ExerciseCursor = {
  id: string;
  title: string;
  createdAt: Date;
};

type ExerciseSortQuery = {
  orderBy: Prisma.ExerciseOrderByWithRelationInput[];
  cursorFilter: Prisma.ExerciseWhereInput;
};

export const getExerciseSortQuery = (
  sortBy: ExerciseSortValue,
  cursor?: ExerciseCursor,
): ExerciseSortQuery => {
  switch (sortBy) {
    case 'name-asc':
      return {
        orderBy: [{ title: 'asc' }, { id: 'asc' }],
        cursorFilter: cursor
          ? {
              OR: [
                {
                  title: {
                    gt: cursor.title,
                  },
                },
                {
                  title: cursor.title,
                  id: {
                    gt: cursor.id,
                  },
                },
              ],
            }
          : {},
      };

    case 'name-desc':
      return {
        orderBy: [{ title: 'desc' }, { id: 'asc' }],
        cursorFilter: cursor
          ? {
              OR: [
                {
                  title: {
                    lt: cursor.title,
                  },
                },
                {
                  title: cursor.title,
                  id: {
                    gt: cursor.id,
                  },
                },
              ],
            }
          : {},
      };

    case 'date-asc':
      return {
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        cursorFilter: cursor
          ? {
              OR: [
                {
                  createdAt: {
                    gt: cursor.createdAt,
                  },
                },
                {
                  createdAt: cursor.createdAt,
                  id: {
                    gt: cursor.id,
                  },
                },
              ],
            }
          : {},
      };

    case 'date-desc':
      return {
        orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
        cursorFilter: cursor
          ? {
              OR: [
                {
                  createdAt: {
                    lt: cursor.createdAt,
                  },
                },
                {
                  createdAt: cursor.createdAt,
                  id: {
                    gt: cursor.id,
                  },
                },
              ],
            }
          : {},
      };
  }
};
