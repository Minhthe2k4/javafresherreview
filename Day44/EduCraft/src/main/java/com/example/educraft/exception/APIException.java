package com.example.educraft.exception;

public class APIException extends Exception{
    private String message;

    public APIException(String message) {
        super(message);
        this.message = message;
    }
}
