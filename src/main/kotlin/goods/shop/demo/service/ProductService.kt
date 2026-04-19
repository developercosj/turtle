package goods.shop.demo.service

import goods.shop.demo.dto.ProductPageResponse
import goods.shop.demo.dto.ProductRequest
import goods.shop.demo.dto.ProductResponse
import goods.shop.demo.entity.Product
import goods.shop.demo.entity.Tag
import goods.shop.demo.repository.LikeRepository
import goods.shop.demo.repository.ProductRepository
import goods.shop.demo.repository.TagRepository
import goods.shop.demo.repository.UserRepository
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Sort
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

@Service
class ProductService(
    private val productRepository: ProductRepository,
    private val tagRepository: TagRepository,
    private val likeRepository: LikeRepository,
    private val userRepository: UserRepository
) {
    private val formatter = DateTimeFormatter.ISO_LOCAL_DATE_TIME

    @Transactional(readOnly = true)
    fun getProducts(
        category: String?,
        keyword: String?,
        sort: String,
        page: Int,
        size: Int,
        currentUserEmail: String?
    ): ProductPageResponse {
        val pageable = when (sort) {
            "popular" -> PageRequest.of(page, size)
            else -> PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"))
        }

        val productPage = when {
            !keyword.isNullOrBlank() && !category.isNullOrBlank() ->
                productRepository.searchByCategoryAndKeyword(category, keyword, pageable)
            !keyword.isNullOrBlank() ->
                productRepository.searchByKeyword(keyword, pageable)
            !category.isNullOrBlank() && sort == "popular" ->
                productRepository.findByCategoryOrderByLikesDesc(category, pageable)
            !category.isNullOrBlank() ->
                productRepository.findByCategory(category, pageable)
            sort == "popular" ->
                productRepository.findAllOrderByLikesDesc(pageable)
            else ->
                productRepository.findAll(pageable)
        }

        val currentUser = currentUserEmail?.let { userRepository.findByEmail(it).orElse(null) }
        val responses = productPage.content.map { it.toResponse(currentUser, likeRepository, tagRepository) }

        return ProductPageResponse(
            content = responses,
            totalElements = productPage.totalElements,
            totalPages = productPage.totalPages,
            currentPage = page,
            size = size
        )
    }

    @Transactional(readOnly = true)
    fun getProduct(id: Long, currentUserEmail: String?): ProductResponse {
        val product = productRepository.findById(id)
            .orElseThrow { NoSuchElementException("상품을 찾을 수 없습니다.") }
        val currentUser = currentUserEmail?.let { userRepository.findByEmail(it).orElse(null) }
        return product.toResponse(currentUser, likeRepository, tagRepository)
    }

    @Transactional
    fun createProduct(request: ProductRequest): ProductResponse {
        val product = productRepository.save(
            Product(
                name = request.name,
                description = request.description,
                estimatedPrice = request.estimatedPrice,
                imageUrl = request.imageUrl,
                emoji = request.emoji.ifBlank { "📦" },
                category = request.category
            )
        )
        request.tags.forEach { tagName ->
            tagRepository.save(Tag(product = product, name = tagName))
        }
        return product.toResponse(null, likeRepository, tagRepository)
    }

    @Transactional
    fun updateProduct(id: Long, request: ProductRequest): ProductResponse {
        val product = productRepository.findById(id)
            .orElseThrow { NoSuchElementException("상품을 찾을 수 없습니다.") }
        product.name = request.name
        product.description = request.description
        product.estimatedPrice = request.estimatedPrice
        product.imageUrl = request.imageUrl
        product.emoji = request.emoji.ifBlank { "📦" }
        product.category = request.category
        product.updatedAt = LocalDateTime.now()
        tagRepository.deleteByProduct(product)
        request.tags.forEach { tagName ->
            tagRepository.save(Tag(product = product, name = tagName))
        }
        return productRepository.save(product).toResponse(null, likeRepository, tagRepository)
    }

    @Transactional
    fun deleteProduct(id: Long) {
        val product = productRepository.findById(id)
            .orElseThrow { NoSuchElementException("상품을 찾을 수 없습니다.") }
        productRepository.delete(product)
    }

    @Transactional(readOnly = true)
    fun getRankings(limit: Int, currentUserEmail: String?): List<ProductResponse> {
        val pageable = PageRequest.of(0, limit)
        val products = productRepository.findTopByLikes(pageable)
        val currentUser = currentUserEmail?.let { userRepository.findByEmail(it).orElse(null) }
        return products.map { it.toResponse(currentUser, likeRepository, tagRepository) }
    }

    private fun Product.toResponse(
        currentUser: goods.shop.demo.entity.User?,
        likeRepository: LikeRepository,
        tagRepository: TagRepository
    ): ProductResponse {
        val tags = tagRepository.findByProduct(this).map { it.name }
        val likeCount = likeRepository.countByProduct(this)
        val likedByMe = currentUser?.let { likeRepository.existsByUserAndProduct(it, this) } ?: false
        return ProductResponse(
            id = id,
            name = name,
            description = description,
            estimatedPrice = estimatedPrice,
            imageUrl = imageUrl,
            emoji = emoji,
            category = category,
            tags = tags,
            likeCount = likeCount,
            likedByMe = likedByMe,
            createdAt = createdAt.format(formatter),
            updatedAt = updatedAt.format(formatter)
        )
    }
}
