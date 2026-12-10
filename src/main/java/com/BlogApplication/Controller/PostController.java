package com.BlogApplication.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.service.annotation.DeleteExchange;

import com.BlogApplication.Model.Post;
import com.BlogApplication.Service.PostService;

@RestController
@RequestMapping("/api/posts")
public class PostController {
	
	@Autowired
	private PostService service;
	
	@GetMapping
	public List<Post> getAll(){
		return service.getAll();
	}
	
	@GetMapping("/{id}")
	public Post getOne(@PathVariable Long id) {
		return service.getById(id);
	}
	
	@PostMapping
	public Post create(@RequestBody Post post) {
		return service.create(post);
	}
	
	@DeleteMapping("/{id}")
	public void delete(@PathVariable Long id) {
		service.delete(id);
	}
	
	@PutMapping("/{id}")
	public Post update(@PathVariable Long id, @RequestBody Post post) {
		return service.update(id, post);
	}
	
}
