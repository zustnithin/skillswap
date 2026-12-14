import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';

/** Consistent error shape: { statusCode, error, message, path, timestamp }. */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Internal server error';
    let error = 'Internal Server Error';
    if (exception instanceof HttpException) {
      const body = exception.getResponse();
      if (typeof body === 'string') { message = body; error = exception.name; }
      else if (body && typeof body === 'object') {
        const record = body as { message?: string | string[]; error?: string };
        message = record.message ?? exception.message;
        error = record.error ?? exception.name;
      }
    } else {
      this.logger.error(exception instanceof Error ? exception.stack : String(exception));
    }
    response.status(status).json({ statusCode: status, error, message, path: request.url, timestamp: new Date().toISOString() });
  }
}
