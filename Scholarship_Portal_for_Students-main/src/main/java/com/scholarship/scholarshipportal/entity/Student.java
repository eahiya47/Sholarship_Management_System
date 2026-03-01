package com.scholarship.scholarshipportal.entity;

import java.math.BigDecimal;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "students")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @NotBlank
    private String name;

    @Min(0) @Max(100)
    private double tenthMarks;

    @Min(0) @Max(100)
    private double twelfthMarks;

    @Min(0) @Max(10)
    private Double cgpa;

    @NotNull
    @DecimalMin(value = "0.0", inclusive = true)
    private BigDecimal annualIncome;

    private String category;
    private Boolean disability = false;
    private Boolean sports = false;
    private Boolean exService = false;

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public double getTenthMarks() { return tenthMarks; }
    public void setTenthMarks(double tenthMarks) { this.tenthMarks = tenthMarks; }
    public double getTwelfthMarks() { return twelfthMarks; }
    public void setTwelfthMarks(double twelfthMarks) { this.twelfthMarks = twelfthMarks; }
    public Double getCgpa() { return cgpa; }
    public void setCgpa(Double cgpa) { this.cgpa = cgpa; }
    public BigDecimal getAnnualIncome() { return annualIncome; }
    public void setAnnualIncome(BigDecimal annualIncome) { this.annualIncome = annualIncome; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public Boolean getDisability() { return disability; }
    public void setDisability(Boolean disability) { this.disability = disability; }
    public Boolean getSports() { return sports; }
    public void setSports(Boolean sports) { this.sports = sports; }
    public Boolean getExService() { return exService; }
    public void setExService(Boolean exService) { this.exService = exService; }
}
