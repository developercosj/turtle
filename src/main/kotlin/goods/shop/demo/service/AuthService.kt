package goods.shop.demo.service

import goods.shop.demo.dto.AuthResponse
import goods.shop.demo.dto.LoginRequest
import goods.shop.demo.dto.SignupRequest
import goods.shop.demo.dto.UserDto
import goods.shop.demo.entity.User
import goods.shop.demo.repository.UserRepository
import goods.shop.demo.security.JwtTokenProvider
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class AuthService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtTokenProvider: JwtTokenProvider
) {

    @Transactional
    fun signup(request: SignupRequest): AuthResponse {
        if (userRepository.existsByEmail(request.email))
            throw IllegalArgumentException("이미 사용 중인 이메일입니다.")
        if (userRepository.existsByNickname(request.nickname))
            throw IllegalArgumentException("이미 사용 중인 닉네임입니다.")

        val user = User(
            email = request.email,
            password = passwordEncoder.encode(request.password) ?: "",
            name = request.name,
            department = request.department,
            gender = request.gender,
            age = request.age,
            position = request.position,
            nickname = request.nickname,
            profileImage = "",
            emailVerified = true // 데모: 자동 인증
        )
        val saved = userRepository.save(user)
        val token = jwtTokenProvider.generateToken(saved.email)
        return AuthResponse(token, saved.toDto())
    }

    fun login(request: LoginRequest): AuthResponse {
        val user = userRepository.findByEmail(request.email)
            .orElseThrow { IllegalArgumentException("이메일 또는 비밀번호가 올바르지 않습니다.") }
        if (!passwordEncoder.matches(request.password, user.password))
            throw IllegalArgumentException("이메일 또는 비밀번호가 올바르지 않습니다.")
        if (!user.emailVerified)
            throw IllegalArgumentException("이메일 인증이 필요합니다.")
        val token = jwtTokenProvider.generateToken(user.email)
        return AuthResponse(token, user.toDto())
    }

    fun getCurrentUser(email: String): UserDto {
        val user = userRepository.findByEmail(email)
            .orElseThrow { IllegalArgumentException("사용자를 찾을 수 없습니다.") }
        return user.toDto()
    }

    private fun User.toDto() = UserDto(
        id = id,
        email = email,
        name = name,
        department = department,
        gender = gender,
        age = age,
        position = position,
        nickname = nickname,
        profileImage = profileImage,
        role = role.name,
        emailVerified = emailVerified
    )
}
