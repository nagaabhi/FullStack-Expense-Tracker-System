package com.ExpenseTracker.System.controller;

import com.ExpenseTracker.System.Payload.ExpensesDTO;
import com.ExpenseTracker.System.Payload.ExpensesResponse;
import com.ExpenseTracker.System.service.ExpensesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "http://localhost:5173")
public class ExpensesController {

    @Autowired
    private ExpensesService expensesService;

    @GetMapping("/getAllExpenses")
    public ResponseEntity<ExpensesResponse> getAllExpensesDetails(){
        return new ResponseEntity<>(expensesService.getAllExpensesDetails(), HttpStatus.OK);
    }

    @PostMapping("/addNewExpenses/{expenseCategoryId}")
    public ResponseEntity<ExpensesDTO> addNewExpense(@RequestBody ExpensesDTO expensesDTO, @PathVariable Long expenseCategoryId){
        return new ResponseEntity<>(expensesService.addNewExpense(expensesDTO, expenseCategoryId), HttpStatus.OK);
    }

    @DeleteMapping("/deleteExpenses/{expenseId}")
    public ResponseEntity<ExpensesDTO> deleteExpenses(@PathVariable Long expenseId){
        return new ResponseEntity<>(expensesService.deleteExpenses(expenseId), HttpStatus.OK);
    }

    @GetMapping("/searchExpenses/{searchExpenses}")
    public ResponseEntity<ExpensesResponse> searchExpenses(@PathVariable String searchExpenses){
        return new ResponseEntity<>(expensesService.searchExpenses(searchExpenses), HttpStatus.OK);
    }

    @GetMapping("/expensesByCategory/{expensesCategoryName}")
    public ResponseEntity<ExpensesResponse> filterExpensesByCategory(@PathVariable String expensesCategoryName){
        return new ResponseEntity<>(expensesService.filterExpensesByCategory(expensesCategoryName), HttpStatus.OK);
    }

    @GetMapping("/expensesByPaymentMethod/{expensePaymentMethod}")
    public ResponseEntity<ExpensesResponse> filterExpensesByPaymentMethod(@PathVariable String expensePaymentMethod){
        return new ResponseEntity<>(expensesService.filterExpensesByPaymentMethod(expensePaymentMethod), HttpStatus.OK);
    }

    @GetMapping("/expensesByStatus/{expenseStatus}")
    public ResponseEntity<ExpensesResponse> filterExpensesByStatus(@PathVariable String expenseStatus){
        return new ResponseEntity<>(expensesService.filterExpensesByStatus(expenseStatus), HttpStatus.OK);
    }


}
