package com.example.educraft.exception;

public class ResourceNotFoundException extends RuntimeException{

    private String className;

    private String field;

    private String fieldValue;

    private Long fieldId;

    public ResourceNotFoundException(String className, String field, String fieldValue) {
        super(className + " doesn't have a value with " + field + " : " + fieldValue);
        this.className = className;
        this.field = field;
        this.fieldValue = fieldValue;
    }

    public ResourceNotFoundException(String className, String field, Long fieldId) {
        super(className + " doesn't have a value with " + field + " : " + fieldId);
        this.className = className;
        this.field = field;
        this.fieldId = fieldId;
    }

    public ResourceNotFoundException(String message) {
        super(message);
    }


}
