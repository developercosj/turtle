package goods.shop.demo.controller

import goods.shop.demo.dto.AuthResponse
import goods.shop.demo.dto.LoginRequest
import goods.shop.demo.dto.SignupRequest
import goods.shop.demo.dto.UserDto
import goods.shop.demo.service.AuthService
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/auth")
class AuthController(private val authService: AuthService) {

    @PostMapping("/signup")
    fun signup(@Valid @RequestBody request: SignupRequest): ResponseEntity<AuthResponse> =
        ResponseEntity.ok(authService.signup(request))

    @PostMapping("/login")
    fun login(@Valid @RequestBody request: LoginRequest): ResponseEntity<AuthResponse> =
        ResponseEntity.ok(authService.login(request))

    @GetMapping("/me")
    fun me(@AuthenticationPrincipal userDetails: UserDetails): ResponseEntity<UserDto> =
        ResponseEntity.ok(authService.getCurrentUser(userDetails.username))
}
