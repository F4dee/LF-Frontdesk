package com.cit.LF_Frontdesk.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.cit.LF_Frontdesk.Model.MentalHealthSupportRequest;
import java.util.List;

public interface MentalHealthSupportRequestRepository extends JpaRepository<MentalHealthSupportRequest, Long> {
    List<MentalHealthSupportRequest> findByUsername(String username);
}
