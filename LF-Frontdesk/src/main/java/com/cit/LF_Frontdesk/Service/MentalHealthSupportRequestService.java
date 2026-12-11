package com.cit.LF_Frontdesk.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.cit.LF_Frontdesk.Model.MentalHealthSupportRequest;
import com.cit.LF_Frontdesk.repository.MentalHealthSupportRequestRepository;

import java.util.List;

@Service
public class MentalHealthSupportRequestService {

    @Autowired
    private MentalHealthSupportRequestRepository repository;

    public MentalHealthSupportRequest saveRequest(MentalHealthSupportRequest request) {
        return repository.save(request);
    }

    public List<MentalHealthSupportRequest> getAllRequests() {
        return repository.findAll();
    }

    public List<MentalHealthSupportRequest> getRequestsByUsername(String username) {
        return repository.findByUsername(username);
    }
}
