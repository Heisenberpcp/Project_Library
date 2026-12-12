import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';

interface ErrorResponse {
  statusCode: number;
  message: string[];
  error: string;
}

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();

    if (exception instanceof HttpException) {
      const statusCode = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      const body: Record<string, unknown> =
        typeof exceptionResponse === 'string'
          ? { message: exceptionResponse }
          : (exceptionResponse as Record<string, unknown>);
      const bodyMessage = body.message;
      const message = Array.isArray(bodyMessage)
        ? bodyMessage.map((entry) =>
            typeof entry === 'string'
              ? entry
              : (JSON.stringify(entry) ?? exception.message),
          )
        : [typeof bodyMessage === 'string' ? bodyMessage : exception.message];
      const bodyError = body.error;

      response.status(statusCode).json({
        statusCode,
        message,
        error: typeof bodyError === 'string' ? bodyError : exception.name,
      } satisfies ErrorResponse);
      return;
    }

    this.logger.error(
      `Unhandled exception while handling ${request.method} ${request.url}`,
      exception instanceof Error ? exception.stack : String(exception),
    );
    response.status(500).json({
      statusCode: 500,
      message: ['Internal server error'],
      error: 'Internal Server Error',
    } satisfies ErrorResponse);
  }
}
