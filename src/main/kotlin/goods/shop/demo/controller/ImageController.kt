package goods.shop.demo.controller

import goods.shop.demo.service.ImageService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.web.multipart.MultipartFile

@RestController
@RequestMapping("/api/images")
class ImageController(private val imageService: ImageService) {

    @PostMapping("/upload")
    fun uploadImage(@RequestParam("file") file: MultipartFile): ResponseEntity<Map<String, String>> {
        val url = imageService.uploadImage(file)
        return ResponseEntity.ok(mapOf("url" to url))
    }
}
