import { Body, Controller, Post } from '@nestjs/common'
import { CreateProductDto } from './dto/createProduct.dto'
import { ProductService } from './product.service'

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @Post()
    createProduct(@Body() createProductDto: CreateProductDto) {
        // Logic for creating a product
        return this.productService.createProduct(createProductDto)
    }
}
