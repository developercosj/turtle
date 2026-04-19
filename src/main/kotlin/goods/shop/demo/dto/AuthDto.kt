package goods.shop.demo.dto

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Min

data class SignupRequest(
    @field:Email val email: String = "",
    @field:NotBlank val password: String = "",
    @field:NotBlank val name: String = "",
    val department: String = "",
    val gender: String = "",
    val age: Int = 0,
    val position: String = "",
    @field:NotBlank val nickname: String = ""
)

data class LoginRequest(
    @field:Email val email: String = "",
    @field:NotBlank val password: String = ""
)

data class AuthResponse(
    val token: String,
    val user: UserDto
)

data class UserDto(
    val id: Long,
    val email: String,
    val name: String,
    val department: String,
    val gender: String,
    val age: Int,
    val position: String,
    val nickname: String,
    val profileImage: String,
    val role: String,
    val emailVerified: Boolean
)
