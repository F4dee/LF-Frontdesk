package com.cit.LF_Frontdesk.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.cit.LF_Frontdesk.Model.CareerGuidanceRequest;
import com.cit.LF_Frontdesk.Service.CareerGuidanceRequestService;

import java.util.List;

@RestController
@RequestMapping("/api/career-guidance")
@CrossOrigin(origins = "*")
public class CareerGuidanceRequestController {

    @Autowired
    private CareerGuidanceRequestService service;

    @PostMapping
    public ResponseEntity<?> bookSession(@RequestBody CareerGuidanceRequest request) {
        try {
            service.saveRequest(request);
            return ResponseEntity.ok("Session booked successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<CareerGuidanceRequest>> getAllRequests(@RequestParam(required = false) String username) {
        if (username != null && !username.isEmpty()) {
            return ResponseEntity.ok(service.getRequestsByUsername(username));
        }
        return ResponseEntity.ok(service.getAllRequests());
    }
}
