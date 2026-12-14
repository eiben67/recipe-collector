package com.recipecollector.repository;

import com.recipecollector.model.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RecipeRepository extends JpaRepository<Recipe, Integer> {

    // receptek, amelyek nevében szerepel a keresett szöveg (kis/nagybetű nem számít)
    List<Recipe> findByNameContainingIgnoreCase(String name);

    // receptek, amelyeknek van ilyen nevű hozzávalója; a Distinct miatt egy recept csak egyszer szerepel
    List<Recipe> findDistinctByIngredientsNameContainingIgnoreCase(String ingredient);
}