package com.ExpenseTracker.System.Exceptions;

public class NoCategoryExpenseFoundException extends RuntimeException {

    public String categoryName;
    public Long id;


    public NoCategoryExpenseFoundException(String categoryName) {
        super(String.format("No Expense Category Found with id : %s", categoryName));
        this.categoryName = categoryName;
    }

    public NoCategoryExpenseFoundException(Long  id) {
        super(String.format("No Expense Category Found with id : %s", id));
        this.id = id;
    }
}
