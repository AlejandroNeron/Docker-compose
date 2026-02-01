package com.example.backend;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

  private final MessageRepository repo;

  public MessageController(MessageRepository repo) {
    this.repo = repo;
  }

  @GetMapping
  public List<Message> all() {
    return repo.findAll();
  }

  public static class NewMessage {
    public String content;
  }

  @PostMapping
  public Message create(@RequestBody NewMessage body) {
    String content = body == null ? null : body.content;
    if (content == null || content.trim().isEmpty()) {
      throw new IllegalArgumentException("content is required");
    }
    return repo.save(new Message(content.trim()));
  }
}
