import { IsISO8601 } from "class-validator";
export class TaskResponseDto{
    id: number;
    title: string;
    description : string | null;
    status : string;
    priority : string;
    difficulty : string;
    assignedTo : string | null;
    createdBy : string;
    @IsISO8601()
    createdAt : string;
    @IsISO8601()
    updatedAt : string;
}