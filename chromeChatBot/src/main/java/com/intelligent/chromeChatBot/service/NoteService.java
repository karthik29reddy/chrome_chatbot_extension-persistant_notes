package com.intelligent.chromeChatBot.service;

import com.intelligent.chromeChatBot.model.Note;
import com.intelligent.chromeChatBot.repository.NoteRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NoteService {
    private final NoteRepository noteRepository;

    public NoteService(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    public Note saveNote(Note note) {
        return noteRepository.save(note);
    }

    public List<Note> getNotesByUrl(String url) {
        return noteRepository.findByUrl(url);
    }
}
