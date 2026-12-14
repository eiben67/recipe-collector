package com.recipecollector.web;

import com.recipecollector.model.Ingredient;
import com.recipecollector.model.Recipe;
import com.recipecollector.repository.IngredientRepository;
import com.recipecollector.repository.RecipeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RequiredArgsConstructor
@RestController
public class IngredientControllerImp implements IngredientController{

    private final IngredientRepository repository;
    private final RecipeRepository recipeRepository;

    @Override
    public List<Ingredient> getAll() {
        return repository.findAll();
    }

    @Override
    public List<Ingredient> getByRecipe(Integer recipeId) {
        return recipeRepository.findById(recipeId).orElseThrow().getIngredients();
    }
    @Override
    public Ingredient create(Integer recipeId, Ingredient ingredient) {
        Recipe recipe = recipeRepository.findById(recipeId).orElseThrow();
        ingredient.setId(null);
        ingredient.setRecipe(recipe);
        return repository.save(ingredient);
    }

    @Override
    public Ingredient update(Integer id, Ingredient ingredient) {
        return repository.findById(id)
                .map(i ->{
                    i.setName(ingredient.getName());
                    i.setQuantity(ingredient.getQuantity());
                    i.setUnit(ingredient.getUnit());
                    return i;
                })
                .map(repository::save)
                .orElseThrow();
    }

    @Override
    public void delete(Integer id) {
        repository.delete(repository.findById(id).orElseThrow());
    }
}
