package com.project.app.controller;

import com.project.app.model.Grade;
import com.project.app.payload.StudentAverageProjection;
import com.project.app.service.GradeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/grades")
public class GradeController {

    private final GradeService gradeService;

    public GradeController(GradeService gradeService) {
        this.gradeService = gradeService;
    }

    @GetMapping
    public ResponseEntity<List<Grade>> getAllGrades() {
        return ResponseEntity.ok(gradeService.getAllGrades());
    }

    @GetMapping("/average")
    public ResponseEntity<?> getAverageScoreByStudent(@RequestParam(name = "student") String studentName) {
        Double avgGrade = gradeService.getAverageScoreByStudent(studentName);
        return new ResponseEntity<>(avgGrade, HttpStatus.OK);
    }

    @GetMapping("/top")
    public ResponseEntity<?> topScoringGradeBySubject(@RequestParam(name = "subject") String subject) {
        List<Grade> topScoringGrade = gradeService.getTopScoreBySubject(subject);
        return new ResponseEntity<>(topScoringGrade, HttpStatus.OK);
    }

    @GetMapping("/averages")
    public ResponseEntity<?> averageScore() {
        return new ResponseEntity<>(gradeService.averageScore(), HttpStatus.OK);
    }


    @GetMapping("/summary")
    public ResponseEntity<?> summaryGrades() {
        return new ResponseEntity<>(gradeService.getSummaryGrade(), HttpStatus.OK);
    }
}