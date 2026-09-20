package com.project.app.exception;

public class ResourceNotFoundException extends RuntimeException{

    private String className;

    private String fieldName;

    private String fieldValue;

    public ResourceNotFoundException(String className, String fieldName, String fieldValue) {
        super(className + " does not have a value " + fieldName + ": " + fieldValue);
        this.className = className;
        this.fieldName = fieldName;
        this.fieldValue = fieldValue;
    }
}
