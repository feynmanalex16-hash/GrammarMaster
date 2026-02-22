export enum Difficulty {
  JUNIOR = '初级',
  MIDDLE = '中级',
  SENIOR = '高级'
}

export enum Category {
  NON_FINITE = '非谓语动词',
  RELATIVE_CLAUSE = '定语从句',
  ADVERBIAL_CLAUSE = '状语从句',
  CONJUNCTION = '连词辨析',
  ABSOLUTE_CONSTRUCTION = '独立主格',
  NOUN_CLAUSE = '名词性从句'
}

export interface Option {
  id: string;
  text: string;
}

export interface Blank {
  id: number;
  correctAnswer: string;
  options: string[];
  hint: string;
  explanation: {
    rule: string;
    example: string;
    commonMistake: string;
  };
}

export interface Question {
  id: string;
  sentenceParts: string[]; // e.g. ["", " tired, she still finished the report."]
  blanks: Blank[];
  difficulty: Difficulty;
  category: Category;
  tags: string[];
}

export interface UserAnswer {
  questionId: string;
  answers: Record<number, string>; // blank index -> selected text
}
