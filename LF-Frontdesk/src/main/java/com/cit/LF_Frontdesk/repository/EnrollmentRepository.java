package com.cit.LF_Frontdesk.repository;
import org.springframework.data.jpa.repository.JpaRepository;

import com.cit.LF_Frontdesk.Model.Enrollment;
import java.util.List;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByUsername(String username);
}
