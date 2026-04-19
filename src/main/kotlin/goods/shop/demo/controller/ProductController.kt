package goods.shop.demo.controller

import goods.shop.demo.dto.ProductPageResponse
import goods.shop.demo.dto.ProductRequest
import goods.shop.demo.dto.ProductResponse
import goods.shop.demo.service.ProductService
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/products")
class ProductController(private val productService: ProductService) {

    @GetMapping
    fun getProducts(
        @RequestParam(required = false) category: String?,
        @RequestParam(required = false) keyword: String?,
        @RequestParam(defaultValue = "newest") sort: String,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
        @AuthenticationPrincipal userDetails: UserDetails?
    ): ResponseEntity<ProductPageResponse> =
        ResponseEntity.ok(productService.getProducts(category, keyword, sort, page, size, userDetails?.username))

    @GetMapping("/{id}")
    fun getProduct(
        @PathVariable id: Long,
        @AuthenticationPrincipal userDetails: UserDetails?
    ): ResponseEntity<ProductResponse> =
        ResponseEntity.ok(productService.getProduct(id, userDetails?.username))
}

@RestController
@RequestMapping("/api/admin/products")
class AdminProductController(private val productService: ProductService) {

    @PostMapping
    fun createProduct(@Valid @RequestBody request: ProductRequest): ResponseEntity<ProductResponse> =
        ResponseEntity.ok(productService.createProduct(request))

    @PutMapping("/{id}")
    fun updateProduct(
        @PathVariable id: Long,
        @Valid @RequestBody request: ProductRequest
    ): ResponseEntity<ProductResponse> =
        ResponseEntity.ok(productService.updateProduct(id, request))

    @DeleteMapping("/{id}")
    fun deleteProduct(@PathVariable id: Long): ResponseEntity<Void> {
        productService.deleteProduct(id)
        return ResponseEntity.noContent().build()
    }
}
