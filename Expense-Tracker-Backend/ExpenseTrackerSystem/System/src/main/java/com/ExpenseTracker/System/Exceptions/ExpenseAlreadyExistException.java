package com.ExpenseTracker.System.Exceptions;

public class ExpenseAlreadyExistException extends RuntimeException{

    public String expenseTitle;

    public ExpenseAlreadyExistException(String expenseTitle) {
        super(String.format("Expense with the name : %s, Already exist", expenseTitle));
        this.expenseTitle = expenseTitle;
    }
}
