package com.ExpenseTracker.System.Exceptions;

public class NoCategoriesFoundException extends RuntimeException{

    public NoCategoriesFoundException(String message) {
        super(message);
    }
}
