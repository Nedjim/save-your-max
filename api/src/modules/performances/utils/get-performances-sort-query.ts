import { Prisma } from '@prisma/client';
import { PerformanceSortValue } from '../types';

type PerformanceCursor = {
  id: string;
  date: Date;
};

type PerformanceSortQuery = {
  orderBy: Prisma.PerformanceOrderByWithRelationInput[];
  cursorFilter: Prisma.PerformanceWhereInput;
};

export const getPerformanceSortQuery = (
  sortBy: PerformanceSortValue,
  cursor?: PerformanceCursor,
): PerformanceSortQuery => {
  switch (sortBy) {
    case 'date-asc':
      return {
        orderBy: [{ date: 'asc' }, { id: 'desc' }],
        cursorFilter: cursor
          ? {
              OR: [
                {
                  date: {
                    gt: cursor.date,
                  },
                },
                {
                  date: cursor.date,
                  id: {
                    lt: cursor.id,
                  },
                },
              ],
            }
          : {},
      };

    case 'date-desc':
      return {
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        cursorFilter: cursor
          ? {
              OR: [
                {
                  date: {
                    lt: cursor.date,
                  },
                },
                {
                  date: cursor.date,
                  id: {
                    lt: cursor.id,
                  },
                },
              ],
            }
          : {},
      };
  }
};
