package com.cit.LF_Frontdesk.Controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LFDeskPortalController {

    @GetMapping("/home")
    public String home() {
        return "LFindex";
    }
    
    @GetMapping("/enrollment")
    public String enrollmentPage() {
        return "enrollment";
    }

    @GetMapping("/documents")
    public String documentsPage() {
        return "documents";
    }

    @GetMapping("/career")
    public String careerPage() {
        return "career";
    }

    @GetMapping("/mental-health")
    public String mentalHealthPage() {
        return "mental-health";
    }
}
