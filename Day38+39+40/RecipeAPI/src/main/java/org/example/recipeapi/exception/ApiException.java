package org.example.recipeapi.exception;

public class ApiException extends RuntimeException{

    private static final long serialVersionId = 1L;

    public ApiException() {
    }

    public ApiException(String message) {
        super(message);
    }
}
