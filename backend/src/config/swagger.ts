import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Application } from 'express';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Student Portal Enhanced API',
      version: '1.0.0',
      description: 'Production-ready enterprise API documentation for Student Portal Enhanced',
    },
    servers: [
      {
        url: '/api',
        description: 'API Base Path',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            email: { type: 'string', format: 'email' },
            firstName: { type: 'string' },
            lastName: { type: 'string' },
            role: { type: 'string', enum: ['STUDENT', 'TEACHER', 'ADMIN'] },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        StudentProfile: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            userId: { type: 'string', format: 'uuid' },
            rollNumber: { type: 'string' },
            dateOfBirth: { type: 'string', format: 'date' },
            photoUrl: { type: 'string', nullable: true },
            department: { type: 'string', nullable: true },
            phoneNumber: { type: 'string', nullable: true },
            address: { type: 'string', nullable: true },
            batch: { type: 'string', nullable: true },
          },
        },
        Note: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            title: { type: 'string' },
            description: { type: 'string', nullable: true },
            subjectId: { type: 'string', format: 'uuid' },
            semesterId: { type: 'string', format: 'uuid' },
            fileUrl: { type: 'string' },
            fileType: { type: 'string' },
            fileSize: { type: 'integer' },
            downloads: { type: 'integer' },
            views: { type: 'integer' },
          },
        },
        Notification: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            userId: { type: 'string', format: 'uuid' },
            title: { type: 'string' },
            message: { type: 'string' },
            type: { type: 'string' },
            isRead: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        AILog: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            userId: { type: 'string', format: 'uuid' },
            feature: { type: 'string' },
            provider: { type: 'string' },
            modelName: { type: 'string' },
            promptTokens: { type: 'integer', nullable: true },
            completionTokens: { type: 'integer', nullable: true },
            totalTokens: { type: 'integer', nullable: true },
            latencyMs: { type: 'integer' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: [
    './src/modules/**/*.ts',
    './src/routes/**/*.ts',
    './dist/modules/**/*.js',
    './dist/routes/**/*.js',
  ],
};

const swaggerSpec = swaggerJSDoc(options);

export const setupSwagger = (app: Application): void => {
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get('/api/docs-json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });
};

export default swaggerSpec;
