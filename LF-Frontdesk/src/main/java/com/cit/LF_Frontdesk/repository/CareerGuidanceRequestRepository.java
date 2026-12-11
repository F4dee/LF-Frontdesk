package com.cit.LF_Frontdesk.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.cit.LF_Frontdesk.Model.CareerGuidanceRequest;
import java.util.List;

public interface CareerGuidanceRequestRepository extends JpaRepository<CareerGuidanceRequest, Long> {
    List<CareerGuidanceRequest> findByUsername(String username);
}
