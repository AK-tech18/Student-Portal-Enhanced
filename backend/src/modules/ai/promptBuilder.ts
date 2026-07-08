export class PromptBuilder {
  static buildPYQAnalysisPrompt(files: string[]): { prompt: string; systemInstruction: string } {
    return {
      prompt: `Analyze the following uploaded PYQ files: ${files.join(', ')}. Extract the key topics and determine the priority (High, Medium, Low) for each subject based on frequency and exam relevance.`,
      systemInstruction: 'You are an AI Exam Insights Engine. Return a structured JSON response containing: analysis (array of objects containing subject: string, priority: string, topics: string[]), recommendation (string), reason (string), and suggestedStudyTime (string). Do not add markdown code fences (like ```json) in your response, return raw JSON only.',
    };
  }

  static buildChatPrompt(message: string, history: { role: 'user' | 'assistant'; content: string }[]): { prompt: string; systemInstruction: string } {
    const formattedHistory = history.map(h => `${h.role === 'user' ? 'Student' : 'AI'}: ${h.content}`).join('\n');
    return {
      prompt: `${formattedHistory}\nStudent: ${message}\nAI:`,
      systemInstruction: 'You are an academic advisor AI helper. Help the student with their study questions, exam planning, and academic goals. Keep responses structured, concise, and professional.',
    };
  }

  static buildStudyPlanPrompt(goals: any[], weakSubjects: string[], strongSubjects: string[]): { prompt: string; systemInstruction: string } {
    return {
      prompt: `Generate a study plan for a student with the following details:\nAcademic Goals: ${JSON.stringify(goals)}\nWeak Subjects: ${weakSubjects.join(', ')}\nStrong Subjects: ${strongSubjects.join(', ')}`,
      systemInstruction: 'You are a Study Planner AI. Return a comprehensive, actionable study plan layout for the student.',
    };
  }
}
