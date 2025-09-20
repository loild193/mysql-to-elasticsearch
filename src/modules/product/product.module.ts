import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ProductEntity } from 'src/entity'
import { SharedModule } from '../common/shared.module'
import { ProductController } from './product.controller'
import { ProductService } from './product.service'

@Module({
    imports: [TypeOrmModule.forFeature([ProductEntity]), SharedModule],
    controllers: [ProductController],
    providers: [ProductService],
})
export class ProductModule {}
