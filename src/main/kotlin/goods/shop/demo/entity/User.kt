package goods.shop.demo.entity

import jakarta.persistence.*
import java.time.LocalDateTime

enum class UserRole { USER, ADMIN }

@Entity
@Table(name = "users")
data class User(
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    @Column(unique = true, nullable = false)
    val email: String = "",

    @Column(nullable = false)
    var password: String = "",

    @Column(nullable = false)
    val name: String = "",

    val department: String = "",
    val gender: String = "",
    val age: Int = 0,
    val position: String = "",

    @Column(unique = true, nullable = false)
    val nickname: String = "",

    var profileImage: String = "",

    var emailVerified: Boolean = false,

    @Enumerated(EnumType.STRING)
    val role: UserRole = UserRole.USER,

    val createdAt: LocalDateTime = LocalDateTime.now()
)
