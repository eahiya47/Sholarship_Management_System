package com.scholarship.scholarshipportal.dto;

import java.math.BigDecimal;
import jakarta.validation.constraints.*;

public class StudentDTO {
    private Long id;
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
    private Boolean disability;
    private Boolean sports;
    private Boolean exService;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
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
