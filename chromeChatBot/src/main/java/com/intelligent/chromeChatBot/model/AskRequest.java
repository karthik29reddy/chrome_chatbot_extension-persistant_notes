package com.intelligent.chromeChatBot.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AskRequest {
    private String context;
    private String question;
    private String sessionId; // Needed to preserve context
}
