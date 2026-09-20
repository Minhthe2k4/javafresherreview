package com.example.educraft.controller;


import com.example.educraft.config.AppConfig;
import com.example.educraft.exception.APIException;
import com.example.educraft.payload.CourseDTO;
import com.example.educraft.payload.CourseResponse;
import com.example.educraft.payload.UserDTO;
import com.example.educraft.service.CourseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @PostMapping("/courses")
    public ResponseEntity<?> createCourse(@Valid @RequestBody CourseDTO courseDTO) throws APIException {
        CourseDTO createCourse = courseService.createCourse(courseDTO);
        return new ResponseEntity<>(createCourse, HttpStatus.CREATED);
    }

    @GetMapping("/courses")
    public ResponseEntity<CourseResponse> getAllCourses (
            @RequestParam(name = "pageNumber", defaultValue = AppConfig.PAGE_NUMBER, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConfig.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConfig.SORT_COURSE_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConfig.SORT_ORDER, required = false) String sortOrder
    ) throws APIException {
        CourseResponse createCourse = courseService.getAllCourses(pageNumber, pageSize, sortBy, sortOrder);
        return new ResponseEntity<>(createCourse, HttpStatus.OK);
    }
}
