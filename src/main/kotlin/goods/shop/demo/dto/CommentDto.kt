package goods.shop.demo.dto

import jakarta.validation.constraints.NotBlank

data class CommentRequest(
    @field:NotBlank val content: String = "",
    val parentId: Long? = null
)

data class CommentResponse(
    val id: Long,
    val content: String,
    val authorName: String,
    val authorNickname: String,
    val authorDepartment: String,
    val authorProfileImage: String,
    val replies: List<CommentResponse>,
    val createdAt: String,
    val updatedAt: String,
    val isOwner: Boolean
)
