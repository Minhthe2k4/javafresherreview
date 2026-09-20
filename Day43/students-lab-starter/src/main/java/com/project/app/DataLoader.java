package com.project.app;

import com.project.app.model.Grade;
import com.project.app.model.Student;
import com.project.app.repository.GradeRepository;
import com.project.app.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final StudentRepository studentRepository;
    private final GradeRepository gradeRepository;

    public DataLoader(StudentRepository studentRepository, GradeRepository gradeRepository) {
        this.studentRepository = studentRepository;
        this.gradeRepository = gradeRepository;
    }

    @Override
    public void run(String... args) {
        Student alice = studentRepository.save(new Student("Alice", "alice@school.com"));
        Student bob = studentRepository.save(new Student("Bob", "bob@school.com"));
        Student carol = studentRepository.save(new Student("Carol", "carol@school.com"));
        Student david = studentRepository.save(new Student("David", "david@school.com"));
        Student eve = studentRepository.save(new Student("Eve", "eve@school.com"));

        gradeRepository.save(new Grade(alice, "Math", 92));
        gradeRepository.save(new Grade(alice, "Science", 88));
        gradeRepository.save(new Grade(alice, "History", 76));
        gradeRepository.save(new Grade(alice, "English", 95));

        gradeRepository.save(new Grade(bob, "Math", 78));
        gradeRepository.save(new Grade(bob, "Science", 84));
        gradeRepository.save(new Grade(bob, "History", 91));
        gradeRepository.save(new Grade(bob, "English", 73));

        gradeRepository.save(new Grade(carol, "Math", 95));
        gradeRepository.save(new Grade(carol, "Science", 97));
        gradeRepository.save(new Grade(carol, "History", 89));
        gradeRepository.save(new Grade(carol, "English", 93));

        gradeRepository.save(new Grade(david, "Math", 65));
        gradeRepository.save(new Grade(david, "Science", 70));
        gradeRepository.save(new Grade(david, "History", 80));
        gradeRepository.save(new Grade(david, "English", 68));

        gradeRepository.save(new Grade(eve, "Math", 88));
        gradeRepository.save(new Grade(eve, "Science", 79));
        gradeRepository.save(new Grade(eve, "History", 94));
        gradeRepository.save(new Grade(eve, "English", 85));
    }
}