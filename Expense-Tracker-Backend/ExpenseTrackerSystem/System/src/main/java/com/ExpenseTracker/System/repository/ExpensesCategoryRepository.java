package com.ExpenseTracker.System.repository;

import com.ExpenseTracker.System.entity.ExpenseCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpensesCategoryRepository  extends JpaRepository<ExpenseCategory, Long> {
    ExpenseCategory findByCategoryName(String categoryName);
    List<ExpenseCategory> findByCategoryNameLikeIgnoreCase(String categoryName);
    List<ExpenseCategory> findByCategoryColorLikeIgnoreCase(String filterBy);
}
