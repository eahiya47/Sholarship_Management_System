package com.scholarship.scholarshipportal.service;

import org.springframework.stereotype.Service;

import com.scholarship.scholarshipportal.dto.StudentDTO;
import com.scholarship.scholarshipportal.entity.Student;
import com.scholarship.scholarshipportal.entity.User;
import com.scholarship.scholarshipportal.repository.StudentRepository;
import com.scholarship.scholarshipportal.repository.UserRepository;
import com.scholarship.scholarshipportal.util.DtoMapper;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;

    public StudentService(StudentRepository studentRepository,
            UserRepository userRepository) {
        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
    }

    public StudentDTO createOrUpdateProfile(StudentDTO studentDTO, String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Student student = studentRepository.findByUser(user).orElse(new Student());
        student.setUser(user);
        student.setName(studentDTO.getName());
        student.setTenthMarks(studentDTO.getTenthMarks());
        student.setTwelfthMarks(studentDTO.getTwelfthMarks());
        student.setCgpa(studentDTO.getCgpa());
        student.setAnnualIncome(studentDTO.getAnnualIncome());
        student.setCategory(studentDTO.getCategory());
        student.setDisability(studentDTO.getDisability() != null ? studentDTO.getDisability() : false);
        student.setSports(studentDTO.getSports() != null ? studentDTO.getSports() : false);
        student.setExService(studentDTO.getExService() != null ? studentDTO.getExService() : false);

        Student saved = studentRepository.save(student);
        return DtoMapper.mapToStudentDTO(saved);
    }

    public StudentDTO getProfile(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Student student = studentRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        return DtoMapper.mapToStudentDTO(student);
    }
}