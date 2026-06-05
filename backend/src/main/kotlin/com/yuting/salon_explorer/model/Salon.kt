package com.yuting.salon_explorer.model

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.Table

@Entity
@Table(name = "salons")
data class Salon(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    val name: String = "",

    val address: String = "",

    val district: String = "",

    val phone: String = "",

    val website: String = "",

    val services: String = "",

    @Column(name = "price_range")
    val priceRange: String = "",

    val rating: Double = 0.0,

    @Column(name = "review_count")
    val reviewCount: Int = 0,

    @Column(name = "image_url")
    val imageUrl: String = ""
)