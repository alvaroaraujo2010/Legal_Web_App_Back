import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      ok: true,
      service: 'legal-web-app-api',
      time: new Date().toISOString(),
    };
  }
}
