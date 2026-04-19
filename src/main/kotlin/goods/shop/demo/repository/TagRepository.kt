package goods.shop.demo.repository

import goods.shop.demo.entity.Product
import goods.shop.demo.entity.Tag
import org.springframework.data.jpa.repository.JpaRepository

interface TagRepository : JpaRepository<Tag, Long> {
    fun findByProduct(product: Product): List<Tag>
    fun deleteByProduct(product: Product)
}
