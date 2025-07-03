package com.intelligent.chromeChatBot.controller;

import com.intelligent.chromeChatBot.model.Note;
import com.intelligent.chromeChatBot.model.StringRequest;
import com.intelligent.chromeChatBot.model.AskRequest;
import com.intelligent.chromeChatBot.service.NoteService;
import com.intelligent.chromeChatBot.service.SummarizationService;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "*")
public class NoteController {

    // Session context map — stores summarized context for each session ID
    Map<String, String> sessionContext = new HashMap<>();

    private final NoteService noteService;
    private final SummarizationService summarizationService;

    public NoteController(NoteService noteService, SummarizationService summarizationService) {
        this.noteService = noteService;
        this.summarizationService = summarizationService;
    }

    @PostMapping
    public Note saveNote(@RequestBody Note note) {
        return noteService.saveNote(note);
    }

    @GetMapping
    public List<Note> getNotesByUrl(@RequestParam String url) {
        return noteService.getNotesByUrl(url);
    }

    @PutMapping("/{id}")
    public Note updateNote(@PathVariable Long id, @RequestBody Note updatedNote) {
        Note existing = noteService.getNoteById(id);
        existing.setNote(updatedNote.getNote());
        return noteService.saveNote(existing);
    }

    @DeleteMapping("/{id}")
    public void deleteNote(@PathVariable Long id) {
        noteService.deleteNoteById(id);
    }

    @PostMapping("/summarize")
    public Map<String, String> summarize(@RequestBody StringRequest text) {
        String context = summarizationService.summarizeText(text.getText());
        String sessionId = UUID.randomUUID().toString();
        sessionContext.put(sessionId, context);
        return Map.of("response", context, "sessionId", sessionId);
    }

    @PostMapping("/ask")
    public Map<String, String> ask(@RequestBody AskRequest req) {
        String context = sessionContext.getOrDefault(req.getSessionId(), req.getContext());
        String answer = summarizationService.askQuestion(context, req.getQuestion());
        return Map.of("response", answer);
    }
}
