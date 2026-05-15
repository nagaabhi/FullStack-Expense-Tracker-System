package com.ExpenseTracker.System.Exceptions;

public class NoExpensesFoundException extends RuntimeException{

    public NoExpensesFoundException(String message) {
        super(message);
    }
}
