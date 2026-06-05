package com.yuting.salon_explorer.controller

import com.yuting.salon_explorer.model.Salon
import com.yuting.salon_explorer.repository.SalonRepository
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.server.ResponseStatusException
import org.springframework.http.HttpStatus

import org.springframework.web.bind.annotation.PutMapping
import org.springframework.web.bind.annotation.RequestBody

import org.springframework.web.bind.annotation.CrossOrigin

@CrossOrigin(origins = ["http://localhost:3000"])
@RestController
@RequestMapping("/salons")
class SalonController(
    private val salonRepository: SalonRepository
) {

    @GetMapping
    fun getAllSalons(): List<Salon> {
        return salonRepository.findAll()
    }

    @GetMapping("/{id}")
    fun getSalonById(@PathVariable id: Long): Salon {
        return salonRepository.findById(id)
            .orElseThrow {
                ResponseStatusException(HttpStatus.NOT_FOUND, "Salon not found")
            }
    }

@PutMapping("/{id}")
fun updateSalon(
    @PathVariable id: Long,
    @RequestBody updatedSalon: Salon
): Salon {

    val existingSalon = salonRepository.findById(id)
        .orElseThrow {
            ResponseStatusException(HttpStatus.NOT_FOUND, "Salon not found")
        }

    val salonToSave = existingSalon.copy(
        name = updatedSalon.name,
        address = updatedSalon.address,
        district = updatedSalon.district,
        phone = updatedSalon.phone,
        website = updatedSalon.website,
        services = updatedSalon.services,
        priceRange = updatedSalon.priceRange,
        rating = updatedSalon.rating,
        reviewCount = updatedSalon.reviewCount,
        imageUrl = updatedSalon.imageUrl
    )

    return salonRepository.save(salonToSave)
}

}