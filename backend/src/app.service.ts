import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }

  getInfo() {
    return {
      name: process.env.APP_NAME || 'Booking System',
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      apiDocs: '/api',
    };
  }
}
