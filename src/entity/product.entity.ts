import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm'
import { ProductVariantEntity } from './productVariant.entity'

@Entity('products')
export class ProductEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', nullable: false })
    name: string

    @Column({ type: 'varchar', nullable: false, unique: true })
    slug: string

    @Column({ type: 'text' })
    description: string

    @OneToMany(() => ProductVariantEntity, (productVariant) => productVariant.product)
    @JoinColumn({ name: 'id', referencedColumnName: 'product_id' }) // column name, entity field name
    variants: ProductVariantEntity[]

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
