import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PokemonModule } from './pokemon/pokemon.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',   // tu usuario de postgres
      password: 'jaslois99', // tu contraseña
      database: 'pokedex',
      autoLoadEntities: true,
      synchronize: true, // ⚠️ solo en desarrollo
    }),
    PokemonModule,
  ],
})
export class AppModule {}
