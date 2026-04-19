package goods.shop.demo.service

import goods.shop.demo.dto.CommentRequest
import goods.shop.demo.dto.CommentResponse
import goods.shop.demo.entity.Comment
import goods.shop.demo.repository.CommentRepository
import goods.shop.demo.repository.ProductRepository
import goods.shop.demo.repository.UserRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.format.DateTimeFormatter

@Service
class CommentService(
    private val commentRepository: CommentRepository,
    private val productRepository: ProductRepository,
    private val userRepository: UserRepository
) {
    private val formatter = DateTimeFormatter.ISO_LOCAL_DATE_TIME

    @Transactional(readOnly = true)
    fun getComments(productId: Long, currentUserEmail: String?): List<CommentResponse> {
        val product = productRepository.findById(productId)
            .orElseThrow { NoSuchElementException("상품을 찾을 수 없습니다.") }
        val comments = commentRepository.findByProductAndParentIsNull(product)
        return comments.map { it.toResponse(currentUserEmail) }
    }

    @Transactional
    fun addComment(productId: Long, request: CommentRequest, userEmail: String): CommentResponse {
        if (request.content.isBlank()) throw IllegalArgumentException("내용을 입력해주세요.")
        val product = productRepository.findById(productId)
            .orElseThrow { NoSuchElementException("상품을 찾을 수 없습니다.") }
        val user = userRepository.findByEmail(userEmail)
            .orElseThrow { IllegalArgumentException("사용자를 찾을 수 없습니다.") }
        val parent = request.parentId?.let {
            commentRepository.findById(it)
                .orElseThrow { NoSuchElementException("부모 댓글을 찾을 수 없습니다.") }
        }
        val comment = commentRepository.save(
            Comment(product = product, user = user, content = request.content, parent = parent)
        )
        return comment.toResponse(userEmail)
    }

    @Transactional
    fun deleteComment(commentId: Long, userEmail: String) {
        val comment = commentRepository.findById(commentId)
            .orElseThrow { NoSuchElementException("댓글을 찾을 수 없습니다.") }
        if (comment.user.email != userEmail) throw IllegalArgumentException("삭제 권한이 없습니다.")
        commentRepository.delete(comment)
    }

    @Transactional(readOnly = true)
    fun getMyComments(userEmail: String): List<CommentResponse> {
        val user = userRepository.findByEmail(userEmail)
            .orElseThrow { IllegalArgumentException("사용자를 찾을 수 없습니다.") }
        return commentRepository.findByUser(user).map { it.toResponse(userEmail) }
    }

    private fun Comment.toResponse(currentUserEmail: String?): CommentResponse = CommentResponse(
        id = id,
        content = content,
        authorName = user.name,
        authorNickname = user.nickname,
        authorDepartment = user.department,
        authorProfileImage = user.profileImage,
        replies = replies.map { it.toResponse(currentUserEmail) },
        createdAt = createdAt.format(formatter),
        updatedAt = updatedAt.format(formatter),
        isOwner = user.email == currentUserEmail
    )
}
