package com.example.placement.controller;

import com.example.placement.model.Application;
import com.example.placement.repository.ApplicationRepository;
import org.springframework.http.ResponseEntity; // <-- Import this
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map; // <-- Import this

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {
    private final ApplicationRepository repo;

    public ApplicationController(ApplicationRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Application> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Application create(@RequestBody Application app) {
        return repo.save(app);
    }

    // --- ADD THIS NEW METHOD ---

    /**
     * Updates the status of an application.
     * Expects a JSON body like: { "status": "Accepted" }
     */
    @PatchMapping("/{id}")
    public ResponseEntity<?> updateApplicationStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        
        String newStatus = body.get("status");
        if (newStatus == null || newStatus.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Status is required.");
        }

        // Find the existing application
        return repo.findById(id)
            .map(application -> {
                // Update its status
                application.setStatus(newStatus);
                // Save and return the updated application
                return ResponseEntity.ok(repo.save(application));
            })
            // If not found, return 404
            .orElse(ResponseEntity.notFound().build());
    }
}