package com.ExpenseTracker.System.service;

import com.ExpenseTracker.System.Payload.ExpensesCategoryDTO;
import com.ExpenseTracker.System.Payload.ExpensesCategoryResponse;

public interface ExpensesCategoryService{
    ExpensesCategoryResponse getAllCategoryDetails();
    ExpensesCategoryDTO createNewExpenseCategory(ExpensesCategoryDTO expensesCategoryDTO);
    ExpensesCategoryDTO deleteCategoryExpense(Long categoryExpenseId);
    ExpensesCategoryResponse searchExpenseCategory(String categoryName);
    ExpensesCategoryResponse filterCategoryExpenses(String filterBy);
}
