package goods.shop.demo.service

import goods.shop.demo.entity.Like
import goods.shop.demo.repository.LikeRepository
import goods.shop.demo.repository.ProductRepository
import goods.shop.demo.repository.UserRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class LikeService(
    private val likeRepository: LikeRepository,
    private val productRepository: ProductRepository,
    private val userRepository: UserRepository
) {

    @Transactional
    fun toggleLike(productId: Long, userEmail: String): Map<String, Any> {
        val user = userRepository.findByEmail(userEmail)
            .orElseThrow { IllegalArgumentException("사용자를 찾을 수 없습니다.") }
        val product = productRepository.findById(productId)
            .orElseThrow { NoSuchElementException("상품을 찾을 수 없습니다.") }

        val existing = likeRepository.findByUserAndProduct(user, product)
        val liked: Boolean
        if (existing.isPresent) {
            likeRepository.delete(existing.get())
            liked = false
        } else {
            likeRepository.save(Like(user = user, product = product))
            liked = true
        }
        val count = likeRepository.countByProduct(product)
        return mapOf("liked" to liked, "likeCount" to count)
    }

    @Transactional(readOnly = true)
    fun getLikeStatus(productId: Long, userEmail: String): Map<String, Any> {
        val user = userRepository.findByEmail(userEmail)
            .orElseThrow { IllegalArgumentException("사용자를 찾을 수 없습니다.") }
        val product = productRepository.findById(productId)
            .orElseThrow { NoSuchElementException("상품을 찾을 수 없습니다.") }
        val liked = likeRepository.existsByUserAndProduct(user, product)
        val count = likeRepository.countByProduct(product)
        return mapOf("liked" to liked, "likeCount" to count)
    }
}
