import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { TaskResponseDto } from './dto/task-response.dto';
import { BaseTasksService } from './base-tasks.services';

@Injectable()
export class TasksService extends BaseTasksService{
  constructor( private prisma: PrismaService){
    super();
  }
  async findAll(userId: number): Promise<TaskResponseDto[]> {
    const user = await this.prisma.auth_user.findUnique({where:{id: userId}});
    const where = user?.is_superuser
    ? {}
    :{
      OR: [
            { status: this.TASK_STATUS.TODO, assignedTo: null },
            { status: this.TASK_STATUS.TODO, assignedTo: userId },
            { status: this.TASK_STATUS.IN_PROGRESS, assignedTo: userId },
            { status: this.TASK_STATUS.PENDING, assignedTo: userId},
            { status: this.TASK_STATUS.DONE },
          ],
    };
    const tasks = await this.prisma.core_task.findMany({
      where,
      orderBy: { created_at: 'desc'},
      include: this.TASK_INCLUDE
    })
    return tasks.map(task => this.toResponseDto(task)) 
  }

  async findOne(taskId: number, userId: number): Promise<TaskResponseDto> {
    const user = await this.prisma.auth_user.findUnique({ where: { id: userId } });
    const where = user?.is_superuser
      ? { id: taskId }
      : {
          id: taskId,
          OR: [
            { status: this.TASK_STATUS.TODO, assignedTo: null },
            { status: this.TASK_STATUS.TODO, assignedTo: userId },
            { status: this.TASK_STATUS.IN_PROGRESS, assignedTo: userId },
            { status: this.TASK_STATUS.PENDING, assignedTo: userId},
            { status: this.TASK_STATUS.DONE },
          ],
        };

    const task = await this.prisma.core_task.findFirst({
      where,
      include: this.TASK_INCLUDE,
    });

    if (!task) {
      throw new NotFoundException(`Tâche #${taskId} introuvable.`);
    }
    return this.toResponseDto(task);
  }

  async takeTask(taskId: number, userId: number): Promise<TaskResponseDto>{
    const task = await this.existingTask(this.prisma, taskId, null, this.TASK_STATUS.TODO);
    const user = await this.prisma.core_userprofile.findFirst({where:{user_id: userId}});
    const levels = ["junior", "mid", "senior", "lead"];
    const userLevel = levels.indexOf(user?.role.toLocaleLowerCase()!);
    const taskLevel = levels.indexOf(task?.difficulty!);

    if(taskLevel > userLevel){
      throw new UnauthorizedException("Cette tâche n'est pas adapté à votre niveau");
    }

    if(task.status !== this.TASK_STATUS.TODO){
      throw new UnauthorizedException("Assurer vous de prendre une tâche avec le status 'à faire'");
    }

    const updated = await this.prisma.core_task.update({where:{id: taskId},
    data:{
      status:this.TASK_STATUS.IN_PROGRESS,
      assignedTo:userId,
    },
  include: this.TASK_INCLUDE,
  });
    return this.toResponseDto(updated)
  }

  async finishTask(taskId: number, userId:number):Promise<TaskResponseDto>{
    const task = await this.existingTask(this.prisma, taskId, userId, this.TASK_STATUS.IN_PROGRESS);
    if(task.status !== this.TASK_STATUS.IN_PROGRESS){
      throw new UnauthorizedException("Seuls les tâches avec un status 'en cours' peuvent être fini")
    }
    if(task.assignedTo !== userId){
      throw new UnauthorizedException('Vous ne pouvez finir que vos propres tâches')
    }

    const updated = await this.prisma.core_task.update({where:{id: taskId},
    data:{
      status:this.TASK_STATUS.DONE
    },
    include: this.TASK_INCLUDE,
  });
  return this.toResponseDto(updated);
  }

  async abandonTask(taskId: number, userId: number): Promise<TaskResponseDto>{
    const task = await this.existingTask(this.prisma, taskId, userId, this.TASK_STATUS.IN_PROGRESS);
    if(task.assignedTo !== userId){
      throw new UnauthorizedException('Vous ne pouvez abandonner que vos propres tâches');
    }
    if(task.status !== this.TASK_STATUS.IN_PROGRESS){
      throw new UnauthorizedException("Vous ne pouvez abandonner que les tâches avec le status 'en cours'");
    }
    const update = await this.prisma.core_task.update({where:{id:taskId},
    data:{
      status: this.TASK_STATUS.TODO,
      assignedTo: null,
    },
    include: this.TASK_INCLUDE,
  });
  return this.toResponseDto(update);
  }

  async acceptTask(taskId: number, userId: number): Promise<TaskResponseDto>{
    const task = await this.existingTask(this.prisma, taskId, userId, this.TASK_STATUS.PENDING);
    if(task.assignedTo !== userId){
      throw new UnauthorizedException('Vous ne pouvez accepter que les tâches qui vont été assigné');
    }
    if(task.status !== this.TASK_STATUS.PENDING){
      throw new UnauthorizedException("Vous ne pouvez accepter que les tâches avec le status 'en attente'");
    }
    const update = await this.prisma.core_task.update({where:{id:taskId},
    data:{
      status: this.TASK_STATUS.IN_PROGRESS,
    },
    include:this.TASK_INCLUDE,
    });
    return this.toResponseDto(update);
  }

  async declineTask(taskId: number, userId: number): Promise<TaskResponseDto>{
    const task = await this.existingTask(this.prisma, taskId, userId, this.TASK_STATUS.PENDING);
    if(task.assignedTo !== userId){
      throw new UnauthorizedException('Vous ne pouvez decliner que les tâches qui vous ont été assigné');
    }
    if(task.status !== this.TASK_STATUS.PENDING){
      throw new UnauthorizedException("Vous ne pouvez décliner que les tâches avec le status 'en attente'");
    }
    const update = await this.prisma.core_task.update({where:{id: taskId},
    data:{
      status: this.TASK_STATUS.TODO,
      assignedTo: null,
    },
  include: this.TASK_INCLUDE,
});
return this.toResponseDto(update);
  }
}
