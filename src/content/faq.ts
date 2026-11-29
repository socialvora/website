import type { Faq } from "@/types/content";

export const faqIntro = "Answers to common questions about our digital marketing services in Pune.";

export const faqs: Faq[] = [
  { id: "what-is-ai", order: 1, visible: true, question: "What is AI in digital marketing?", answer: "It means using machine learning and language models to automate research, personalize campaigns, generate insights and optimize performance at a scale manual work can’t match." },
  { id: "how-we-use", order: 2, visible: true, question: "How does SocialVora use AI?", answer: "We use AI for keyword research, content briefs, competitive analysis and reporting, and we specialize in making brands visible inside AI-generated answers." },
  { id: "chatgpt", order: 3, visible: true, question: "Do you optimize for ChatGPT, Gemini and Perplexity?", answer: "Yes. Our GEO services structure content, build authority and earn citations so AI assistants are more likely to reference your brand." },
  { id: "different", order: 4, visible: true, question: "How is AI-powered marketing different from traditional marketing?", answer: "Traditional marketing focuses on ranking and ads. AI-powered marketing also predicts audience behavior, personalizes at scale and targets AI answer platforms where people increasingly get direct answers." },
  { id: "human-led", order: 5, visible: true, question: "Is your approach AI-first or human-led?", answer: "Both. Humans set strategy and brand narrative; AI handles data synthesis, optimization and reporting automation." },
];
