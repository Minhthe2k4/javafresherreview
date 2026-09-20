package com.project.app.repository;


import com.project.app.model.Grade;
import com.project.app.payload.StudentAverageProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface GradeRepository extends JpaRepository<Grade, Long> {

    @Query("SELECT AVG(g.score) FROM Grade g JOIN g.student stu WHERE stu.name = ?1")
    Double calculateAvgScore(String studentName);

    List<Grade> findBySubject(String subject);

    @Query("SELECT g FROM Grade g WHERE g.subject = ?1 AND g.score = (SELECT MAX(sub.score) FROM Grade sub WHERE sub.subject = ?1)")
    List<Grade> findMaxScoreBySubject(String subject);

    @Query(value = "SELECT s.name AS name, AVG(g.score) AS averageScore FROM grade g JOIN student s ON g.student_id = s.id GROUP BY s.name", nativeQuery = true)
    List<StudentAverageProjection> getAverageScoresEveryStudentNative();
    //When grouping
    @Query("SELECT s.name AS name, AVG(g.score) AS averageScore FROM Grade g JOIN g.student s GROUP BY s.name")
    List<StudentAverageProjection> getSummaryGrade();
}