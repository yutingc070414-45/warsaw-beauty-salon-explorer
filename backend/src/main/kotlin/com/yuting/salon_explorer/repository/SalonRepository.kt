package com.yuting.salon_explorer.repository

import com.yuting.salon_explorer.model.Salon
import org.springframework.data.jpa.repository.JpaRepository

interface SalonRepository : JpaRepository<Salon, Long>