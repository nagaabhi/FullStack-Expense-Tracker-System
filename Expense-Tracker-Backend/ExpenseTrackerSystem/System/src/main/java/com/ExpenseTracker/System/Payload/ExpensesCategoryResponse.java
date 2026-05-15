package com.ExpenseTracker.System.Payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExpensesCategoryResponse {

    List<ExpensesCategoryDTO> expensesCategoryList;
}
