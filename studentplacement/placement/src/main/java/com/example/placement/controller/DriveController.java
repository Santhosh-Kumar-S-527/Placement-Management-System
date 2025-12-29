package com.example.placement.controller;

import com.example.placement.model.Drive;
import com.example.placement.repository.CompanyRepository;
import com.example.placement.repository.DriveRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/drives")
@CrossOrigin(origins = "*")
public class DriveController {

    private final DriveRepository driveRepository;
    private final CompanyRepository companyRepository;

    public DriveController(DriveRepository driveRepository, CompanyRepository companyRepository) {
        this.driveRepository = driveRepository;
        this.companyRepository = companyRepository;
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Drive drive) {
        if (drive.getCompany() == null || drive.getCompany().getId() == null) {
            return ResponseEntity.badRequest().body("Company ID is required");
        }

        var company = companyRepository.findById(drive.getCompany().getId());
        if (company.isEmpty()) {
            return ResponseEntity.badRequest().body("Company not found");
        }

        drive.setCompany(company.get());
        return ResponseEntity.ok(driveRepository.save(drive));
    }

    @GetMapping
    public List<Drive> getAll() {
        return driveRepository.findAll();
    }
}
