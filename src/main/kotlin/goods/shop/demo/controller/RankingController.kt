package goods.shop.demo.controller

import goods.shop.demo.dto.ProductResponse
import goods.shop.demo.service.ProductService
import org.springframework.http.ResponseEntity
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/rankings")
class RankingController(private val productService: ProductService) {

    @GetMapping
    fun getRankings(
        @RequestParam(defaultValue = "10") limit: Int,
        @AuthenticationPrincipal userDetails: UserDetails?
    ): ResponseEntity<List<ProductResponse>> =
        ResponseEntity.ok(productService.getRankings(limit, userDetails?.username))
}
