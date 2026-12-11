package com.cit.LF_Frontdesk.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cit.LF_Frontdesk.Model.Enrollment;
import com.cit.LF_Frontdesk.repository.EnrollmentRepository;

import java.util.List;

@Service
public class EnrollmentService {

    @Autowired
    private EnrollmentRepository repository;

    public Enrollment saveEnrollment(Enrollment enrollment) {
        return repository.save(enrollment);
    }

    public List<Enrollment> getAllEnrollments() {
        return repository.findAll();
    }

    public List<Enrollment> getEnrollmentsByUsername(String username) {
        return repository.findByUsername(username);
    }
}
