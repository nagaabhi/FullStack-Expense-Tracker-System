package com.ExpenseTracker.System.service;

import com.ExpenseTracker.System.Payload.ExpensesDTO;
import com.ExpenseTracker.System.Payload.ExpensesResponse;

public interface ExpensesService {
    ExpensesResponse getAllExpensesDetails();
    ExpensesDTO deleteExpenses(Long expenseId);
    ExpensesDTO addNewExpense(ExpensesDTO expensesDTO, Long expenseCategoryId);
    ExpensesResponse searchExpenses(String searchExpenses);
    ExpensesResponse filterExpensesByCategory(String expensesCategoryName);
    ExpensesResponse filterExpensesByPaymentMethod(String expensePaymentMethod);
    ExpensesResponse filterExpensesByStatus(String expenseStatus);
}
