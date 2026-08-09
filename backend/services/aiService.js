import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '../config/env.js';

const jsonFromModel = async (prompt) => {
  if (!env.geminiApiKey) return null;
  const gemini = new GoogleGenerativeAI(env.geminiApiKey);
  const model = gemini.getGenerativeModel({ model: 'gemini-1.5-flash', generationConfig: { responseMimeType: 'application/json', temperature: 0.1 } });
  const result = await model.generateContent(prompt);
  return JSON.parse(result.response.text());
};

const fallbackParse = (rawText) => {
  const skillBank = ['javascript', 'typescript', 'react', 'node.js', 'node', 'express', 'mongodb', 'mongoose', 'python', 'java', 'sql', 'aws', 'docker', 'git', 'html', 'css'];
  const lower = rawText.toLowerCase();
  return { skills: skillBank.filter((skill) => lower.includes(skill)), experience: [], education: [], summary: rawText.slice(0, 500).trim() };
};

// The only module that calls Gemini. Controllers depend only on these functions.
export const parseResumeWithAI = async (rawText) => {
  const prompt = `Extract resume information from the text below. Return ONLY valid JSON with exactly this shape: {"skills":["string"],"experience":["string"],"education":["string"],"summary":"string"}. Keep entries concise. Resume:\n${rawText.slice(0, 20000)}`;
  try { return (await jsonFromModel(prompt)) || fallbackParse(rawText); }
  catch (error) { console.warn('AI resume parsing failed; using fallback:', error.message); return fallbackParse(rawText); }
};

export const scoreJobMatchWithAI = async (candidateSkills, job) => {
  const prompt = `Assess this job match. Return ONLY valid JSON: {"matchScore":number,"matchReason":"short reason"}. Score must be integer 0-100. Candidate skills: ${JSON.stringify(candidateSkills)}. Job title: ${job.title}. Required skills: ${JSON.stringify(job.requiredSkills)}. Experience level: ${job.experienceLevel}.`;
  try {
    const parsed = await jsonFromModel(prompt);
    if (parsed) return { matchScore: Math.max(0, Math.min(100, Math.round(Number(parsed.matchScore) || 0))), matchReason: String(parsed.matchReason || 'AI evaluation completed.') };
  } catch (error) { console.warn('AI match scoring failed; using fallback:', error.message); }
  const required = job.requiredSkills.map((skill) => skill.toLowerCase());
  const candidate = candidateSkills.map((skill) => skill.toLowerCase());
  const matched = required.filter((skill) => candidate.includes(skill));
  const matchScore = required.length ? Math.round((matched.length / required.length) * 100) : 0;
  return { matchScore, matchReason: matched.length ? `Matches ${matched.join(', ')}.${matched.length < required.length ? ` Missing: ${required.filter((skill) => !candidate.includes(skill)).join(', ')}.` : ''}` : 'No direct required-skill matches found.' };
};
