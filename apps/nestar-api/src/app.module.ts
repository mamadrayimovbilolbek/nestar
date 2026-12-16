import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AppResolver } from './app.resolver';
import { ApolloDriver } from '@nestjs/apollo';
import { GraphQLModule } from '@nestjs/graphql';
import { ComponentsModule } from './components/components.module';
import { DatabaseModule } from './database/database.module';
import { T } from './libs/types/common';

@Module({
  imports: [  // app module ichida ishlaydigan narsalarni shuyerda import qilib olamiz.
    ConfigModule.forRoot(),   // .env fileni o'qish uchun yordamga keladi.
    GraphQLModule.forRoot({   // GraphQLModule chaqirib olib uni configuratsiyalarini qilyapmiz
      driver: ApolloDriver,
      playground: true,
      uploads: false,
      autoSchemaFile: true,
      formatError: (error: T) => {   // GraphQL xatolarini formatlaydi. va frontend dasturchi bn ishlashda yordam boladi.
        const graphQLFormattedError = {
          code: error?.extensions.code,
          message:
            error?.extensions?.exception?.response?.message || error?.extensions?.response?.message || error?.message
        };
        console.log('GRAPHQL GLOBAL ERROR:', graphQLFormattedError);
        return graphQLFormattedError;
      }
    }),
    ComponentsModule,   // asosiy business logiclar va asosiy mantiqlar
    DatabaseModule      //MongoDB Databasaga ulanish
  ],
  controllers: [AppController],
  providers: [AppService, AppResolver],
})
export class AppModule { }
