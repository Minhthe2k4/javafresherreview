package org.example.recipeapi.exception;

public class ResourceNotFoundException extends RuntimeException{

    private String mainSubject;

    private String objectToFind1;

    private String objectToFind2;

    private String specificStringObj;

    private Long specificLongObj;

    public ResourceNotFoundException(String mainSubject, String objectToFind1, String specificStringObj) {
        super(mainSubject + " does not have recipes with " + objectToFind1 + " : " + specificStringObj);
        this.mainSubject = mainSubject;
        this.objectToFind1 = objectToFind1;
        this.specificStringObj = specificStringObj;
    }

    public ResourceNotFoundException(String mainSubject, String objectToFind1, Long specificLongObj) {
        super(mainSubject + " does not have recipes with " + objectToFind1 + " : " + specificLongObj);
        this.mainSubject = mainSubject;
        this.objectToFind1 = objectToFind1;
        this.specificLongObj = specificLongObj;
    }

    public ResourceNotFoundException(String mainSubject, String objectToFind1, String specificStringObj, String objectToFind2, Long specificLongObj) {
        super(mainSubject + " does not have recipes with " + objectToFind1 + ": " + specificStringObj + " and " + objectToFind2 + ": " + specificLongObj);
        this.mainSubject = mainSubject;
        this.objectToFind1 = objectToFind1;
        this.objectToFind2 = objectToFind2;
        this.specificStringObj = specificStringObj;
        this.specificLongObj = specificLongObj;
    }


}
