import { Injectable, Logger } from '@nestjs/common'
import { OptionEntity, OptionValueEntity, ProductEntity, ProductVariantEntity } from 'src/entity'
import { OptionRepository } from 'src/repository/option.repository'
import { OptionValueRepository } from 'src/repository/optionValue.repository'
import { ProductRepository } from 'src/repository/product.repository'
import { ProductVariantRepository } from 'src/repository/productVariant.repository'
import { DataSource } from 'typeorm'
import { CreateProductDto } from './dto/createProduct.dto'

@Injectable()
export class ProductService {
    private readonly logger = new Logger(ProductService.name)

    constructor(
        private readonly dataSource: DataSource,
        private readonly productRepository: ProductRepository,
        private readonly productVariantRepository: ProductVariantRepository,
        private readonly optionRepository: OptionRepository,
        private readonly optionValueRepository: OptionValueRepository,
    ) {}

    async createProduct(dto: CreateProductDto) {
        const queryRunner = this.dataSource.createQueryRunner()
        await queryRunner.connect()
        await queryRunner.startTransaction()

        // Sử dụng transaction để đảm bảo tất cả các thao tác đều thành công hoặc thất bại cùng nhau
        // 1. Tạo SPU (Sản phẩm chính)
        try {
            const product = await queryRunner.manager.save(ProductEntity, {
                name: dto.name,
                // Tạo slug duy nhất để tránh trùng lặp
                slug: dto.name.toLowerCase().replace(/\s+/g, '-') + `-${Date.now()}`,
                description: dto.description,
            })

            // 2. Lặp qua từng biến thể (SKU) được gửi lên
            for (const variantDto of dto.variants) {
                // 3. Với mỗi option của SKU (ví dụ: Color: Blue), tìm hoặc tạo (upsert)
                for (const optionDto of variantDto.options) {
                    // Tìm hoặc tạo `Option` (e.g., "Color", "Size")
                    const optionEntity = new OptionEntity()
                    optionEntity.name = optionDto.optionName

                    let option = await queryRunner.manager.findOne(OptionEntity, {
                        where: { name: optionDto.optionName },
                    })

                    option ??= await queryRunner.manager.save(OptionEntity, optionEntity)

                    // Tìm hoặc tạo `OptionValue` (e.g., "Blue", "M")
                    const optionValueEntity = new OptionValueEntity()
                    // FIXME: invalid optionId
                    optionValueEntity.option = option
                    optionValueEntity.value = optionDto.optionValue

                    await queryRunner.manager.upsert(OptionValueEntity, optionValueEntity, {
                        conflictPaths: ['optionId', 'value'],
                    })
                }

                // 4. Tạo SKU và liên kết với các option đã xử lý ở trên thông qua bảng join
                const productVariantEntity = new ProductVariantEntity()
                productVariantEntity.product = product
                productVariantEntity.sku = variantDto.sku
                productVariantEntity.price = variantDto.price
                productVariantEntity.stockQuantity = variantDto.stockQuantity

                await queryRunner.manager.save(ProductVariantEntity, productVariantEntity)
            }

            // 5. Sau khi transaction thành công, gọi hàm đồng bộ (fire-and-forget)
            // this.syncService.syncProductToEs(newProduct.id);
            // this.syncService.syncSpu(product.id)
            // this.logger.log(`Sync job for product ${product.id} has been dispatched.`)

            await queryRunner.commitTransaction()

            return { message: 'Product created successfully. Sync in progress...', productId: product.id }
        } catch (error) {
            await queryRunner.rollbackTransaction()
            this.logger.error(`Failed to create product: ${error.message}`)
            throw error
        } finally {
            await queryRunner.release()
        }
    }
}
