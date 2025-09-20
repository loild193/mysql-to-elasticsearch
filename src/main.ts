import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)
    await app.startAllMicroservices()
    await app.listen(process.env.SERVICE_PORT ?? 8001)
}

void bootstrap()
