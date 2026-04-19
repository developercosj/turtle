package goods.shop.demo.controller

import goods.shop.demo.service.LikeService
import org.springframework.http.ResponseEntity
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/products/{productId}/likes")
class LikeController(private val likeService: LikeService) {

    @PostMapping
    fun toggleLike(
        @PathVariable productId: Long,
        @AuthenticationPrincipal userDetails: UserDetails
    ): ResponseEntity<Map<String, Any>> =
        ResponseEntity.ok(likeService.toggleLike(productId, userDetails.username))

    @GetMapping
    fun getLikeStatus(
        @PathVariable productId: Long,
        @AuthenticationPrincipal userDetails: UserDetails
    ): ResponseEntity<Map<String, Any>> =
        ResponseEntity.ok(likeService.getLikeStatus(productId, userDetails.username))
}
