package com.examly.springapp.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.ApplicationStatus;
@Repository
public interface ApplicationRepository extends JpaRepository<Application,Long>{
List<Application> findByStatus(ApplicationStatus status);
}
