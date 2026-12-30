import { Controller, UseGuards, Get, Req, Body, Post, Query } from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/jwt-auth.gaurd";
import { UserService } from "./users.service";
import { request } from "node:http";


@Controller('users')
export class UserController {
    constructor(private usersService: UserService){}

    @UseGuards(JwtAuthGuard)
    @Get('me')
    async GetMe(@Req() request){
        return this.usersService.getProfile(request.user.id);
    }

    @UseGuards(JwtAuthGuard)
    @Get('onboard')
    async PostOnboard(@Req() request, @Query('username') username?: string){
        return this.usersService.onboardUser(request.user.id, request.user.email, username)
    }

    @Post('waitlist')
    create(
        @Body()
        body: {
            email: string
        }
    ){
        return this.usersService.addToWaitlist(body.email)
    }

    @UseGuards(JwtAuthGuard)
    @Post('delete')
    delete(
        @Body()
        body: {
            userId: string
        }
    ){
        return this.usersService.deleteUser(body.userId)
    }

}
