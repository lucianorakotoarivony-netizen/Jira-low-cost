import { Controller, Get, Body, Patch, Param,  UseGuards, Request } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}


  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Request() req) {
    const userId = req.user.userId;
    return this.tasksService.findAll(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: any) {
    const userId = req.user.userId;
    return this.tasksService.findOne(+id, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/take')
  take(@Param('id') id: string, @Request() req: any){
    const userId = req.user.userId;
    return this.tasksService.takeTask(+id, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/finish')
  finish(@Param('id') id: string, @Request() req: any){
    const userId = req.user.userId;
    return this.tasksService.finishTask(+id, userId);
  }
  @UseGuards(JwtAuthGuard)
  @Patch(':id/abandon')
  abandon(@Param('id') id: string, @Request() req: any){
    const userId = req.user.userId;
    return this.tasksService.abandonTask(+id, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/accept')
  accept(@Param('id') id: string, @Request() req: any){
    const userId = req.user.userId;
    return this.tasksService.acceptTask(+id, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/decline')
  decline(@Param('id') id: string, @Request() req: any){
    const userId = req.user.userId;
    return this.tasksService.declineTask(+id, userId);
  }
}
