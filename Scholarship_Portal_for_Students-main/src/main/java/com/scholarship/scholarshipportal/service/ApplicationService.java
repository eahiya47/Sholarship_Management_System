package com.scholarship.scholarshipportal.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.scholarship.scholarshipportal.dto.ApplicationDTO;
import com.scholarship.scholarshipportal.entity.Application;
import com.scholarship.scholarshipportal.entity.Notification;
import com.scholarship.scholarshipportal.entity.Scholarship;
import com.scholarship.scholarshipportal.entity.Student;
import com.scholarship.scholarshipportal.entity.User;
import com.scholarship.scholarshipportal.entity.Application.Status;
import com.scholarship.scholarshipportal.repository.ApplicationRepository;
import com.scholarship.scholarshipportal.repository.NotificationRepository;
import com.scholarship.scholarshipportal.repository.ScholarshipRepository;
import com.scholarship.scholarshipportal.repository.StudentRepository;
import com.scholarship.scholarshipportal.repository.UserRepository;
import com.scholarship.scholarshipportal.util.DtoMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final ScholarshipRepository scholarshipRepository;
    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public ApplicationService(ApplicationRepository applicationRepository,
            ScholarshipRepository scholarshipRepository,
            StudentRepository studentRepository,
            UserRepository userRepository,
            NotificationRepository notificationRepository) {
        this.applicationRepository = applicationRepository;
        this.scholarshipRepository = scholarshipRepository;
        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    // Apply for scholarship
    public ApplicationDTO apply(Long scholarshipId, String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Student student = studentRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        Scholarship scholarship = scholarshipRepository.findById(scholarshipId)
                .orElseThrow(() -> new RuntimeException("Scholarship not found"));

        if (applicationRepository.existsByStudentAndScholarship(student, scholarship)) {
            throw new RuntimeException("You have already applied for this scholarship");
        }

        if (scholarship.getDeadline().isBefore(LocalDate.now())) {
            throw new RuntimeException("Scholarship deadline has passed");
        }

        Application application = new Application();
        application.setStudent(student);
        application.setScholarship(scholarship);
        application.setStatus(Status.PENDING);
        application.setAppliedDate(LocalDate.now());

        return DtoMapper.mapToApplicationDTO(applicationRepository.save(application));
    }

    public List<ApplicationDTO> getMyApplications(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Student student = studentRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        return applicationRepository.findByStudent(student).stream()
                .map(DtoMapper::mapToApplicationDTO)
                .collect(Collectors.toList());
    }

    // Admin approval
    public ApplicationDTO updateStatus(Long applicationId, Status status) {

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setStatus(status);
        Application saved = applicationRepository.save(application);

        // Generate notification
        Notification notification = new Notification();
        notification.setUser(saved.getStudent().getUser());
        notification
                .setMessage("Your application for " + saved.getScholarship().getTitle() + " has been " + status.name());
        notificationRepository.save(notification);

        return DtoMapper.mapToApplicationDTO(saved);
    }

    public Page<ApplicationDTO> getAllApplications(Pageable pageable) {
        return applicationRepository.findAll(pageable).map(DtoMapper::mapToApplicationDTO);
    }
}