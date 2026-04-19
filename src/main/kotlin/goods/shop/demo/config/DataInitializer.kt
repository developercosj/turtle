package goods.shop.demo.config

import goods.shop.demo.entity.*
import goods.shop.demo.repository.*
import org.springframework.boot.ApplicationArguments
import org.springframework.boot.ApplicationRunner
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Component
import org.springframework.transaction.annotation.Transactional

@Component
class DataInitializer(
    private val userRepository: UserRepository,
    private val productRepository: ProductRepository,
    private val tagRepository: TagRepository,
    private val passwordEncoder: PasswordEncoder
) : ApplicationRunner {

    @Transactional
    override fun run(args: ApplicationArguments) {
        if (userRepository.existsByEmail("admin@company.com")) {
            // Admin already exists — ensure role is ADMIN
            val admin = userRepository.findByEmail("admin@company.com").get()
            if (admin.role != UserRole.ADMIN) {
                userRepository.save(admin.copy(role = UserRole.ADMIN))
            }
        } else {
            userRepository.save(
                User(
                    email = "admin@company.com",
                    password = passwordEncoder.encode("admin123!") ?: "",
                    name = "관리자",
                    department = "개발팀",
                    gender = "남성",
                    age = 30,
                    position = "팀장",
                    nickname = "어드민",
                    emailVerified = true,
                    role = UserRole.ADMIN
                )
            )
        }

        if (productRepository.count() == 0L) {
            val sampleProducts = listOf(
                Triple("웰컴키트 텀블러", "회사 로고가 새겨진 스테인리스 텀블러. 보온/보냉 기능 탑재.", listOf("실용적인", "트렌디한")),
                Triple("무선 이어폰", "노이즈캔슬링 기능이 있는 고음질 무선 이어폰. 업무 집중도 향상.", listOf("실용적인", "프리미엄")),
                Triple("스마트 노트북 파우치", "15인치 노트북 수납 가능한 세련된 파우치. USB 포트 내장.", listOf("실용적인")),
                Triple("캐릭터 볼펜 세트", "귀여운 캐릭터 디자인의 고급 볼펜 10개입 세트.", listOf("귀여운", "실용적인")),
                Triple("아로마 디퓨저", "사무실 분위기를 바꾸는 소형 USB 아로마 디퓨저.", listOf("힐링", "트렌디한")),
                Triple("접이식 키보드", "블루투스 연결 가능한 휴대용 접이식 키보드. 출장에 최적.", listOf("실용적인", "혁신적인")),
                Triple("오피스 쿠션", "허리 통증 예방을 위한 인체공학적 의자 쿠션.", listOf("실용적인", "편안한")),
                Triple("스탠딩 데스크 매트", "장시간 서서 일할 때 피로도를 줄여주는 피로방지 매트.", listOf("실용적인", "건강한")),
            )

            val categories = listOf("생활용품", "전자기기", "문구/오피스", "문구/오피스", "생활용품", "전자기기", "생활용품", "생활용품")
            val prices = listOf(25000, 89000, 45000, 8900, 32000, 65000, 28000, 55000)
            val emojis = listOf("☕", "🎧", "💼", "✒️", "🌿", "⌨️", "🪑", "🟩")

            sampleProducts.forEachIndexed { i, (name, desc, tags) ->
                val product = productRepository.save(
                    Product(
                        name = name,
                        description = desc,
                        estimatedPrice = prices[i],
                        emoji = emojis[i],
                        category = categories[i]
                    )
                )
                tags.forEach { tag -> tagRepository.save(Tag(product = product, name = tag)) }
            }
        }
    }
}
