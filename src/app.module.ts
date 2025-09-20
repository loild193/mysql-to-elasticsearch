import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { SharedModule } from './modules/common/shared.module'
import { ProductModule } from './modules/product/product.module'
import { SyncService } from './modules/sync/sync.service'

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        SharedModule,
        ProductModule,
    ],
    controllers: [AppController],
    providers: [AppService, SyncService],
})
export class AppModule {}
