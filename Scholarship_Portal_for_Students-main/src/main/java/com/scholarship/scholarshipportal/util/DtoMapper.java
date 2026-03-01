package com.scholarship.scholarshipportal.util;

import com.scholarship.scholarshipportal.dto.*;
import com.scholarship.scholarshipportal.entity.*;

public class DtoMapper {
    public static StudentDTO mapToStudentDTO(Student student) {
        if (student == null) return null;
        StudentDTO dto = new StudentDTO();
        dto.setId(student.getId());
        dto.setName(student.getName());
        dto.setTenthMarks(student.getTenthMarks());
        dto.setTwelfthMarks(student.getTwelfthMarks());
        dto.setCgpa(student.getCgpa());
        dto.setAnnualIncome(student.getAnnualIncome());
        dto.setCategory(student.getCategory());
        dto.setDisability(student.getDisability());
        dto.setSports(student.getSports());
        dto.setExService(student.getExService());
        return dto;
    }

    public static ScholarshipDTO mapToScholarshipDTO(Scholarship s) {
        if (s == null) return null;
        ScholarshipDTO dto = new ScholarshipDTO();
        dto.setId(s.getId());
        dto.setTitle(s.getTitle());
        dto.setDescription(s.getDescription());
        dto.setMinCgpa(s.getMinCgpa());
        dto.setMaxIncome(s.getMaxIncome());
        dto.setCategory(s.getCategory());
        dto.setAmount(s.getAmount());
        dto.setDeadline(s.getDeadline());
        if(s.getCreatedBy() != null) dto.setCreatedBy(s.getCreatedBy().getUsername());
        return dto;
    }

    public static ApplicationDTO mapToApplicationDTO(Application a) {
        if (a == null) return null;
        ApplicationDTO dto = new ApplicationDTO();
        dto.setId(a.getId());
        dto.setStudent(mapToStudentDTO(a.getStudent()));
        dto.setScholarship(mapToScholarshipDTO(a.getScholarship()));
        dto.setStatus(a.getStatus());
        dto.setAppliedDate(a.getAppliedDate());
        return dto;
    }
    
    public static NotificationDTO mapToNotificationDTO(Notification n) {
        if(n == null) return null;
        NotificationDTO dto = new NotificationDTO();
        dto.setId(n.getId());
        dto.setMessage(n.getMessage());
        dto.setIsRead(n.getIsRead());
        dto.setCreatedAt(n.getCreatedAt());
        return dto;
    }
}
