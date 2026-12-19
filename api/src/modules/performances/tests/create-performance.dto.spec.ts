import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { PerformanceDto } from '../dto/performance.dto';

describe('PerformanceDto', () => {
  it('should accept valid data with multiple sets', async () => {
    const dto = plainToInstance(PerformanceDto, {
      date: '2026-11-27T10:00:00.000Z',
      sets: [
        {
          weight: 100,
          reps: 10,
        },
        {
          weight: 102.5,
          reps: 8,
        },
      ],
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.date).toBeInstanceOf(Date);
  });

  it('should accept valid data without date', async () => {
    const dto = plainToInstance(PerformanceDto, {
      sets: [
        {
          weight: 100,
          reps: 10,
        },
      ],
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should accept an empty sets array', async () => {
    const dto = plainToInstance(PerformanceDto, {
      sets: [],
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should reject missing sets', async () => {
    const dto = plainToInstance(PerformanceDto, {});

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'sets')).toBe(true);
  });

  describe('sets', () => {
    it('should accept sets with different measurements', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [
          { weight: 100, reps: 10 },
          { duration: 90 },
          { distance: 20, weight: 10.5 },
        ],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });

    it('should accept a set without measurements', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{}],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });

    it('should reject a negative weight', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ weight: -10, reps: 10 }],
      });

      const errors = await validate(dto);

      expect(
        errors[0].children?.[0].children?.some(
          (error) => error.property === 'weight',
        ),
      ).toBe(true);
    });

    it('should accept a decimal weight', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ weight: 10.5, reps: 10 }],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });

    it('should accept a weight equal to zero', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ weight: 0, reps: 10 }],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });

    it('should reject negative reps', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ weight: 100, reps: -5 }],
      });

      const errors = await validate(dto);

      expect(
        errors[0].children?.[0].children?.some(
          (error) => error.property === 'reps',
        ),
      ).toBe(true);
    });

    it('should reject decimal reps', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ weight: 100, reps: 5.5 }],
      });

      const errors = await validate(dto);

      expect(
        errors[0].children?.[0].children?.some(
          (error) => error.property === 'reps',
        ),
      ).toBe(true);
    });

    it('should accept reps equal to zero', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ weight: 100, reps: 0 }],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });

    it('should reject negative duration', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ duration: -10 }],
      });

      const errors = await validate(dto);

      expect(errors).not.toHaveLength(0);
    });

    it('should reject decimal duration', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ duration: 10.5 }],
      });

      const errors = await validate(dto);

      expect(errors).not.toHaveLength(0);
    });

    it('should accept duration equal to zero', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ duration: 0 }],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });

    it('should reject negative distance', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ distance: -10 }],
      });

      const errors = await validate(dto);

      expect(errors).not.toHaveLength(0);
    });

    it('should accept decimal distance', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ distance: 10.5 }],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });

    it('should accept distance equal to zero', async () => {
      const dto = plainToInstance(PerformanceDto, {
        sets: [{ distance: 0 }],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });
  });

  describe('date', () => {
    it('should reject an invalid date', async () => {
      const dto = plainToInstance(PerformanceDto, {
        date: 'invalid-date',
        sets: [],
      });

      const errors = await validate(dto);

      expect(errors.some((error) => error.property === 'date')).toBe(true);
    });

    it('should accept a valid Date object', async () => {
      const dto = plainToInstance(PerformanceDto, {
        date: new Date('2026-11-27T10:00:00.000Z'),
        sets: [],
      });

      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
    });
  });
});
