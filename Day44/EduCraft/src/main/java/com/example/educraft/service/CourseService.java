package com.example.educraft.service;

import com.example.educraft.exception.APIException;
import com.example.educraft.payload.CourseDTO;
import com.example.educraft.payload.CourseResponse;
import com.example.educraft.payload.UserDTO;

import java.util.List;

public interface CourseService {
    CourseDTO createCourse(CourseDTO courseDTO) throws APIException;

    CourseResponse getAllCourses(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) throws APIException;

}
