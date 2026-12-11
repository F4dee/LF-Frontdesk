package com.cit.LF_Frontdesk.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cit.LF_Frontdesk.Model.DocumentRequest;
import com.cit.LF_Frontdesk.repository.DocumentRequestRepository;

import java.util.List;

@RestController
@RequestMapping("/api/document-requests")
@CrossOrigin(origins = "*")
public class DocumentRequestController {

    @Autowired
    private DocumentRequestRepository repository;

    @PostMapping
    public ResponseEntity<?> createRequest(@RequestBody DocumentRequest request) {
        try {
            repository.save(request);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<DocumentRequest>> getAllRequests(@RequestParam(required = false) String username) {
        if (username != null && !username.isEmpty()) {
            return ResponseEntity.ok(repository.findByUsername(username));
        }
        return ResponseEntity.ok(repository.findAll());
    }
}
