package com.BlogApplication.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.BlogApplication.Model.Post;

public interface PostRepository extends JpaRepository<Post, Long>{


}
