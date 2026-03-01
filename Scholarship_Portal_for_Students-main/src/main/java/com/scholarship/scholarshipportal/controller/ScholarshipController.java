package com.scholarship.scholarshipportal.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.scholarship.scholarshipportal.dto.ApiResponse;
import com.scholarship.scholarshipportal.dto.ScholarshipDTO;
import com.scholarship.scholarshipportal.entity.Scholarship;
import com.scholarship.scholarshipportal.service.ScholarshipService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/scholarships")
public class ScholarshipController {

    private final ScholarshipService scholarshipService;

    public ScholarshipController(ScholarshipService scholarshipService) {
        this.scholarshipService = scholarshipService;
    }

    // ADMIN: Create scholarship
    @PostMapping
    public ResponseEntity<ApiResponse<ScholarshipDTO>> createScholarship(
            @Valid @RequestBody ScholarshipDTO scholarshipDTO, Authentication auth) {
        return ResponseEntity.ok(ApiResponse.success("Scholarship created successfully",
                scholarshipService.createScholarship(scholarshipDTO, auth.getName())));
    }

    // ADMIN: Delete scholarship
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteScholarship(@PathVariable Long id) {
        scholarshipService.deleteScholarship(id);
        return ResponseEntity.ok(ApiResponse.success("Scholarship deleted successfully", null));
    }

    // Get all scholarships (Pagination)
    @GetMapping
    public ResponseEntity<ApiResponse<Page<ScholarshipDTO>>> getAllScholarships(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Fetched successfully",
                scholarshipService.getAllScholarships(PageRequest.of(page, size))));
    }

    // STUDENT: Eligible scholarships
    @GetMapping("/eligible")
    public ResponseEntity<ApiResponse<List<ScholarshipDTO>>> getEligible(Authentication authentication) {

        String username = authentication.getName();

        return ResponseEntity.ok(ApiResponse.success("Fetched eligible successfully",
                scholarshipService.getEligibleScholarships(username)));
    }
}