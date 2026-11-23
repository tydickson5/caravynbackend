import { ExecutionContext, Injectable } from '@nestjs/common';

import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    handleRequest(err: any, user: any, info: any, context: ExecutionContext, status?: any) {
    
    //console.log('JWKS url:', `${process.env.SUPABASE_URL_DEV}/auth/v1/.well-known/jwks.json`);
    return super.handleRequest(err, user, info, context, status);
  }
}