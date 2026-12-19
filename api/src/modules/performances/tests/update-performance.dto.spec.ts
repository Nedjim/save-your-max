import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdatePerformanceDto } from '../dto/update-performance.dto';
describe('UpdatePerformanceDto', () => {
  it('should accept an empty sets array', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [],
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should accept multiple valid sets', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [
        {
          id: '123e4567-e89b-42d3-a456-426614174000',
          weight: 120,
          reps: 8,
        },
        {
          weight: 100.5,
          reps: 10,
        },
        {
          duration: 90,
          distance: 20.5,
        },
      ],
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should accept a set without an id', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [
        {
          weight: 120,
          reps: 8,
        },
      ],
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should accept a set with only an id', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [
        {
          id: '123e4567-e89b-42d3-a456-426614174000',
        },
      ],
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should reject a negative weight', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [{ weight: -10 }],
    });

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('should reject negative reps', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [{ reps: -5 }],
    });

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('should reject decimal reps', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [{ reps: 5.5 }],
    });

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('should reject negative duration', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [{ duration: -10 }],
    });

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('should reject decimal duration', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [{ duration: 10.5 }],
    });

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('should accept decimal weight and distance', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [
        {
          weight: 120.5,
          distance: 20.75,
        },
      ],
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should reject negative distance', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [{ distance: -10 }],
    });

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('should reject an invalid set id', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: [
        {
          id: 'invalid-uuid',
          weight: 100,
        },
      ],
    });

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('should reject a missing sets property', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {});

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'sets')).toBe(true);
  });

  it('should reject a non-array sets property', async () => {
    const dto = plainToInstance(UpdatePerformanceDto, {
      sets: {},
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'sets')).toBe(true);
  });
});
