package com.ExpenseTracker.System.service;

import com.ExpenseTracker.System.Exceptions.ExpenseCategoryAlreadyExistException;
import com.ExpenseTracker.System.Exceptions.NoCategoriesFoundException;
import com.ExpenseTracker.System.Exceptions.NoCategoryExpenseFoundException;
import com.ExpenseTracker.System.Exceptions.NoSearchedCategoryFoundException;
import com.ExpenseTracker.System.Payload.ExpensesCategoryDTO;
import com.ExpenseTracker.System.Payload.ExpensesCategoryResponse;
import com.ExpenseTracker.System.entity.ExpenseCategory;
import com.ExpenseTracker.System.repository.ExpensesCategoryRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExpensesCategoryServiceImpl implements ExpensesCategoryService {

    @Autowired
    private ExpensesCategoryRepository expensesCategoryRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public ExpensesCategoryResponse getAllCategoryDetails() {

        List<ExpenseCategory> getAllExpensesCategories = expensesCategoryRepository.findAll();
        if(getAllExpensesCategories.isEmpty()){
            throw new NoCategoriesFoundException("No Expenses Categories Found please add the category");
        }

        List<ExpensesCategoryDTO> expensesCategoryDTOList = getAllExpensesCategories
                .stream().map((category) -> modelMapper.map(category, ExpensesCategoryDTO.class)).toList();

        ExpensesCategoryResponse expensesCategoryResponse = new ExpensesCategoryResponse();
     /*   expensesCategoryResponse.setExpensesCategoryDTOList(expensesCategoryDTOList);*/
        expensesCategoryResponse.setExpensesCategoryList(expensesCategoryDTOList);

        return expensesCategoryResponse;
    }

    @Override
    public ExpensesCategoryDTO createNewExpenseCategory(ExpensesCategoryDTO expensesCategoryDTO) {
        ExpenseCategory expenseCategory = expensesCategoryRepository.findByCategoryName(expensesCategoryDTO.getCategoryName());
        ExpenseCategory toExpenseCategory = modelMapper.map(expensesCategoryDTO, ExpenseCategory.class);
        if(expenseCategory != null){
            throw new ExpenseCategoryAlreadyExistException(expensesCategoryDTO.getCategoryName());
        }

        expensesCategoryRepository.save(toExpenseCategory);

        return modelMapper.map(toExpenseCategory, ExpensesCategoryDTO.class);
    }

    @Override
    public ExpensesCategoryDTO deleteCategoryExpense(Long categoryExpenseId) {
        ExpenseCategory expenseCategory = expensesCategoryRepository.
                findById(categoryExpenseId).orElseThrow(() -> new  NoCategoryExpenseFoundException(categoryExpenseId));

        expensesCategoryRepository.delete(expenseCategory);
        return modelMapper.map(expenseCategory, ExpensesCategoryDTO.class);
    }

    @Override
    public ExpensesCategoryResponse searchExpenseCategory(String categoryName) {
        List<ExpenseCategory> expenseCategory = expensesCategoryRepository.findByCategoryNameLikeIgnoreCase('%' + categoryName+ '%');
        if(expenseCategory == null ){
            throw new NoSearchedCategoryFoundException(categoryName);
        }

        List<ExpensesCategoryDTO> expensesCategoryDTOList = expenseCategory.
                stream().map((expense) -> modelMapper.map(expense, ExpensesCategoryDTO.class)).toList();

        ExpensesCategoryResponse expensesCategoryResponse = new ExpensesCategoryResponse();
        expensesCategoryResponse.setExpensesCategoryList(expensesCategoryDTOList);
        return expensesCategoryResponse;
    }

    @Override
    public ExpensesCategoryResponse filterCategoryExpenses(String filterBy) {
        List<ExpenseCategory> expenseCategory = expensesCategoryRepository.findByCategoryColorLikeIgnoreCase(filterBy);
        if(expenseCategory == null ){
            throw new NoSearchedCategoryFoundException(filterBy);
        }

        List<ExpensesCategoryDTO> expensesCategoryDTOList = expenseCategory.
                stream().map((expense) -> modelMapper.map(expense, ExpensesCategoryDTO.class)).toList();

        ExpensesCategoryResponse expensesCategoryResponse = new ExpensesCategoryResponse();
        expensesCategoryResponse.setExpensesCategoryList(expensesCategoryDTOList);
        return expensesCategoryResponse;
    }
}
