package com.scholarship.scholarshipportal.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import com.scholarship.scholarshipportal.dto.ApiResponse;
import com.scholarship.scholarshipportal.dto.StudentDTO;
import com.scholarship.scholarshipportal.service.StudentService;

@RestController
@RequestMapping("/profile")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // Create or Update Student Profile
    @PostMapping
    public ResponseEntity<ApiResponse<StudentDTO>> createOrUpdateProfile(
            @Valid @RequestBody StudentDTO student,
            Authentication authentication) {

        String username = authentication.getName();
        return ResponseEntity.ok(ApiResponse.success("Profile saved successfully",
                studentService.createOrUpdateProfile(student, username)));
    }

    // Get Student Profile
    @GetMapping
    public ResponseEntity<ApiResponse<StudentDTO>> getProfile(Authentication authentication) {

        String username = authentication.getName();
        return ResponseEntity.ok(ApiResponse.success("Profile fetched successfully",
                studentService.getProfile(username)));
    }
}