import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    JoinTable,
    ManyToMany,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm'
import { OptionValueEntity } from './optionValue.entity'
import { ProductEntity } from './product.entity'

@Entity('product_variants')
export class ProductVariantEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', nullable: false, unique: true })
    sku: string

    @Column({ type: 'decimal', precision: 12, scale: 2, nullable: false })
    price: number

    @Column({ name: 'stock_quantity', type: 'integer', nullable: false, default: 0 })
    stockQuantity: number

    // @Column({ type: 'varchar', nullable: false })
    // productId: string

    @ManyToOne(() => ProductEntity, (product) => product.variants)
    @JoinColumn({ name: 'product_id', referencedColumnName: 'id' }) // column name, entity field name
    product: ProductEntity

    // @OneToMany(
    //     () => ProductVariantOptionValueEntity,
    //     (productVariantOptionValue) => productVariantOptionValue.productVariant,
    // )
    // @JoinColumn({ name: 'id', referencedColumnName: 'product_variant_id' }) // column name, entity field name
    // productVariantOptionValues: ProductVariantOptionValueEntity[]

    @ManyToMany(() => OptionValueEntity, (optionValue) => optionValue.productVariants)
    @JoinTable()
    optionValues: OptionValueEntity[]

    @CreateDateColumn({
        name: 'created_at',
        type: 'timestamp',
    })
    createdAt: Date

    @UpdateDateColumn({
        name: 'updated_at',
        type: 'timestamp',
    })
    updatedAt: Date
}
