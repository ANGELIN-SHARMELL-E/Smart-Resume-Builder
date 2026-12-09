package com.smartresume.service;

import com.smartresume.dto.AtsResponse;
import com.smartresume.model.Resume;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class AtsService {

    public AtsResponse analyze(Resume resume) {
        int score = 0;
        List<String> suggestions = new ArrayList<>();

        // Personal Info (20 pts)
        Map<String, String> pi = resume.getPersonalInfo();
        if (pi != null && !pi.isEmpty()) {
            int filled = (int) pi.values().stream().filter(v -> v != null && !v.isBlank()).count();
            score += Math.min(20, filled * 3);
            if (filled < 5) suggestions.add("Complete all personal information fields");
            if (pi.getOrDefault("linkedin", "").isBlank()) suggestions.add("Add your LinkedIn profile URL");
            if (pi.getOrDefault("github", "").isBlank()) suggestions.add("Add your GitHub profile URL");
        } else {
            suggestions.add("Add personal information");
        }

        // Education (15 pts)
        if (resume.getEducation() != null && !resume.getEducation().isEmpty()) {
            score += 15;
        } else {
            suggestions.add("Add your education details");
        }

        // Skills (20 pts)
        if (resume.getSkills() != null && !resume.getSkills().isEmpty()) {
            score += Math.min(20, resume.getSkills().size() * 2);
            if (resume.getSkills().size() < 5) suggestions.add("Add more technical skills (aim for at least 5)");
        } else {
            suggestions.add("Add technical and soft skills");
        }

        // Projects (20 pts)
        if (resume.getProjects() != null && !resume.getProjects().isEmpty()) {
            score += Math.min(20, resume.getProjects().size() * 7);
            for (Map<String, String> p : resume.getProjects()) {
                if (p.getOrDefault("description", "").isBlank())
                    suggestions.add("Add description for project: " + p.getOrDefault("name", "unnamed"));
            }
        } else {
            suggestions.add("Add at least 2-3 projects");
        }

        // Experience (15 pts)
        if (resume.getExperience() != null && !resume.getExperience().isEmpty()) {
            score += 15;
        } else {
            suggestions.add("Add work experience or internship details");
        }

        // Certifications (10 pts)
        if (resume.getCertifications() != null && !resume.getCertifications().isEmpty()) {
            score += 10;
        } else {
            suggestions.add("Add relevant certifications to boost ATS score");
        }

        return new AtsResponse(Math.min(100, score), suggestions);
    }
}
