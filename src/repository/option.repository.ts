import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { OptionEntity } from 'src/entity'
import { Repository } from 'typeorm'

@Injectable()
export class OptionRepository extends Repository<OptionEntity> {
    constructor(
        @InjectRepository(OptionEntity)
        private readonly repository: Repository<OptionEntity>,
    ) {
        super(repository.target, repository.manager, repository.queryRunner)
    }
}
