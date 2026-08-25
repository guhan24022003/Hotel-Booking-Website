import { Module, Controller, Get } from '@nestjs/common';

@Controller()
class AppController {
  @Get()
  home() {
    return {
      project: 'Guhan Hotel Booking Website',
      status: 'NestJS API running'
    };
  }
}

@Module({
  controllers: [AppController],
})
export class AppModule {}
