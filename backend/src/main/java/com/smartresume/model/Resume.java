package com.smartresume.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@Document(collection = "resumes")
public class Resume {
    @Id
    private String id;

    private String userId;
    private String title;

    private Map<String, String> personalInfo;
    private List<Map<String, String>> education;
    private List<String> skills;
    private List<Map<String, String>> projects;
    private List<Map<String, String>> experience;
    private List<Map<String, String>> certifications;

    private int atsScore;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
