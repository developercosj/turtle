package goods.shop.demo.dto

import jakarta.validation.constraints.NotBlank

data class ProductRequest(
    @field:NotBlank val name: String = "",
    val description: String = "",
    val estimatedPrice: Int = 0,
    val imageUrl: String = "",
    val emoji: String = "📦",
    @field:NotBlank val category: String = "",
    val tags: List<String> = emptyList()
)

data class ProductResponse(
    val id: Long,
    val name: String,
    val description: String,
    val estimatedPrice: Int,
    val imageUrl: String,
    val emoji: String,
    val category: String,
    val tags: List<String>,
    val likeCount: Long,
    val likedByMe: Boolean,
    val createdAt: String,
    val updatedAt: String
)

data class ProductPageResponse(
    val content: List<ProductResponse>,
    val totalElements: Long,
    val totalPages: Int,
    val currentPage: Int,
    val size: Int
)
