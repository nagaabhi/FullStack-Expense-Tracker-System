package com.ExpenseTracker.System.Exceptions;

public class NoSearchedCategoryFoundException extends RuntimeException {

    public String categoryName;

    public NoSearchedCategoryFoundException(String categoryName) {
        super(String.format("No Expense Category found with the name : %s", categoryName));
        this.categoryName = categoryName;
    }
}
