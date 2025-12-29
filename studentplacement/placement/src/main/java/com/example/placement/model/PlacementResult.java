package com.example.placement.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "placement_results")
public class PlacementResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    private String role;
    private double packageOffered;
    private LocalDate dateOfJoining;

    public PlacementResult() {}

    public PlacementResult(User user, Company company, String role, double packageOffered, LocalDate dateOfJoining) {
        this.user = user;
        this.company = company;
        this.role = role;
        this.packageOffered = packageOffered;
        this.dateOfJoining = dateOfJoining;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Company getCompany() { return company; }
    public void setCompany(Company company) { this.company = company; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public double getPackageOffered() { return packageOffered; }
    public void setPackageOffered(double packageOffered) { this.packageOffered = packageOffered; }

    public LocalDate getDateOfJoining() { return dateOfJoining; }
    public void setDateOfJoining(LocalDate dateOfJoining) { this.dateOfJoining = dateOfJoining; }
}
