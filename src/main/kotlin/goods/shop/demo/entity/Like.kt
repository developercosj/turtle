package goods.shop.demo.entity

import jakarta.persistence.*
import java.time.LocalDateTime

@Entity
@Table(name = "likes", uniqueConstraints = [UniqueConstraint(columnNames = ["user_id", "product_id"])])
data class Like(
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    val user: User = User(),

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    val product: Product = Product(),

    val createdAt: LocalDateTime = LocalDateTime.now()
)
