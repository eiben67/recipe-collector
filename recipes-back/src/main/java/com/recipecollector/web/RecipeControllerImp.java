package com.recipecollector.web;

import com.recipecollector.model.Recipe;
import com.recipecollector.repository.RecipeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RequiredArgsConstructor
@RestController
public class RecipeControllerImp implements RecipeController{

    private final RecipeRepository repository;

    @Override
    public List<Recipe> search(String name, String ingredient) {
        if (name != null && !name.isBlank()) {
            return repository.findByNameContainingIgnoreCase(name);
        }
        if (ingredient != null && !ingredient.isBlank()) {
            return repository.findDistinctByIngredientsNameContainingIgnoreCase(ingredient);
        }
        return repository.findAll();
    }

    @Override
    public Recipe get(Integer id) {
        return repository.findById(id).orElseThrow();
    }

    @Override
    public List<Recipe> getAll() {
        return repository.findAll();
    }


    @Override
    public Recipe create(Recipe recipe) {
        recipe.setId(null);
        return repository.save(recipe);
    }

    @Override
    public Recipe update(Integer id, Recipe recipe) {
        return repository.findById(id)
                .map(r -> {
                    r.setName(recipe.getName());
                    r.setInstructions(recipe.getInstructions());
                    r.setPortion(recipe.getPortion());
                    return r;
                })
                .map(repository::save)
                .orElseThrow();
    }

    @Override
    public void delete(Integer id) {
        repository.delete(repository.findById(id).orElseThrow());
    }
}
