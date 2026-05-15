package com.ExpenseTracker.System.controller;

import com.ExpenseTracker.System.Payload.ExpensesCategoryDTO;
import com.ExpenseTracker.System.Payload.ExpensesCategoryResponse;
import com.ExpenseTracker.System.service.ExpensesCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/expensesCategory")
@CrossOrigin(origins = "http://localhost:5173")
public class ExpensesCategoryController {

    @Autowired
    private ExpensesCategoryService expensesCategoryService;

    @GetMapping("/getAllCategoryDetails")
    public ResponseEntity<ExpensesCategoryResponse> getAllCategoryDetails(){
        return new ResponseEntity<>(expensesCategoryService.getAllCategoryDetails(), HttpStatus.OK);
    }

    @PostMapping("/createNewExpenseCategory")
    public ResponseEntity<ExpensesCategoryDTO> createNewExpenseCategory(@RequestBody ExpensesCategoryDTO expensesCategoryDTO){
        return new ResponseEntity<>(expensesCategoryService.createNewExpenseCategory(expensesCategoryDTO), HttpStatus.OK);
    }

    @DeleteMapping("/deleteCategoryExpenses/{categoryExpenseId}")
    public ResponseEntity<ExpensesCategoryDTO> deleteCategoryExpenseById(@PathVariable Long categoryExpenseId){

        return new ResponseEntity<>(expensesCategoryService.deleteCategoryExpense(categoryExpenseId), HttpStatus.OK);
    }

    @GetMapping("/searchExpenseCategory/{categoryName}")
    public ResponseEntity<ExpensesCategoryResponse> searchExpenseCategory(@PathVariable String categoryName){
        return new ResponseEntity<>(expensesCategoryService.searchExpenseCategory(categoryName), HttpStatus.OK);
    }

    @GetMapping("/filterExpensesCategory/{filterBy}")
    public ResponseEntity<ExpensesCategoryResponse> filterCategoryExpenses(@PathVariable String filterBy){
        return new ResponseEntity<>(expensesCategoryService.filterCategoryExpenses(filterBy), HttpStatus.OK);
    }


}
