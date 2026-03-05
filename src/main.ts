import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";


async function bootstrap() {
   const app = await NestFactory.create(AppModule);

   await app.listen(3000);
}

bootstrap();

//run this  and call localhost:3000
// npx ts-node-dev src/main.ts 