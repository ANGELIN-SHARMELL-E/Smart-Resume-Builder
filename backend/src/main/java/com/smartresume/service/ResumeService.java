package com.smartresume.service;

import com.smartresume.model.Resume;
import com.smartresume.model.User;
import com.smartresume.repository.ResumeRepository;
import com.smartresume.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final UserRepository userRepository;

    private String getCurrentUserId() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .map(User::getId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public Resume create(Resume resume) {
        resume.setUserId(getCurrentUserId());
        return resumeRepository.save(resume);
    }

    public List<Resume> getAll() {
        return resumeRepository.findByUserId(getCurrentUserId());
    }

    public Resume getById(String id) {
        Resume resume = resumeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resume not found"));
        if (!resume.getUserId().equals(getCurrentUserId()))
            throw new RuntimeException("Access denied");
        return resume;
    }

    public Resume update(String id, Resume updated) {
        Resume existing = getById(id);
        updated.setId(existing.getId());
        updated.setUserId(existing.getUserId());
        updated.setCreatedAt(existing.getCreatedAt());
        return resumeRepository.save(updated);
    }

    public void delete(String id) {
        Resume resume = getById(id);
        resumeRepository.delete(resume);
    }
}
