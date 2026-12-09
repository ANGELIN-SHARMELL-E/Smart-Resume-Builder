package com.smartresume.controller;

import com.smartresume.dto.AtsResponse;
import com.smartresume.model.Resume;
import com.smartresume.service.AtsService;
import com.smartresume.service.ResumeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resumes")
@RequiredArgsConstructor
public class ResumeController {

    private final ResumeService resumeService;
    private final AtsService atsService;

    @PostMapping
    public ResponseEntity<Resume> create(@RequestBody Resume resume) {
        return ResponseEntity.ok(resumeService.create(resume));
    }

    @GetMapping
    public ResponseEntity<List<Resume>> getAll() {
        return ResponseEntity.ok(resumeService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Resume> getById(@PathVariable String id) {
        return ResponseEntity.ok(resumeService.getById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Resume> update(@PathVariable String id, @RequestBody Resume resume) {
        return ResponseEntity.ok(resumeService.update(id, resume));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        resumeService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/ats-score")
    public ResponseEntity<AtsResponse> atsScore(@PathVariable String id) {
        Resume resume = resumeService.getById(id);
        AtsResponse response = atsService.analyze(resume);
        resume.setAtsScore(response.getScore());
        resumeService.update(id, resume);
        return ResponseEntity.ok(response);
    }
}
