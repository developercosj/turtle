package goods.shop.demo.repository

import goods.shop.demo.entity.Product
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query

interface ProductRepository : JpaRepository<Product, Long> {
    fun findByCategory(category: String, pageable: Pageable): Page<Product>

    @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    fun searchByKeyword(keyword: String, pageable: Pageable): Page<Product>

    @Query("SELECT p FROM Product p WHERE (:category IS NULL OR p.category = :category) AND (LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    fun searchByCategoryAndKeyword(category: String?, keyword: String, pageable: Pageable): Page<Product>

    @Query("SELECT p FROM Product p ORDER BY SIZE(p.likes) DESC")
    fun findAllOrderByLikesDesc(pageable: Pageable): Page<Product>

    @Query("SELECT p FROM Product p WHERE p.category = :category ORDER BY SIZE(p.likes) DESC")
    fun findByCategoryOrderByLikesDesc(category: String, pageable: Pageable): Page<Product>

    @Query("SELECT p FROM Product p ORDER BY SIZE(p.likes) DESC")
    fun findTopByLikes(pageable: Pageable): List<Product>
}
