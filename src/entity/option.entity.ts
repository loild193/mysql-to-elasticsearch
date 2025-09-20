import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { OptionValueEntity } from './optionValue.entity'

@Entity('options')
export class OptionEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', nullable: false })
    name: string

    @OneToMany(() => OptionValueEntity, (optionValue) => optionValue.option)
    @JoinColumn({ name: 'id', referencedColumnName: 'option_id' }) // column name, entity field name
    optionValues: OptionValueEntity[]
}
