package goods.shop.demo.service

import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.web.multipart.MultipartFile
import java.nio.file.Files
import java.nio.file.Paths
import java.util.UUID

@Service
class ImageService(
    @Value("\${upload.dir}") private val uploadDir: String
) {
    private val allowedTypes = setOf("image/jpeg", "image/png", "image/gif", "image/webp")
    private val maxSize = 10 * 1024 * 1024L // 10MB

    fun uploadImage(file: MultipartFile): String {
        if (file.contentType !in allowedTypes)
            throw IllegalArgumentException("지원하지 않는 파일 형식입니다. (JPEG, PNG, GIF, WebP 지원)")
        if (file.size > maxSize)
            throw IllegalArgumentException("파일 크기가 너무 큽니다. (최대 10MB)")

        val dir = Paths.get(uploadDir)
        if (!Files.exists(dir)) Files.createDirectories(dir)

        val ext = file.originalFilename?.substringAfterLast('.', "jpg") ?: "jpg"
        val filename = "${UUID.randomUUID()}.$ext"
        val target = dir.resolve(filename)
        file.transferTo(target.toFile())
        return "/uploads/$filename"
    }
}
