import {
  Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger,
} from '@nestjs/common';
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger: Logger = new Logger();   // request va response larni chiroyli tarzda terminalda chop etamiz.

  public intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {
    const recordTime = Date.now();                         // Request arrived time
    const requestType = context.getType<GqlContextType>(); // Request type 

    if (requestType === 'http') {
      return next.handle().pipe(
        tap((response) => {
          const responseTime = Date.now() - recordTime;

          this.logger.log(
            `${this.stringify(response)} - ${responseTime}ms`,
            'RESPONSE',
          );
        }),
      );
    } else if (requestType === 'graphql') {
      /* (1) Print Request */
      const gqlContext = GqlExecutionContext.create(context);
      this.logger.log(
        `${this.stringify(gqlContext.getContext().req.body)}`,
        'REQUEST',
      );

      /* (2) Errors handling via GraphQL */

      /* (3) No Errors, giving Response below */
      return next.handle().pipe(
        tap((context) => {
          const responseTime = Date.now() - recordTime;
          this.logger.log(
            `${this.stringify(context)} - ${responseTime}ms \n\n`,
            'RESPONSE',
          );
        }),
      );
    }
    return next.handle();
  }

  private stringify(context: ExecutionContext): string {
    return JSON.stringify(context).slice(0, 77);
  }
}
