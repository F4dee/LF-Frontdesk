package com.cit.LF_Frontdesk.Controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cit.LF_Frontdesk.Model.Enrollment;
import com.cit.LF_Frontdesk.Service.EnrollmentService;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin(origins = "*")
public class EnrollmentController {

    @Autowired
    private EnrollmentService service;

    @PostMapping
    public ResponseEntity<?> enroll(@RequestBody Enrollment enrollment) {
        try {
            service.saveEnrollment(enrollment);
            return ResponseEntity.ok("Enrollment successful");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<Enrollment>> getAllEnrollments(@RequestParam(required = false) String username) {
        if (username != null && !username.isEmpty()) {
            return ResponseEntity.ok(service.getEnrollmentsByUsername(username));
        }
        return ResponseEntity.ok(service.getAllEnrollments());
    }
}
