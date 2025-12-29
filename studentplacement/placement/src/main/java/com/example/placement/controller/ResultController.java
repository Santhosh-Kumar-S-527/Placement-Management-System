package com.example.placement.controller;

import com.example.placement.model.PlacementResult;
import com.example.placement.repository.CompanyRepository;
import com.example.placement.repository.PlacementResultRepository;
import com.example.placement.repository.UserRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "*")
public class ResultController {

    private final PlacementResultRepository resultRepository;
    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;

    public ResultController(PlacementResultRepository resultRepository, UserRepository userRepository, CompanyRepository companyRepository) {
        this.resultRepository = resultRepository;
        this.userRepository = userRepository;
        this.companyRepository = companyRepository;
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody PlacementResult result) {
        if (result.getUser() == null || result.getUser().getId() == null)
            return ResponseEntity.badRequest().body("User ID is required");

        if (result.getCompany() == null || result.getCompany().getId() == null)
            return ResponseEntity.badRequest().body("Company ID is required");

        var user = userRepository.findById(result.getUser().getId());
        var company = companyRepository.findById(result.getCompany().getId());
        if (user.isEmpty() || company.isEmpty())
            return ResponseEntity.badRequest().body("Invalid User or Company");

        result.setUser(user.get());
        result.setCompany(company.get());
        return ResponseEntity.ok(resultRepository.save(result));
    }

    @GetMapping
    public List<PlacementResult> getAll() {
        return resultRepository.findAll();
    }
}
