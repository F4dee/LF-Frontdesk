package com.cit.LF_Frontdesk.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cit.LF_Frontdesk.Model.MentalHealthSupportRequest;
import com.cit.LF_Frontdesk.Service.MentalHealthSupportRequestService;

import java.util.List;

@RestController
@RequestMapping("/api/mental-health-support")
@CrossOrigin(origins = "*")
public class MentalHealthSupportRequestController {

    @Autowired
    private MentalHealthSupportRequestService service;

    @PostMapping
    public ResponseEntity<?> requestSupport(@RequestBody MentalHealthSupportRequest request) {
        try {
            service.saveRequest(request);
            return ResponseEntity.ok("Support request successfully submitted.");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<MentalHealthSupportRequest>> getAllRequests(@RequestParam(required = false) String username) {
        if (username != null && !username.isEmpty()) {
            return ResponseEntity.ok(service.getRequestsByUsername(username));
        }
        return ResponseEntity.ok(service.getAllRequests());
    }
}
