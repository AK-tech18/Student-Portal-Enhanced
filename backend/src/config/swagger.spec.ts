import swaggerSpec from './swagger';

describe('Swagger Documentation', () => {
  it('should generate valid OpenAPI definition', () => {
    const spec = swaggerSpec as any;
    expect(spec).toBeDefined();
    expect(spec.openapi).toBe('3.0.0');
    expect(spec.info.title).toBe('Student Portal Enhanced API');
    expect(spec.paths).toBeDefined();
  });
});
