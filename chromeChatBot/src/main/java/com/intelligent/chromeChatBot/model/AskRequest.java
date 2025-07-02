package com.intelligent.chromeChatBot.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AskRequest {
    private String context;    // optional fallback
    private String question;
    private String sessionId;  // ✅ new field
}
