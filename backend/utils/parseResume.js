import fs from 'fs/promises';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';

export const extractResumeText = async (file) => {
  const buffer = await fs.readFile(file.path);
  if (file.mimetype === 'application/pdf') return (await pdf(buffer)).text;
  if (file.mimetype.includes('wordprocessingml')) return (await mammoth.extractRawText({ buffer })).value;
  throw Object.assign(new Error('Unsupported resume format'), { statusCode: 400 });
};
