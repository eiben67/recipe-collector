package com.recipecollector.web;

import com.recipecollector.model.Ingredient;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

public interface IngredientController {

// az összes hozzávaló listája (az összes receptből)
    @GetMapping("/api/ingredients")
    List<Ingredient> getAll();

// egy recept hozzávalóinak listája
    @GetMapping("/api/recipes/{recipeId}/ingredients")
    List<Ingredient> getByRecipe(@PathVariable Integer recipeId);

// új hozzávaló felvétele a megadott recepthez,
// a recept azonosítója az útvonalból jön, mert a JSON-ban nincs recept mező
    @PostMapping("/api/recipes/{recipeId}/ingredients")
    Ingredient create(@PathVariable Integer recipeId, @Valid @RequestBody Ingredient ingredient);

// meglévő hozzávaló módosítása (név, mennyiség, mértékegység)
    @PutMapping("/api/ingredients/{id}")
    Ingredient update(@PathVariable Integer id, @Valid @RequestBody Ingredient ingredient);

// hozzávaló törlése
    @DeleteMapping("/api/ingredients/{id}")
    void delete(@PathVariable Integer id);

}
