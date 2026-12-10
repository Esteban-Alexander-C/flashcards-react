export interface Flashcard{
id: number;
//Union Types
category: 'JavaScript' |'React'| 'TypeScript';
question: string;
answer: string;
}