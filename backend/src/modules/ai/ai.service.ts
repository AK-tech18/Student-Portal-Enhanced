import prisma from '../../config/db';
import { AIProviderFactory } from './provider.factory';
import { PromptBuilder } from './promptBuilder';

export class AIService {
  async analyzePyqs(userId: string, files: string[]): Promise<any> {
    const { prompt, systemInstruction } = PromptBuilder.buildPYQAnalysisPrompt(files);
    const responseText = await this.executeAndLog(userId, 'analyze-pyqs', prompt, systemInstruction);
    try {
      return JSON.parse(responseText);
    } catch {
      return { rawResponse: responseText };
    }
  }

  async chat(userId: string, message: string, history: { role: 'user' | 'assistant'; content: string }[] = []): Promise<string> {
    const { prompt, systemInstruction } = PromptBuilder.buildChatPrompt(message, history);
    return this.executeAndLog(userId, 'chat', prompt, systemInstruction);
  }

  async generateStudyPlan(userId: string, goals: any[] = [], weakSubjects: string[] = [], strongSubjects: string[] = []): Promise<string> {
    const { prompt, systemInstruction } = PromptBuilder.buildStudyPlanPrompt(goals, weakSubjects, strongSubjects);
    return this.executeAndLog(userId, 'study-plan', prompt, systemInstruction);
  }

  async getLogs(userId: string): Promise<any[]> {
    return prisma.aILog.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  private async executeAndLog(
    userId: string,
    feature: string,
    prompt: string,
    systemInstruction?: string
  ): Promise<string> {
    const provider = AIProviderFactory.getProvider();
    
    const startTime = Date.now();
    try {
      const response = await provider.generate(prompt, systemInstruction);
      const latencyMs = Date.now() - startTime;

      // Log to database
      await prisma.aILog.create({
        data: {
          userId,
          feature,
          provider: provider.getProviderName(),
          modelName: provider.getModelName(),
          promptTokens: response.promptTokens,
          completionTokens: response.completionTokens,
          totalTokens: response.totalTokens,
          latencyMs,
        },
      });

      return response.text;
    } catch (error) {
      console.error(`AI execution failed for feature ${feature}:`, error);
      throw error;
    }
  }
}
