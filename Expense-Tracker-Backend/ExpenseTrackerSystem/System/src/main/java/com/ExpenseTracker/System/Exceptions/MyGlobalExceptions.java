package com.ExpenseTracker.System.Exceptions;

import com.ExpenseTracker.System.AppConfig.APIResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class MyGlobalExceptions {

    @ExceptionHandler(NoCategoriesFoundException.class)
    public ResponseEntity<APIResponse> noCategoriesFoundException(NoCategoriesFoundException e){

        String message = e.getMessage();
        APIResponse apiResponse = new APIResponse(message, false);
        return new ResponseEntity<>(apiResponse, HttpStatus.NOT_FOUND);

    }

    @ExceptionHandler(ExpenseCategoryAlreadyExistException.class)
    public ResponseEntity<APIResponse> expenseCategoryAlreadyExistException(ExpenseCategoryAlreadyExistException e){
        String message = e.getMessage();
        APIResponse apiResponse = new APIResponse(message, false);
        return new ResponseEntity<>(apiResponse, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(NoCategoryExpenseFoundException.class)
    public ResponseEntity<APIResponse> expenseCategoryAlreadyExistException(NoCategoryExpenseFoundException e){
        String message = e.getMessage();
        APIResponse apiResponse = new APIResponse(message, false);
        return new ResponseEntity<>(apiResponse, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(NoSearchedCategoryFoundException.class)
    public ResponseEntity<APIResponse> expenseCategoryAlreadyExistException(NoSearchedCategoryFoundException e){
        String message = e.getMessage();
        APIResponse apiResponse = new APIResponse(message, false);
        return new ResponseEntity<>(apiResponse, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(NoExpensesFoundException.class)
    public ResponseEntity<APIResponse> expenseCategoryAlreadyExistException(NoExpensesFoundException e){
        String message = e.getMessage();
        APIResponse apiResponse = new APIResponse(message, false);
        return new ResponseEntity<>(apiResponse, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(NoExpenseWithIdFoundException.class)
    public ResponseEntity<APIResponse> expenseCategoryAlreadyExistException(NoExpenseWithIdFoundException e){
        String message = e.getMessage();
        APIResponse apiResponse = new APIResponse(message, false);
        return new ResponseEntity<>(apiResponse, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(ExpenseAlreadyExistException.class)
    public ResponseEntity<APIResponse> expenseCategoryAlreadyExistException(ExpenseAlreadyExistException e){
        String message = e.getMessage();
        APIResponse apiResponse = new APIResponse(message, false);
        return new ResponseEntity<>(apiResponse, HttpStatus.BAD_REQUEST);
    }
}
