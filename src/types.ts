export interface Word {
  id: string;
  word: string;
  translation: string;
  phrase: string;
  phraseTranslation: string;
  sentence: string;
  sentenceTranslation: string;
}

export interface Lesson {
  groupIndex: number; // 1 to 11
  lessonIndex: number; // 1 to 5
  lessonId: string;
  title: string;
  words: Word[];
}

export interface EbbinghausItem {
  id: string; // lessonId (e.g. "g1-l1") or wordId (for archived intensive words)
  type: "lesson" | "custom_word";
  title: string; // e.g. "森林松软的朋友" or English word
  words: Word[]; // Associated vocabulary
  step: number; // 0: unlearned, 1: 1 day, 2: 2 days, 3: 4 days, 4: 7 days, 5: 15 days, 6: 30 days, 7: fully mastered
  lastReviewDate: string | null; // "YYYY-MM-DD"
  nextReviewDate: string | null; // "YYYY-MM-DD"
}

export interface IntensiveCard {
  id: string;
  word: string;
  translation: string;
  phrase: string;
  phraseTranslation: string;
  sentence: string;
  sentenceTranslation: string;
  streakDays: number; // 0 to 7 days
  lastCheckedDate: string | null; // "YYYY-MM-DD"
  isArchived: boolean; // if hit 7 days, becomes archived and integrated into standard Ebbinghaus
}

export interface LocalState {
  ebbinghausItems: EbbinghausItem[];
  intensiveCards: IntensiveCard[];
  isHolidayMode: boolean;
  simulatedDaysOffset: number; // offsets biological calendar to let users test Ebbinghaus scheduling immediately!
}
