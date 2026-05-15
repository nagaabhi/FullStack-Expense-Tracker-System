package com.ExpenseTracker.System.Payload;

import com.ExpenseTracker.System.entity.ExpenseCategory;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExpensesDTO {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String expenseTitle;
    private String expenseAmount;
    private Long expenseCategoryId;
    private LocalDate expenseDate;
    private String expenseDescription;
    private String expensePaymentMethod;
    private String expenseStatus;
    private LocalDate expenseCreatedAt;
}
