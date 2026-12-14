package com.recipecollector.web;

import com.recipecollector.model.Recipe;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/recipes") // az összes végpont útvonala ezzel kezdődik
public interface RecipeController {

// receptek keresése név vagy hozzávaló alapján
    @GetMapping("/search")
    List<Recipe> search(@RequestParam(required = false) String name,
                        @RequestParam(required = false) String ingredient);


// egy recept lekérése azonosító alapján
    @GetMapping("/{id}")
    Recipe get(@PathVariable Integer id);

// az összes recept listája
    @GetMapping
    List<Recipe> getAll();

// új recept létrehozása a kérés törzséből (JSON), validációval
    @PostMapping
    Recipe create(@Valid @RequestBody Recipe recipe);

// meglévő recept módosítása
    @PutMapping("/{id}")
    Recipe update(@PathVariable Integer id, @Valid @RequestBody Recipe recipe);

// recept törlése a hozzávalóival együtt
    @DeleteMapping("/{id}")
    void delete(@PathVariable Integer id);
}
