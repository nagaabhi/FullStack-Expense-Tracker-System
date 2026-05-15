package com.ExpenseTracker.System.repository;

import com.ExpenseTracker.System.entity.Expenses;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpensesRepository extends JpaRepository<Expenses, Long> {
    Expenses findByExpenseTitle(String expenseTitle);
    List<Expenses> findByExpenseTitleLikeIgnoreCase(String s);
    List<Expenses> findByExpenseCategory(String expensesCategoryName);
    List<Expenses> findByExpensePaymentMethod(String expensePaymentMethod);
    List<Expenses> findByExpenseStatus(String expenseStatus);
}
