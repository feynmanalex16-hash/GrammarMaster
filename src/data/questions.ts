import { Question, Difficulty, Category } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: '1',
    sentenceParts: ['', ' tired, she still finished the report.'],
    blanks: [
      {
        id: 0,
        correctAnswer: 'Though',
        options: ['Though', 'Because', 'Unless', 'Since'],
        hint: '提示：这是一个引导让步状语从句的连词，表示“尽管”。',
        explanation: {
          rule: 'Though 引导让步状语从句，表示“尽管”。句意：尽管很累，她还是完成了报告。',
          example: 'Though it was raining, they went out.',
          commonMistake: '容易误用 Because (因为)，但句中前后是转折关系而非因果关系。'
        }
      }
    ],
    difficulty: Difficulty.JUNIOR,
    category: Category.ADVERBIAL_CLAUSE,
    tags: ['让步状语从句', '连词']
  },
  {
    id: '2',
    sentenceParts: ['The boy ', ' is standing over there is my brother.'],
    blanks: [
      {
        id: 0,
        correctAnswer: 'who',
        options: ['who', 'which', 'whom', 'whose'],
        hint: '提示：先行词是人，且在从句中作主语。',
        explanation: {
          rule: 'who 引导定语从句，先行词是人 (The boy)，且在从句中作主语。',
          example: 'The girl who is singing is my friend.',
          commonMistake: 'which 用于先行词是物的情况；whom 用于作宾语；whose 用于表示所属关系。'
        }
      }
    ],
    difficulty: Difficulty.JUNIOR,
    category: Category.RELATIVE_CLAUSE,
    tags: ['定语从句', '关系代词']
  },
  {
    id: '3',
    sentenceParts: ['', ' the work, he went home.'],
    blanks: [
      {
        id: 0,
        correctAnswer: 'Having finished',
        options: ['Finished', 'To finish', 'Having finished', 'Finish'],
        hint: '提示：动作发生在主句动作“回家”之前，且是主动关系。',
        explanation: {
          rule: '现在分词的完成式 (Having done) 表示该动作发生在主句动作之前。这里“完成工作”发生在“回家”之前。',
          example: 'Having seen the film, I don\'t want to see it again.',
          commonMistake: '容易误选 Finished，但 Finished 通常表示被动或状态；To finish 表示目的。'
        }
      }
    ],
    difficulty: Difficulty.SENIOR,
    category: Category.NON_FINITE,
    tags: ['非谓语动词', '分词完成式']
  },
  {
    id: '4',
    sentenceParts: ['I don\'t know ', ' he will come or not.'],
    blanks: [
      {
        id: 0,
        correctAnswer: 'whether',
        options: ['if', 'whether', 'that', 'what'],
        hint: '提示：注意句尾的 "or not" 搭配。',
        explanation: {
          rule: 'whether...or not 是固定搭配，表示“是否”。虽然 if 也可以表示“是否”，但在与 or not 连用时，通常首选 whether。',
          example: 'I wonder whether it will rain or not.',
          commonMistake: 'that 引导确定的事实；what 在从句中需作成分。'
        }
      }
    ],
    difficulty: Difficulty.MIDDLE,
    category: Category.NOUN_CLAUSE,
    tags: ['宾语从句', 'whether/if']
  },
  {
    id: '5',
    sentenceParts: ['Weather ', ', we will go for a picnic.'],
    blanks: [
      {
        id: 0,
        correctAnswer: 'permitting',
        options: ['permits', 'permitted', 'permitting', 'to permit'],
        hint: '提示：这是一个独立主格结构，Weather 与 permit 是主动关系。',
        explanation: {
          rule: '独立主格结构。Weather 与 permit 是主动关系，且表示条件，使用现在分词 permitting。',
          example: 'Time permitting, I will visit you.',
          commonMistake: '误用谓语动词 permits，但此处没有连词，不能构成从句。'
        }
      }
    ],
    difficulty: Difficulty.SENIOR,
    category: Category.ABSOLUTE_CONSTRUCTION,
    tags: ['独立主格', '非谓语']
  },
  {
    id: '6',
    sentenceParts: ['This is the house ', ' I lived ten years ago.'],
    blanks: [
      {
        id: 0,
        correctAnswer: 'where',
        options: ['which', 'that', 'where', 'when'],
        hint: '提示：先行词是地点，且在从句中作状语。',
        explanation: {
          rule: 'where 引导定语从句，先行词是地点 (the house)，且在从句中作地点状语 (in the house)。',
          example: 'The school where I study is very beautiful.',
          commonMistake: '误选 which/that，它们在从句中只能作主语或宾语。'
        }
      }
    ],
    difficulty: Difficulty.MIDDLE,
    category: Category.RELATIVE_CLAUSE,
    tags: ['定语从句', '关系副词']
  }
];
