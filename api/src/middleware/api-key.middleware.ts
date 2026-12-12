import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction,Request
  ,Response
 } from 'express';
 import { UnauthorizedException } from '@nestjs/common';
 

@Injectable()
export class ApiKeyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next:  NextFunction) {
    const apiKey = req.headers['x-api-key'];
    if (apiKey !== 'my-secret-key') {
      throw new UnauthorizedException('Invalid API key');
    }
    next();
 
  }}
