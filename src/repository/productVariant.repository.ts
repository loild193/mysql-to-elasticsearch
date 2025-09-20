import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { ProductVariantEntity } from 'src/entity'
import { Repository } from 'typeorm'

@Injectable()
export class ProductVariantRepository extends Repository<ProductVariantEntity> {
    constructor(
        @InjectRepository(ProductVariantEntity)
        private readonly repository: Repository<ProductVariantEntity>,
    ) {
        super(repository.target, repository.manager, repository.queryRunner)
    }
}
