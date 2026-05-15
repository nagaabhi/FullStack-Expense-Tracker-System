package com.ExpenseTracker.System.Exceptions;

public class NoExpenseWithIdFoundException extends RuntimeException{

    public Long id;

    public NoExpenseWithIdFoundException( Long id) {
        super(String.format("No Expenses found with the id : %s", id));
        this.id = id;
    }
}
