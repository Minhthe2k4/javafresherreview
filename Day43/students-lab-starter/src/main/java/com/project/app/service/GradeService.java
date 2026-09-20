package com.project.app.service;

import com.project.app.exception.ResourceNotFoundException;
import com.project.app.model.Grade;
import com.project.app.model.Student;
import com.project.app.payload.StudentAverageProjection;
import com.project.app.repository.GradeRepository;
import com.project.app.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.lang.module.ResolutionException;
import java.util.List;

@Service
public class GradeService {

    private final GradeRepository gradeRepository;

    @Autowired
    private StudentRepository studentRepository;

    public GradeService(GradeRepository gradeRepository) {
        this.gradeRepository = gradeRepository;
    }

    public List<Grade> getAllGrades() {
        return gradeRepository.findAll();
    }

    public Double getAverageScoreByStudent(String studentName) {
        studentRepository.findByName(studentName)
                .orElseThrow(() -> new ResourceNotFoundException("Student", "StudentName", studentName));

        return gradeRepository.calculateAvgScore(studentName);
    }

    public List<Grade> getTopScoreBySubject(String subject) {
        List<Grade> foundGrade = gradeRepository.findBySubject(subject);
        if (foundGrade.isEmpty()) {
            throw new ResourceNotFoundException("Grade", "Subject", subject);
        }

        return gradeRepository.findMaxScoreBySubject(subject);

    }

    public List<StudentAverageProjection> averageScore() {
        return gradeRepository.getAverageScoresEveryStudentNative();
    }

    public List<StudentAverageProjection> getSummaryGrade() {
        return gradeRepository.getSummaryGrade();
    }
}