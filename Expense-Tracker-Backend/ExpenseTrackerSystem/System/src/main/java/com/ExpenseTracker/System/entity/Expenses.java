package com.ExpenseTracker.System.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity(name = "expenses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Expenses {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String expenseTitle;
    private String expenseAmount;
    @ManyToOne
    @JoinColumn(name = "expense_category")
    private ExpenseCategory expenseCategory;
    private LocalDate expenseDate;
    private String expenseDescription;
    private String expensePaymentMethod;
    private String expenseStatus;
    private LocalDate expenseCreatedAt;
}
