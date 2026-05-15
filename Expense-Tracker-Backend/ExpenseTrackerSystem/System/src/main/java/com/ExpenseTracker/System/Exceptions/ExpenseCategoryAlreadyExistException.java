package com.ExpenseTracker.System.Exceptions;

public class ExpenseCategoryAlreadyExistException extends RuntimeException{

    public String categoryName;

    public ExpenseCategoryAlreadyExistException(String categoryName) {
        super(String.format("Expense Category with the name : %s, Already exist", categoryName));
        this.categoryName = categoryName;
    }
}
