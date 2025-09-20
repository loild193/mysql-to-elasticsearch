import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { OptionValueEntity } from 'src/entity'
import { Repository } from 'typeorm'

@Injectable()
export class OptionValueRepository extends Repository<OptionValueEntity> {
    constructor(
        @InjectRepository(OptionValueEntity)
        private readonly repository: Repository<OptionValueEntity>,
    ) {
        super(repository.target, repository.manager, repository.queryRunner)
    }
}
