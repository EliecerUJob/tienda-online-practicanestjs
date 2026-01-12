
import { Injectable } from '@nestjs/common';
import { readFileSync, writeFileSync } from "fs";
import { User } from './UserInterface';
import { UserDTO } from './user.dto';

@Injectable()
export class UserService {

    path:string = "src/datos.json"
    data:User[] = JSON.parse(readFileSync(this.path, 'utf-8'));

    constructor() {}

    async getAll():Promise<User[]>{
        return await this.data;
    }

    async getByUsername(username:string):Promise<User>{
        const user = this.data.find((u:User) => u.username === username)
        return await user ?? { username:"", email:"", password:"" };
    }

    async createUser(newUser:User):Promise<void>{
        this.data.push(newUser);
        await writeFileSync(this.path, JSON.stringify(this.data, null, 2));
    }

    async deleteUser(username:string):Promise<void>{
        this.data = this.data.filter((u:User)=>u.username !== username);
        await writeFileSync(this.path, JSON.stringify(this.data, null, 2));
    }

    async editUser(username:string, editedBody:Partial<User>):Promise<void>{
        const index = this.data.findIndex((u:User)=>u.username = username);
        if (index !== -1) {
            this.data[index] = { ...this.data[index], ...editedBody};
            await writeFileSync(this.path, JSON.stringify(this.data, null, 2));
        }else{
            throw new Error("User not found");
        }
    }
    
}