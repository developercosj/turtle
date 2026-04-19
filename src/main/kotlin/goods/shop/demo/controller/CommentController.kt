package goods.shop.demo.controller

import goods.shop.demo.dto.CommentRequest
import goods.shop.demo.dto.CommentResponse
import goods.shop.demo.service.CommentService
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/products/{productId}/comments")
class CommentController(private val commentService: CommentService) {

    @GetMapping
    fun getComments(
        @PathVariable productId: Long,
        @AuthenticationPrincipal userDetails: UserDetails?
    ): ResponseEntity<List<CommentResponse>> =
        ResponseEntity.ok(commentService.getComments(productId, userDetails?.username))

    @PostMapping
    fun addComment(
        @PathVariable productId: Long,
        @Valid @RequestBody request: CommentRequest,
        @AuthenticationPrincipal userDetails: UserDetails
    ): ResponseEntity<CommentResponse> =
        ResponseEntity.ok(commentService.addComment(productId, request, userDetails.username))

    @DeleteMapping("/{commentId}")
    fun deleteComment(
        @PathVariable productId: Long,
        @PathVariable commentId: Long,
        @AuthenticationPrincipal userDetails: UserDetails
    ): ResponseEntity<Void> {
        commentService.deleteComment(commentId, userDetails.username)
        return ResponseEntity.noContent().build()
    }
}

@RestController
@RequestMapping("/api/my/comments")
class MyCommentController(private val commentService: CommentService) {

    @GetMapping
    fun getMyComments(@AuthenticationPrincipal userDetails: UserDetails): ResponseEntity<List<CommentResponse>> =
        ResponseEntity.ok(commentService.getMyComments(userDetails.username))
}
