package com.project.app.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MovieNotFoundException.class)
    public ResponseEntity<ErrorResponse> movieNotFoundException(MovieNotFoundException e) {
        ErrorResponse errorResponse = new ErrorResponse(404, e.getMessage());
        return new ResponseEntity<>(errorResponse, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> methodArgumentNotValidException(MethodArgumentNotValidException e) {
        ErrorResponse errorResponse = new ErrorResponse();

        if (e.getBindingResult().hasErrors()) {
            //It ensures that it will take the first error
            String message = e.getBindingResult().getAllErrors().get(0).getDefaultMessage();
            errorResponse = new ErrorResponse(400, message);
        }
        return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(DuplicateRatingException.class)
    public ResponseEntity<ErrorResponse> duplicateRatingException(DuplicateRatingException e) {
        ErrorResponse errorResponse = new ErrorResponse(409, e.getMessage());
        return new ResponseEntity<>(errorResponse, HttpStatus.CONFLICT);
    }

    //Khong the su dung UnexpectedException de quet tat ca cac loi ngau nhieu duoc, vi du UnexpectedException tu class
    // Exception no thua huong moi thu tu Exception, nhung co che cua ExceptionHandler no se quet nguoc len de tim loi sat nhat
    // => Buoc phai dung lop lon nhat neu muon quet tat ca cac loi bat thuong
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleException(Exception e) {
        ErrorResponse errorResponse = new ErrorResponse(500, "An unexpected error occurred");
        return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler(MovieAlreadyExistsException.class)
    public ResponseEntity<ErrorResponse> movieAlreadyExistsException(MovieAlreadyExistsException e) {
        ErrorResponse errorResponse = new ErrorResponse(409, e.getMessage());
        return new ResponseEntity<>(errorResponse, HttpStatus.CONFLICT);
    }


}
