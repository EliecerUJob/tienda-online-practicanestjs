
import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDTO } from './user.dto';

@Controller('/users')
export class UserController {

    constructor(private users:UserService){}

    @Get() 
    async getAll(){
        return await this.users.getAll();
    }

    @Get('/:username')
    async getByUsername(@Param('username') username:string){
        return await this.users.getByUsername(username);
    }

    @Post()
    async createUser(@Body() createUserDTO:UserDTO){
        this.users.createUser(createUserDTO);
        return "User created successfully!."
    }

    @Delete('/:username')
    async deleteUser(@Param('username') username:string){
        this.users.deleteUser(username);
        return "User removed successfully";
    }

    @Put('/:username')
    async editUser(@Param('username') username:string, @Body() editedUser:UserDTO){
        this.users.editUser(username, editedUser);
        return "User edited successfully";
    }
    
}