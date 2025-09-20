import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { OptionEntity } from './option.entity'
import { ProductVariantEntity } from './productVariant.entity'

@Entity('option_values')
export class OptionValueEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', nullable: false })
    value: string

    @Column({ name: 'option_id', type: 'integer', nullable: false })
    optionId: number

    @Column({ name: 'synonym', type: 'json', nullable: true })
    synonym: number

    @ManyToOne(() => OptionEntity, (option) => option.optionValues)
    @JoinColumn({ name: 'option_id', referencedColumnName: 'id' }) // column name, entity field name
    option: OptionEntity

    // @OneToMany(
    //     () => ProductVariantOptionValueEntity,
    //     (productVariantOptionValue) => productVariantOptionValue.optionValue,
    // )
    // @JoinColumn({ name: 'id', referencedColumnName: 'option_value_id' }) // column name, entity field name
    // productVariantOptionValues: ProductVariantOptionValueEntity[]

    @ManyToMany(() => ProductVariantEntity, (productVariant) => productVariant.optionValues)
    productVariants: ProductVariantEntity[]
}
