package com.intelligent.chromeChatBot.service;

import com.intelligent.chromeChatBot.dto.GeminiRequest;
import com.intelligent.chromeChatBot.dto.GeminiResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
public class SummarizationService {

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    private final String GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=";

    public String summarizeText(String text) {
        return sendToGemini(text);
    }

    public String askQuestion(String context, String question) {
        String prompt = "Answer the following question based on the article below.\n" +
                        "Article:\n" + context + "\n\n" +
                        "Question:\n" + question;
        return sendToGemini(prompt);
    }

    private String sendToGemini(String text) {
        RestTemplate restTemplate = new RestTemplate();

        GeminiRequest.Part part = new GeminiRequest.Part(text);
        GeminiRequest.Content content = new GeminiRequest.Content(List.of(part));
        GeminiRequest request = new GeminiRequest(List.of(content));

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<GeminiRequest> entity = new HttpEntity<>(request, headers);

        ResponseEntity<GeminiResponse> response = restTemplate.postForEntity(
                GEMINI_URL + geminiApiKey,
                entity,
                GeminiResponse.class
        );

        if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
            return response.getBody().getCandidates()[0].getContent().getParts()[0].getText();
        }

        return "Failed to get response from Gemini.";
    }
}
