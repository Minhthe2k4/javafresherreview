package com.example.educraft.service;


import com.example.educraft.exception.APIException;
import com.example.educraft.model.Course;
import com.example.educraft.payload.CourseDTO;
import com.example.educraft.payload.CourseResponse;
import com.example.educraft.repository.CourseRepository;
import com.example.educraft.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CourseServiceImpl implements CourseService{


    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public CourseDTO createCourse(CourseDTO courseDTO) throws APIException {
        Course course = modelMapper.map(courseDTO, Course.class);

        Optional<Course> repeatCourse = courseRepository.findByTitle(course.getTitle());

        if(repeatCourse.isPresent()) {
            throw new APIException("Course already exists");
        }

        Course savedCourse = courseRepository.save(course);
        return modelMapper.map(savedCourse, CourseDTO.class);
    }

    @Override
    public CourseResponse getAllCourses(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) throws APIException {

        Sort sort = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sort);

        Page<Course> pageCourse = courseRepository.findAll(pageDetails);

        List<Course> courses = pageCourse.getContent();

        if(courses.isEmpty()) {
            throw new APIException("No available");
        }


        List<CourseDTO> courseDTOList = courses.stream()
                .map(course -> {
                    return modelMapper.map(course, CourseDTO.class);
                }).toList();


        CourseResponse courseResponse = new CourseResponse();
        courseResponse.setCourseDTOList(courseDTOList);
        courseResponse.setPageNumber(pageNumber);
        courseResponse.setPageSize(pageSize);
        courseResponse.setTotalElements((int) pageCourse.getTotalElements());
        courseResponse.setTotalPages(pageCourse.getTotalPages());
        courseResponse.setIsLastPage((courses.size() < pageSize) ? "true" : "false");
        courseResponse.setSortBy(sortBy);
        courseResponse.setSortOrder(sortOrder);


        return courseResponse;
    }



}
