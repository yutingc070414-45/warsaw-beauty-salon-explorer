package com.yuting.salon_explorer

import com.opencsv.CSVReader
import com.yuting.salon_explorer.model.Salon
import com.yuting.salon_explorer.repository.SalonRepository
import org.springframework.boot.CommandLineRunner
import org.springframework.stereotype.Component
import java.io.InputStreamReader

@Component
class CsvImportRunner(
    private val salonRepository: SalonRepository
) : CommandLineRunner {

    override fun run(vararg args: String) {

        if (salonRepository.count() > 0) {
            return
        }

        val inputStream = javaClass.classLoader.getResourceAsStream("salons.csv")
            ?: throw RuntimeException("salons.csv not found")

        val reader = CSVReader(InputStreamReader(inputStream))

        val rows = reader.readAll()

        rows.drop(1).forEach { row ->

            val salon = Salon(
                
                name = row[1],
                address = row[2],
                district = row[3],
                phone = row[4],
                website = row[5],
                services = row[6],
                priceRange = row[7],
                rating = row[8].toDoubleOrNull() ?: 0.0,
                reviewCount = row[9].toIntOrNull() ?: 0,
                imageUrl = row[10]
            )

            salonRepository.save(salon)
        }

        println("Imported ${rows.size - 1} salons")
    }
}