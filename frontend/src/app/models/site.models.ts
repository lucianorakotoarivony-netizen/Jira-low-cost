export interface AuthResponse{
    token: string,
    user:{
        id: number,
        username: string,
        role: string
    }
}

export interface Tasks{
    id: number;
    title: string;
    description : string | null;
    status : string;
    priority : string;
    difficulty : string;
    assignedTo : string | null;
    createdBy : string;
    createdAt : string;
    updatedAt : string;
}