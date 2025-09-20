import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { ProductEntity } from 'src/entity'
import { Repository } from 'typeorm'

@Injectable()
export class ProductRepository extends Repository<ProductEntity> {
    constructor(
        @InjectRepository(ProductEntity)
        private readonly repository: Repository<ProductEntity>,
    ) {
        super(repository.target, repository.manager, repository.queryRunner)
    }
}
