package goods.shop.demo.repository

import goods.shop.demo.entity.Like
import goods.shop.demo.entity.Product
import goods.shop.demo.entity.User
import org.springframework.data.jpa.repository.JpaRepository
import java.util.Optional

interface LikeRepository : JpaRepository<Like, Long> {
    fun findByUserAndProduct(user: User, product: Product): Optional<Like>
    fun countByProduct(product: Product): Long
    fun existsByUserAndProduct(user: User, product: Product): Boolean
}
