package com.project.app.exception;

public class MovieAlreadyExistsException extends RuntimeException{
    public MovieAlreadyExistsException(String title) {
        super("Title " + title + " has existed");
    }
}
