package com.cit.LF_Frontdesk.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cit.LF_Frontdesk.Model.DocumentRequest;
import java.util.List;

public interface DocumentRequestRepository extends JpaRepository<DocumentRequest, Long> {
    List<DocumentRequest> findByUsername(String username);
}
