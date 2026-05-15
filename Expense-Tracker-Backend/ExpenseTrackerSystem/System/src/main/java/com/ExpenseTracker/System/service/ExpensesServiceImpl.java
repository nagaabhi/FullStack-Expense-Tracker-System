package com.ExpenseTracker.System.service;

import com.ExpenseTracker.System.Exceptions.ExpenseAlreadyExistException;
import com.ExpenseTracker.System.Exceptions.NoCategoryExpenseFoundException;
import com.ExpenseTracker.System.Exceptions.NoExpenseWithIdFoundException;
import com.ExpenseTracker.System.Exceptions.NoExpensesFoundException;
import com.ExpenseTracker.System.Payload.ExpensesDTO;
import com.ExpenseTracker.System.Payload.ExpensesResponse;
import com.ExpenseTracker.System.entity.ExpenseCategory;
import com.ExpenseTracker.System.entity.Expenses;
import com.ExpenseTracker.System.repository.ExpensesCategoryRepository;
import com.ExpenseTracker.System.repository.ExpensesRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ExpensesServiceImpl implements ExpensesService{

    @Autowired
    private ExpensesRepository expensesRepository;

    @Autowired
    private ExpensesCategoryRepository expensesCategoryRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public ExpensesResponse getAllExpensesDetails() {
        List<Expenses> getAllExpenses = expensesRepository.findAll();
        if(getAllExpenses.isEmpty()){
            throw new NoExpensesFoundException("No Expenses Found, Please add the expenses");
        }

        List<ExpensesDTO> expensesDTOList = getAllExpenses.stream().
                map((expenses) -> modelMapper.map(expenses, ExpensesDTO.class)).toList();
        ExpensesResponse expensesResponse = new ExpensesResponse();
        expensesResponse.setExpensesDTOList(expensesDTOList);
        return expensesResponse;
    }

    @Override
    public ExpensesDTO deleteExpenses(Long expenseId) {
        Expenses getExpenseById = expensesRepository.findById(expenseId)
                .orElseThrow(() -> new NoExpenseWithIdFoundException(expenseId));

        expensesRepository.delete(getExpenseById);
        return modelMapper.map(getExpenseById, ExpensesDTO.class);
    }

    @Override
    public ExpensesDTO addNewExpense(ExpensesDTO expensesDTO, Long expenseCategoryId) {
        ExpenseCategory getExpenseCategory = expensesCategoryRepository.
                findById(expenseCategoryId).orElseThrow(()
                        -> new NoCategoryExpenseFoundException(expenseCategoryId));
        Expenses getExpenseByName = expensesRepository.findByExpenseTitle(expensesDTO.getExpenseTitle());
        Expenses getExpenses = modelMapper.map(expensesDTO, Expenses.class);
        if(getExpenseByName != null){
            throw new ExpenseAlreadyExistException(expensesDTO.getExpenseTitle());
        }
        getExpenses.setExpenseCategory(getExpenseCategory);
        expensesRepository.save(getExpenses);
        return modelMapper.map(getExpenses, ExpensesDTO.class);
    }

    @Override
    public ExpensesResponse searchExpenses(String searchExpenses) {
        List<Expenses> getAllExpenses = expensesRepository.findByExpenseTitleLikeIgnoreCase('%' + searchExpenses + '%');
        if(getAllExpenses.isEmpty()){
            throw new NoExpensesFoundException(searchExpenses);
        }
        List<ExpensesDTO> expensesDTOList  = getAllExpenses.
                stream().map((expenses) -> modelMapper.map(expenses, ExpensesDTO.class)).toList();
        ExpensesResponse expensesResponse = new ExpensesResponse();
        expensesResponse.setExpensesDTOList(expensesDTOList);
        return expensesResponse;
    }

    @Override
    public ExpensesResponse filterExpensesByCategory(String expensesCategoryName) {
        List<Expenses> filterByExpensesCategory = expensesRepository.findByExpenseCategory(expensesCategoryName);
        if(filterByExpensesCategory.isEmpty()){
            throw new NoExpensesFoundException(expensesCategoryName);
        }

        List<ExpensesDTO> expensesDTOList = filterByExpensesCategory.stream().
                map((expenses) -> modelMapper.map(expenses, ExpensesDTO.class)).toList();
        ExpensesResponse expensesResponse = new ExpensesResponse();
        expensesResponse.setExpensesDTOList(expensesDTOList);
        return expensesResponse;
    }

    @Override
    public ExpensesResponse filterExpensesByPaymentMethod(String expensePaymentMethod) {
        List<Expenses> filterByExpensesPaymentMethod = expensesRepository.findByExpensePaymentMethod(expensePaymentMethod);
        if(expensePaymentMethod.equalsIgnoreCase("All Payments")){
            List<ExpensesDTO> expensesDTOList = expensesRepository.findAll().stream().
                    map((expenses) -> modelMapper.map(expenses, ExpensesDTO.class)).toList();
            ExpensesResponse expensesResponse = new ExpensesResponse();
            expensesResponse.setExpensesDTOList(expensesDTOList);
            return expensesResponse;
        }
        if(filterByExpensesPaymentMethod.isEmpty()){
            throw new NoExpensesFoundException(expensePaymentMethod);
        }

        List<ExpensesDTO> expensesDTOList = filterByExpensesPaymentMethod.stream().
                map((expenses) -> modelMapper.map(expenses, ExpensesDTO.class)).toList();
        ExpensesResponse expensesResponse = new ExpensesResponse();
        expensesResponse.setExpensesDTOList(expensesDTOList);
        return expensesResponse;
    }

    @Override
    public ExpensesResponse filterExpensesByStatus(String expenseStatus) {

        List<Expenses> filterByExpensesStatus = expensesRepository.findByExpenseStatus(expenseStatus);
        if(expenseStatus.equalsIgnoreCase("All Status")){
            List<ExpensesDTO> expensesDTOList = expensesRepository.findAll().stream().
                    map((expenses) -> modelMapper.map(expenses, ExpensesDTO.class)).toList();
            ExpensesResponse expensesResponse = new ExpensesResponse();
            expensesResponse.setExpensesDTOList(expensesDTOList);
            return expensesResponse;
        }
        if(filterByExpensesStatus.isEmpty()){
            throw new NoExpensesFoundException(expenseStatus);
        }

        List<ExpensesDTO> expensesDTOList = filterByExpensesStatus.stream().
                map((expenses) -> modelMapper.map(expenses, ExpensesDTO.class)).toList();
        ExpensesResponse expensesResponse = new ExpensesResponse();
        expensesResponse.setExpensesDTOList(expensesDTOList);
        return expensesResponse;
    }


}
