package com.scholarship.scholarshipportal.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.scholarship.scholarshipportal.dto.ScholarshipDTO;
import com.scholarship.scholarshipportal.entity.Scholarship;
import com.scholarship.scholarshipportal.entity.Student;
import com.scholarship.scholarshipportal.entity.User;
import com.scholarship.scholarshipportal.repository.ScholarshipRepository;
import com.scholarship.scholarshipportal.repository.StudentRepository;
import com.scholarship.scholarshipportal.repository.UserRepository;
import com.scholarship.scholarshipportal.util.DtoMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.stream.Collectors;

@Service
public class ScholarshipService {

    private final ScholarshipRepository scholarshipRepository;
    private final StudentRepository studentRepository;
    private final UserRepository userRepository;

    public ScholarshipService(ScholarshipRepository scholarshipRepository,
            StudentRepository studentRepository,
            UserRepository userRepository) {
        this.scholarshipRepository = scholarshipRepository;
        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
    }

    public ScholarshipDTO createScholarship(ScholarshipDTO scholarshipDTO, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Scholarship scholarship = new Scholarship();
        scholarship.setTitle(scholarshipDTO.getTitle());
        scholarship.setDescription(scholarshipDTO.getDescription());
        scholarship.setMinCgpa(scholarshipDTO.getMinCgpa());
        scholarship.setMaxIncome(scholarshipDTO.getMaxIncome());
        scholarship.setCategory(scholarshipDTO.getCategory());
        scholarship.setAmount(scholarshipDTO.getAmount());
        scholarship.setDeadline(scholarshipDTO.getDeadline());
        scholarship.setCreatedBy(user);

        Scholarship saved = scholarshipRepository.save(scholarship);
        return DtoMapper.mapToScholarshipDTO(saved);
    }

    public Page<ScholarshipDTO> getAllScholarships(Pageable pageable) {
        return scholarshipRepository.findAll(pageable).map(DtoMapper::mapToScholarshipDTO);
    }

    public void deleteScholarship(Long id) {
        scholarshipRepository.deleteById(id);
    }

    // 🔥 Eligibility Engine
    public List<ScholarshipDTO> getEligibleScholarships(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Student student = studentRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        return scholarshipRepository.findEligibleScholarships(
                student.getCgpa(),
                student.getAnnualIncome(),
                student.getCategory(),
                LocalDate.now()).stream().map(DtoMapper::mapToScholarshipDTO).collect(Collectors.toList());
    }
}