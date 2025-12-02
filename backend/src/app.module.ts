import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';

@Module({
  imports: [AuthModule, ConfigModule.forRoot(), // Carga el archivo .env
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('DATABASE_URL'), // Usa ConfigService para obtener el valor
      }),
      inject: [ConfigService],
    }), UsersModule,],
  controllers: [],
  providers: [
    
    {
      provide: 'APP_GUARD',    // 👈 4. Registra el Guard globalmente
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
