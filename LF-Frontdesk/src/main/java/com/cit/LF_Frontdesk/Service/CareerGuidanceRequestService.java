package com.cit.LF_Frontdesk.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.cit.LF_Frontdesk.Model.CareerGuidanceRequest;
import com.cit.LF_Frontdesk.repository.CareerGuidanceRequestRepository;

import java.util.List;

@Service
public class CareerGuidanceRequestService {

    @Autowired
    private CareerGuidanceRequestRepository repository;

    public CareerGuidanceRequest saveRequest(CareerGuidanceRequest request) {
        return repository.save(request);
    }

    public List<CareerGuidanceRequest> getAllRequests() {
        return repository.findAll();
    }

    public List<CareerGuidanceRequest> getRequestsByUsername(String username) {
        return repository.findByUsername(username);
    }
}
