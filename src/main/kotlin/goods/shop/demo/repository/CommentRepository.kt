package goods.shop.demo.repository

import goods.shop.demo.entity.Comment
import goods.shop.demo.entity.Product
import goods.shop.demo.entity.User
import org.springframework.data.jpa.repository.JpaRepository

interface CommentRepository : JpaRepository<Comment, Long> {
    fun findByProductAndParentIsNull(product: Product): List<Comment>
    fun findByUser(user: User): List<Comment>
}
