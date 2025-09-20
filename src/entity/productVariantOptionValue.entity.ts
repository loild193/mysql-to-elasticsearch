import { Entity, PrimaryColumn } from 'typeorm'

@Entity('product_variant_option_values')
export class ProductVariantOptionValueEntity {
    @PrimaryColumn({ name: 'product_variant_id', type: 'int' })
    productVariantId: number

    @PrimaryColumn({ name: 'option_value_id', type: 'int' })
    optionValueId: number

    // @ManyToOne(() => ProductVariantEntity, (productVariant) => productVariant.productVariantOptionValues)
    // @JoinColumn({ name: 'product_variant_id', referencedColumnName: 'id' }) // column name, entity field name
    // productVariant: ProductVariantEntity

    // @ManyToOne(() => OptionValueEntity, (optionValue) => optionValue.productVariantOptionValues)
    // @JoinColumn({ name: 'option_value_id', referencedColumnName: 'id' }) // column name, entity field name
    // optionValue: OptionValueEntity
}
