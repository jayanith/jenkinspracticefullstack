package com.example.backend.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.example.backend.repository.ItemRepository;
import com.example.backend.model.Item;
import java.util.Optional;

@Service
public class ItemService {
  private final ItemRepository repo;
  public ItemService(ItemRepository repo) { this.repo = repo; }

  public List<Item> findAll() { return repo.findAll(); }
  public Optional<Item> findById(Long id) { return repo.findById(id); }
  public Item save(Item item) { return repo.save(item); }
  public void deleteById(Long id) { repo.deleteById(id); }
}
