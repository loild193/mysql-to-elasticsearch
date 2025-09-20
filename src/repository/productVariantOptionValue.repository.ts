import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { ProductVariantOptionValueEntity } from 'src/entity'
import { Repository } from 'typeorm'

@Injectable()
export class ProductVariantOptionValueRepository extends Repository<ProductVariantOptionValueEntity> {
    constructor(
        @InjectRepository(ProductVariantOptionValueEntity)
        private readonly repository: Repository<ProductVariantOptionValueEntity>,
    ) {
        super(repository.target, repository.manager, repository.queryRunner)
    }
}
