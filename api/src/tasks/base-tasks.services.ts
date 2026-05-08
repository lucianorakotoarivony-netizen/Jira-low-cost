import { PrismaService } from "src/prisma/prisma.service";
import { TaskResponseDto } from "./dto/task-response.dto";
import { core_task } from "generated/prisma/client";
import { NotFoundException } from "@nestjs/common";

export abstract class BaseTasksService {
    protected readonly TASK_STATUS = {
        TODO: 'todo',
        IN_PROGRESS: 'in_progress',
        DONE: 'done',
        PENDING:'pending',
        CANCELED: 'canceled'
      } as const;
    protected readonly TASK_INCLUDE = {
        auth_user_core_task_assignedToToauth_user:{
          select:{ username: true},
        },
        auth_user_core_task_created_by_idToauth_user:{
          select:{ username: true},
        }
    }
    protected toResponseDto(task: any): TaskResponseDto{
        return { 
          id: Number(task.id),
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          difficulty: task.difficulty,
          assignedTo: task.auth_user_core_task_assignedToToauth_user?.username ?? null,
          createdBy: task.auth_user_core_task_created_by_idToauth_user!.username,
          createdAt: task.created_at.toISOString(),
          updatedAt: task.updated_at.toISOString(),
      }
    }

    async existingTask(
        prisma: PrismaService,
        taskId: number,
        userId: number | null,
        expectedStatus: string,
    ):Promise<core_task> {
        const task = await prisma.core_task.findFirst({
            where:{id: taskId, assignedTo: userId, status: expectedStatus},
        });
        if(!task){
            throw new NotFoundException(`Tâche #${taskId} introuvable ou non assignée.`);
        }        
        return task;
    }
}