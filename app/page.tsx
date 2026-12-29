"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import lemonadeChapters from "./lemonade-chapters.json";
import { LemonadeWorksheet, type WorksheetKind } from "./lemonade-worksheet";
import { RansomVocabulary } from "./ransom-vocabulary";
import { RansomClassMaterial } from "./ransom-class-material";
import { RansomReading } from "./ransom-reading";
import { HonestMistakeReading } from "./honest-mistake-reading";
import { AfterTwentyYearsReading } from "./after-twenty-years-reading";
import { AfterTwentyYearsVocabulary } from "./after-twenty-years-vocabulary";
import { AfterTwentyYearsClassMaterial } from "./after-twenty-years-class-material";
import { CopAndAnthemReading } from "./cop-and-anthem-reading";
import { CopAndAnthemVocabulary } from "./cop-and-anthem-vocabulary";
import { CopAndAnthemClassMaterial } from "./cop-and-anthem-class-material";
import { GiftOfTheMagiReading } from "./gift-of-the-magi-reading";
import { GiftOfTheMagiVocabulary } from "./gift-of-the-magi-vocabulary";
import { GiftOfTheMagiClassMaterial } from "./gift-of-the-magi-class-material";
import { LiteratureVocabularyTest } from "./literature-vocabulary-test";
import { SeventhGradeMaterial, seventhGradeKinds, type SeventhGradeKind } from "./seventh-grade-material";

type Catalog = "Literature" | "TOEFL" | "SAT";
type Level = "Basic" | "Intermediate" | "Upper Intermediate" | "Advanced";
const novels = ["The Westing Game", "The Lemonade War"] as const;
const shortStories = ["Seventh Grade", "An Honest Mistake", "The Ransom of Red Chief", "After Twenty Years", "The Cop and the Anthem", "The Gift of the Magi"] as const;
const literatureTitles = [...novels, ...shortStories];
type LiteratureBook = (typeof literatureTitles)[number] | "Short Stories";

type Resource = {
  catalog: Catalog;
  subcategory: string;
  title: string;
  detail: string;
  meta: string;
  level?: Level;
  contentKey?: string;
  shortStoryMaterial?: "honest-mistake" | "cop-anthem" | "cop-anthem-class" | "cop-anthem-summary" | "cop-anthem-symbolism" | "cop-anthem-vocabulary" | "cop-anthem-vocabulary-test" | "gift-magi" | "gift-magi-class" | "gift-magi-irony" | "gift-magi-vocabulary" | "gift-magi-vocabulary-test" | "after-twenty" | "after-twenty-class" | "after-twenty-foreshadowing" | "after-twenty-irony" | "after-twenty-vocabulary" | "after-twenty-vocabulary-test" | "red-chief" | "red-chief-class" | "red-chief-irony" | "red-chief-vocabulary" | "red-chief-vocabulary-test";
  accent: string;
};

const subcategories: Record<Catalog, string[]> = {
  Literature: ["All", "Vocabulary", "Quiz", "Short Answer", "Essay", "Teacher Materials"],
  TOEFL: ["All", "Vocabulary", "Discussion Writing", "Email Writing", "Speaking", "Teacher Materials"],
  SAT: ["All", "Writing & Grammar", "Reading", "Teacher Materials"],
};

const resources: Resource[] = [
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 7 Vocabulary", detail: "Vocabulary list and vocabulary test together, with separate print buttons", meta: "List + test", contentKey: "Ch7 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Chapter 7 Quiz", detail: "Five-choice comprehension and literature questions about the will and paired heirs", meta: "10 questions", contentKey: "Ch7 Quiz", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 7 Short Answer", detail: "Numbered literal and inferential questions answered with Chapter 7 evidence", meta: "3 questions", contentKey: "Ch7 Short Answer", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 7 Essay", detail: "Numbered literary and discussion prompts about competition, identity, and clues", meta: "7 prompts", contentKey: "Ch7 Essay", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Westing Game · Chapter 7 Teacher Materials", detail: "Chapter 7 answer keys, sample answers, explanations, and teaching notes", meta: "Teacher only", contentKey: "Ch7 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 8 Vocabulary", detail: "Vocabulary list and vocabulary test together, with separate print buttons", meta: "List + test", contentKey: "Ch8 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Quiz", detail: "Five-choice comprehension and literature questions for each chapter", meta: "10 questions", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Short Answer", detail: "Literal and inferential questions answered with details from Chapter 8", meta: "3 questions", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Essay", detail: "Literary and discussion prompts about Chapter 8 characters, themes, and evidence", meta: "7 prompts", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Westing Game · Teacher Materials", detail: "Chapter 8 answer keys, explanations, model answers, and teaching notes", meta: "Teacher only", accent: "purple" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 9 Vocabulary", detail: "Vocabulary list and vocabulary test together, with separate print buttons", meta: "List + test", contentKey: "Ch9 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Chapter 9 Quiz", detail: "Five-choice comprehension and literature questions for Lost and Found", meta: "10 questions", contentKey: "Ch9 Quiz", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 9 Short Answer", detail: "Literal and inferential questions answered with evidence from Chapter 9", meta: "3 questions", contentKey: "Ch9 Short Answer", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 9 Essay", detail: "Literary and discussion prompts about secrecy, manipulation, and trust", meta: "7 prompts", contentKey: "Ch9 Essay", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 10 Vocabulary", detail: "Vocabulary list and vocabulary test together, with separate print buttons", meta: "List + test", contentKey: "Ch10 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 10 Class Material", detail: "The party's uneasy mood, hidden goals, and a discussion about trust", meta: "Student sheet + answer page", contentKey: "Ch10 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 10 Homework & Quiz", detail: "Five short-answer questions and a five-question quiz on one student page", meta: "Homework + quiz + answers", contentKey: "Ch10 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 11 Vocabulary", detail: "Vocabulary list and vocabulary test together, with separate print buttons", meta: "List + test", contentKey: "Ch11 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 11 Class Material", detail: "The conflict between sharing clues and protecting each team's advantage", meta: "Student sheet + answer page", contentKey: "Ch11 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 11 Homework & Quiz", detail: "Five short-answer questions and a five-question quiz on one student page", meta: "Homework + quiz + answers", contentKey: "Ch11 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 12 Vocabulary", detail: "Vocabulary list and vocabulary test together, with separate print buttons", meta: "List + test", contentKey: "Ch12 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 12 Class Material", detail: "The first explosion, its effect, and the difference between appearances and evidence", meta: "Student sheet + answer page", contentKey: "Ch12 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 12 Homework & Quiz", detail: "Five chapter questions and a short quiz, followed by a separate answer page", meta: "Student page + answer page", contentKey: "Ch12 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 13 Vocabulary", detail: "Vocabulary list and test together, with a print button for each", meta: "List + test", contentKey: "Ch13 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 13 Class Material", detail: "Suspense, personal pressures, and the difference between suspicion and proof", meta: "Student sheet + answer page", contentKey: "Ch13 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 13 Homework & Quiz", detail: "Five plot questions and a five-choice quiz, followed by an answer page", meta: "Student page + answer page", contentKey: "Ch13 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 14 Vocabulary", detail: "Vocabulary list and test together, with a print button for each", meta: "List + test", contentKey: "Ch14 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 14 Class Material", detail: "How repaired pairs use cooperation, pressure, kindness, and evidence", meta: "Student sheet + answer page", contentKey: "Ch14 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 14 Homework & Quiz", detail: "Five chapter questions and a five-choice quiz, followed by an answer page", meta: "Student page + answer page", contentKey: "Ch14 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 15 Vocabulary", detail: "Vocabulary list and test together, with a print button for each", meta: "List + test", contentKey: "Ch15 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 15 Class Material", detail: "How facts, observations, gossip, and inferences support different conclusions", meta: "Student sheet + teacher page", contentKey: "Ch15 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 15 Homework & Quiz", detail: "Five chapter questions and a five-choice quiz, followed by a teacher answer page", meta: "Student page + teacher page", contentKey: "Ch15 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 16 Vocabulary", detail: "Ten chapter words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch16 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 16 Class Material", detail: "A turning point: appearances, responsibility, and sisterly loyalty", meta: "Student sheet + answer page", contentKey: "Ch16 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 16 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + answer page", contentKey: "Ch16 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 17 Vocabulary", detail: "Ten chapter words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch17 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 17 Class Material", detail: "How one set of clues can produce several possible solutions", meta: "Student sheet + teacher page", contentKey: "Ch17 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 17 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch17 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 18 Vocabulary", detail: "Ten chapter words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch18 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 18 Class Material", detail: "Tracking a suspect: observation, privacy, and proof", meta: "Student sheet + teacher page", contentKey: "Ch18 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 18 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch18 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 19 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch19 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 19 Class Material", detail: "Family names, mistaken identity, and fair judgment", meta: "Student sheet + teacher page", contentKey: "Ch19 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 19 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch19 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 20 Vocabulary", detail: "Ten chapter words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch20 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 20 Class Material", detail: "Past choices, responsibility, and the difference between fact and inference", meta: "Student sheet + teacher page", contentKey: "Ch20 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 20 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch20 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 21 Vocabulary", detail: "Ten chapter words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch21 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 21 Class Material", detail: "The fourth bomb: evidence, false confession, loyalty, and responsibility", meta: "Student sheet + teacher page", contentKey: "Ch21 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 21 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch21 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 22 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch22 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 22 Class Material", detail: "Losers and winners: identity, family pressure, success, and evidence", meta: "Student sheet + teacher page", contentKey: "Ch22 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 22 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch22 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 23 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch23 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 23 Class Material", detail: "Strange answers: evidence, interpretation, accusation, and responsible uncertainty", meta: "Student sheet + teacher page", contentKey: "Ch23 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 23 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch23 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 24 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch24 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 24 Class Material", detail: "Wrong all wrong: missing clues, cooperation, accusation, and proof", meta: "Student sheet + teacher page", contentKey: "Ch24 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 24 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch24 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 25 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch25 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 25 Class Material", detail: "Westing's wake: identity clues, the queen's sacrifice, and testing a theory", meta: "Student sheet + teacher page", contentKey: "Ch25 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 25 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch25 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 26 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch26 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 26 Class Material", detail: "Turtle's trial: witness testimony, evidence, identity, and responsible judgment", meta: "Student sheet + teacher page", contentKey: "Ch26 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 26 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch26 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 27 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch27 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 27 Class Material", detail: "A happy Fourth: the final will, a burning mansion, identity, fairness, and new beginnings", meta: "Student sheet + teacher page", contentKey: "Ch27 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 27 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch27 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 28 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch28 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 28 Class Material", detail: "And Then: new paths, paying help forward, personal choice, and community change", meta: "Student sheet + teacher page", contentKey: "Ch28 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 28 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch28 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 29 Vocabulary", detail: "Ten chapter study words with English definitions, Korean meanings, and a printable test", meta: "List + test", contentKey: "Ch29 Vocabulary Pack", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 29 Class Material", detail: "Five Years Pass: a reunion, visible and private achievements, and how people change", meta: "Student sheet + teacher page", contentKey: "Ch29 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 29 Homework & Quiz", detail: "Five short answers and five five-choice questions, with explanations on a separate page", meta: "Student page + teacher page", contentKey: "Ch29 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Reading", title: "An Honest Mistake · Reading", detail: "Karie is one spelling test away from winning a dictionary.", meta: "Karen Meissner", contentKey: "An Honest Mistake Reading", accent: "blue", shortStoryMaterial: "honest-mistake" },
  { catalog: "Literature", subcategory: "Reading", title: "After Twenty Years · Reading", detail: "Bob keeps a twenty-year-old promise to meet his friend Jimmy in New York.", meta: "O. Henry", contentKey: "After Twenty Years Reading", accent: "coral", shortStoryMaterial: "after-twenty" },
  { catalog: "Literature", subcategory: "Class Material", title: "After Twenty Years · Class Material", detail: "Critical thinking, creative writing, and social issues.", meta: "Worksheet + answer key", contentKey: "After Twenty Years Class Material", accent: "gold", shortStoryMaterial: "after-twenty-class" },
  { catalog: "Literature", subcategory: "Class Material", title: "After Twenty Years · Foreshadowing", detail: "Learn what foreshadowing is, then hunt for the clues that point to Jimmy.", meta: "Student worksheet + teacher key", contentKey: "After Twenty Years Foreshadowing", accent: "blue", shortStoryMaterial: "after-twenty-foreshadowing" },
  { catalog: "Literature", subcategory: "Class Material", title: "After Twenty Years · Situational Irony", detail: "Compare the reunion Bob expects with what actually happens.", meta: "Student worksheet + teacher key", contentKey: "After Twenty Years Situational Irony", accent: "blue", shortStoryMaterial: "after-twenty-irony" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "After Twenty Years · Vocabulary", detail: "Ten story words, Korean meanings, English definitions, and sentence writing.", meta: "10 words + sentence practice", contentKey: "After Twenty Years Vocabulary", accent: "coral", shortStoryMaterial: "after-twenty-vocabulary" },
  { catalog: "Literature", subcategory: "Vocabulary Test", title: "After Twenty Years · Vocabulary Test", detail: "Write definitions and sentences, then explain what Bob does not realize about the policeman.", meta: "Printable student test", contentKey: "After Twenty Years Vocabulary Test", accent: "coral", shortStoryMaterial: "after-twenty-vocabulary-test" },
  { catalog: "Literature", subcategory: "Reading", title: "The Cop and the Anthem · Reading", detail: "Soapy, a homeless man, tries to get arrested so he can spend the winter in jail.", meta: "O. Henry", contentKey: "The Cop and the Anthem Reading", accent: "coral", shortStoryMaterial: "cop-anthem" },
  { catalog: "Literature", subcategory: "Class Material", title: "The Cop and the Anthem · Class Material", detail: "Critical thinking, creative writing, and social issues.", meta: "Worksheet + answer key", contentKey: "The Cop and the Anthem Class Material", accent: "gold", shortStoryMaterial: "cop-anthem-class" },
  { catalog: "Literature", subcategory: "Class Material", title: "The Cop and the Anthem · Summary Writing", detail: "Pick key events, combine similar ones, fill in Somebody-Wanted-But-So-Then, and write a summary.", meta: "Student worksheet + teacher key", contentKey: "The Cop and the Anthem Summary Writing", accent: "gold", shortStoryMaterial: "cop-anthem-summary" },
  { catalog: "Literature", subcategory: "Class Material", title: "The Cop and the Anthem · Symbolism", detail: "Learn what a symbol is, then explain what the leaf, the Island, and the anthem stand for.", meta: "Student worksheet + teacher key", contentKey: "The Cop and the Anthem Symbolism", accent: "blue", shortStoryMaterial: "cop-anthem-symbolism" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Cop and the Anthem · Vocabulary", detail: "Ten story words, Korean meanings, English definitions, and sentence writing.", meta: "10 words + sentence practice", contentKey: "The Cop and the Anthem Vocabulary", accent: "coral", shortStoryMaterial: "cop-anthem-vocabulary" },
  { catalog: "Literature", subcategory: "Vocabulary Test", title: "The Cop and the Anthem · Vocabulary Test", detail: "Write definitions and sentences, then explain the ironic ending.", meta: "Printable student test", contentKey: "The Cop and the Anthem Vocabulary Test", accent: "coral", shortStoryMaterial: "cop-anthem-vocabulary-test" },
  { catalog: "Literature", subcategory: "Reading", title: "The Gift of the Magi · Reading", detail: "Della and Jim each give up their greatest treasure to buy the other a Christmas present.", meta: "O. Henry", contentKey: "The Gift of the Magi Reading", accent: "green", shortStoryMaterial: "gift-magi" },
  { catalog: "Literature", subcategory: "Class Material", title: "The Gift of the Magi · Class Material", detail: "Critical thinking, creative writing, and social issues.", meta: "Worksheet + answer key", contentKey: "The Gift of the Magi Class Material", accent: "gold", shortStoryMaterial: "gift-magi-class" },
  { catalog: "Literature", subcategory: "Class Material", title: "The Gift of the Magi · Situational Irony", detail: "Compare the Christmas Della and Jim expect with what actually happens.", meta: "Student worksheet + teacher key", contentKey: "The Gift of the Magi Situational Irony", accent: "blue", shortStoryMaterial: "gift-magi-irony" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Gift of the Magi · Vocabulary", detail: "Ten story words, Korean meanings, English definitions, and sentence writing.", meta: "10 words + sentence practice", contentKey: "The Gift of the Magi Vocabulary", accent: "coral", shortStoryMaterial: "gift-magi-vocabulary" },
  { catalog: "Literature", subcategory: "Vocabulary Test", title: "The Gift of the Magi · Vocabulary Test", detail: "Write definitions and sentences, then explain why Della and Jim's gifts turn out to be useless.", meta: "Printable student test", contentKey: "The Gift of the Magi Vocabulary Test", accent: "coral", shortStoryMaterial: "gift-magi-vocabulary-test" },
  { catalog: "Literature", subcategory: "Reading", title: "The Ransom of Red Chief · Reading", detail: "Sam and Bill kidnap a boy who thinks the whole thing is a game.", meta: "O. Henry", contentKey: "The Ransom of Red Chief Reading", accent: "gold", shortStoryMaterial: "red-chief" },
  { catalog: "Literature", subcategory: "Class Material", title: "The Ransom of Red Chief · Class Material", detail: "Critical thinking, creative writing, and social issues.", meta: "Worksheet + answer key", contentKey: "The Ransom of Red Chief Class Material", accent: "gold", shortStoryMaterial: "red-chief-class" },
  { catalog: "Literature", subcategory: "Class Material", title: "The Ransom of Red Chief · Situational & Dramatic Irony", detail: "Compare who pays the ransom with who knows Johnny is behind Bill.", meta: "Student worksheet + teacher key", contentKey: "The Ransom of Red Chief Irony", accent: "blue", shortStoryMaterial: "red-chief-irony" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Ransom of Red Chief · Vocabulary", detail: "Ten story words, Korean meanings, English definitions, and sentence writing.", meta: "10 words + sentence practice", contentKey: "The Ransom of Red Chief Vocabulary", accent: "blue", shortStoryMaterial: "red-chief-vocabulary" },
  { catalog: "Literature", subcategory: "Vocabulary Test", title: "The Ransom of Red Chief · Vocabulary Test", detail: "Write definitions and sentences, then explain Mr. Dorset’s counter-proposition.", meta: "Printable student test", contentKey: "The Ransom of Red Chief Vocabulary Test", accent: "coral", shortStoryMaterial: "red-chief-vocabulary-test" },
  { catalog: "Literature", subcategory: "Reading", title: "Seventh Grade · Reading", detail: "Gary Soto’s short story, reading questions, and a private reading memo", meta: "Story + reading questions", contentKey: "Seventh Grade Reading", accent: "blue" },
  { catalog: "Literature", subcategory: "Exercises", title: "Seventh Grade · Exercises", detail: "Sixteen practice activities with separate question and answer views", meta: "문제 + 답지", contentKey: "Seventh Grade Exercises", accent: "gold" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "Seventh Grade · Vocabulary", detail: "Ten story words, Korean meanings, English definitions, and sentence writing", meta: "10 words + sentence practice", contentKey: "Seventh Grade Vocabulary", accent: "coral" },
  { catalog: "Literature", subcategory: "Vocabulary Test", title: "Seventh Grade · Vocabulary Test", detail: "Write definitions and sentences, then explain Victor’s bluff in French class.", meta: "Printable student test", contentKey: "Seventh Grade Vocabulary Test", accent: "coral" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 1 Class Material", detail: "Character analysis and comprehension questions about Evan and Jessie", meta: "Student class sheet", contentKey: "Lemonade Ch1 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 1 Homework", detail: "Comprehension questions and short writing from Evan's point of view", meta: "Student homework", contentKey: "Lemonade Ch1 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 1 Teacher Plan", detail: "Warm-up, reading questions, discussion, teaching focus, and plot", meta: "Teacher only", contentKey: "Lemonade Ch1 Teacher Plan", accent: "purple" },

  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 2 Class Material", detail: "Character chart, comprehension, discussion, and levelled writing", meta: "Student page + answer page", contentKey: "Lemonade Ch2 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 2 Homework", detail: "Original chapter questions, short writing, and three homework choices", meta: "Student page + answer page", contentKey: "Lemonade Ch2 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 2 Teacher Materials", detail: "Original plot, completed character chart, teaching notes, and answer support", meta: "Teacher resources", contentKey: "Lemonade Ch2 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 3 Class Material", detail: "Character chart, comprehension, discussion, and levelled writing", meta: "Student page + answer page", contentKey: "Lemonade Ch3 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 3 Homework", detail: "Original chapter questions, short writing, and three homework choices", meta: "Student page + answer page", contentKey: "Lemonade Ch3 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 3 Teacher Materials", detail: "Original plot, completed character chart, teaching notes, and answer support", meta: "Teacher resources", contentKey: "Lemonade Ch3 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 4 Class Material", detail: "Character chart, comprehension, discussion, and levelled writing", meta: "Student page + answer page", contentKey: "Lemonade Ch4 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 4 Homework", detail: "Original chapter questions, short writing, and three homework choices", meta: "Student page + answer page", contentKey: "Lemonade Ch4 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 4 Teacher Materials", detail: "Original plot, completed character chart, teaching notes, and answer support", meta: "Teacher resources", contentKey: "Lemonade Ch4 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 5 Class Material", detail: "Character chart, comprehension, discussion, and levelled writing", meta: "Student page + answer page", contentKey: "Lemonade Ch5 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 5 Homework", detail: "Original chapter questions, short writing, and three homework choices", meta: "Student page + answer page", contentKey: "Lemonade Ch5 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 5 Teacher Materials", detail: "Original plot, completed character chart, teaching notes, and answer support", meta: "Teacher resources", contentKey: "Lemonade Ch5 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 6 Class Material", detail: "Belonging, friendship, underselling, and value-added strategies", meta: "Student page + answer page", contentKey: "Lemonade Ch6 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 6 Homework", detail: "Chapter questions, short writing, and three homework choices", meta: "Student page + answer page", contentKey: "Lemonade Ch6 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 6 Teacher Materials", detail: "Plot support, teaching plan, completed chart, and suggested answers", meta: "Teacher resources", contentKey: "Lemonade Ch6 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 7 Class Material", detail: "Confidence, location, pricing, and responding to setbacks", meta: "Student page + answer page", contentKey: "Lemonade Ch7 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 7 Homework", detail: "Chapter questions, short writing, and three homework choices", meta: "Student page + answer page", contentKey: "Lemonade Ch7 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 7 Teacher Materials", detail: "Plot support, teaching plan, completed chart, and suggested answers", meta: "Teacher resources", contentKey: "Lemonade Ch7 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 8 Class Material", detail: "Going Global · Plot, friendship, and the decision to make the calls", meta: "Student page + answer page", contentKey: "Lemonade Ch8 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 8 Homework", detail: "Going Global · Plot retelling, the lock box, and three homework choices", meta: "Student page + answer page", contentKey: "Lemonade Ch8 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 8 Teacher Materials", detail: "Going Global · Plot summary, teaching sequence, and suggested answers", meta: "Teacher resources", contentKey: "Lemonade Ch8 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 9 Class Material", detail: "Negotiation · A missed shot, a private joke, and a truce that slips away", meta: "Student page + answer page", contentKey: "Lemonade Ch9 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 9 Homework", detail: "Negotiation · Retelling the offer and hearing two sides of a conversation", meta: "Student page + answer page", contentKey: "Lemonade Ch9 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 9 Teacher Materials", detail: "Negotiation · Plot, character clues, and a negotiation role-play", meta: "Teacher resources", contentKey: "Lemonade Ch9 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 10 Class Material", detail: "Malicious Mischief · Two shares, a narrow lead, and a choice in the garage", meta: "Student page + answer page", contentKey: "Lemonade Ch10 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 10 Homework", detail: "Malicious Mischief · Reconstructing a decision and writing a different ending", meta: "Student page + answer page", contentKey: "Lemonade Ch10 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 10 Teacher Materials", detail: "Malicious Mischief · Plot, money comparison, and a pause for empathy", meta: "Teacher resources", contentKey: "Lemonade Ch10 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 11 Class Material", detail: "A Total Loss · Customer complaints, clues at home, and Evan’s response", meta: "Student page + answer page", contentKey: "Lemonade Ch11 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 11 Homework", detail: "A Total Loss · A witness report, a private decision, and a fair remedy", meta: "Student page + answer page", contentKey: "Lemonade Ch11 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 11 Teacher Materials", detail: "A Total Loss · Plot, evidence chart, and two kinds of loss", meta: "Teacher resources", contentKey: "Lemonade Ch11 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 12 Class Material", detail: "Waiting Period · A crowded beach, two kinds of fun, and the ride home", meta: "Student page + answer page", contentKey: "Lemonade Ch12 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 12 Homework", detail: "Waiting Period · A changing mood, paired postcards, and a missing conversation", meta: "Student page + answer page", contentKey: "Lemonade Ch12 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 12 Teacher Materials", detail: "Waiting Period · Plot, point of view, and the meaning of waiting", meta: "Teacher resources", contentKey: "Lemonade Ch12 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 13 Class Material", detail: "Crisis Management · Basketball, an invitation, and a clue in Jack’s room", meta: "Student page + answer page", contentKey: "Lemonade Ch13 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 13 Homework", detail: "Crisis Management · A scene change, an incident report, and a careful question", meta: "Student page + answer page", contentKey: "Lemonade Ch13 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 13 Teacher Materials", detail: "Crisis Management · Plot, suspense, and the limits of evidence", meta: "Teacher resources", contentKey: "Lemonade Ch13 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Lemonade War · Chapter 14 Class Material", detail: "Reconciliation · The lock box, the fear behind the contest, and the final poster", meta: "Student page + answer page", contentKey: "Lemonade Ch14 Class Material", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Lemonade War · Chapter 14 Homework", detail: "Reconciliation · Two versions of the score, an apology, and a new partnership", meta: "Student page + answer page", contentKey: "Lemonade Ch14 Homework", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Lemonade War · Chapter 14 Teacher Materials", detail: "Reconciliation · Plot, the 89-cent difference, and how to read the closing pages", meta: "Teacher resources", contentKey: "Lemonade Ch14 Teacher Materials", accent: "purple" },

  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Basic", detail: "Essential academic words with simple definitions and Korean meanings", meta: "20 words", level: "Basic", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Intermediate", detail: "Academic words with definitions, Korean meanings, and guided practice", meta: "25 words", level: "Intermediate", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Upper Intermediate", detail: "Higher-level academic vocabulary with context and usage practice", meta: "25 words", level: "Upper Intermediate", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 1 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 1", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 2 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 2 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 2", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 3 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 3 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 3", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 4 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 4 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 4", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 5 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 5", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 6 · List, Questions & Answers", detail: "Thirty advanced words, a complete student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 6", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 7 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 7", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 8 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 8", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 9 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 9", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 10 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 10", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 11 · List, Questions & Answers", detail: "Thirty advanced words and phrases, five useful combinations, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 11", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 1–3", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 1-3", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 4–6", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 4-6", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 7–10", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 7-10", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking · Basic", detail: "Short personal questions with sentence frames and simple model answers", meta: "Guided practice", level: "Basic", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 1 – Environment", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Environment Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 2 – Learning Languages", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Learning Languages Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 3 – Technology", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Technology Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 4 – Multiculturalism", detail: "Two interview questions with student planning space and complete teacher clues", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Multiculturalism Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 5 – Preference Questions", detail: "Environment and technology preference questions together, with student clues and useful endings", meta: "Two questions · one student page", level: "Intermediate", contentKey: "TOEFL Speaking Preference Questions", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking · Upper Intermediate", detail: "Developed responses with examples and smooth transitions", meta: "Timed practice", level: "Upper Intermediate", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Upper Intermediate · Lesson 1 – Abstract Questions", detail: "A complete Question 3 response template, example answer, and separate teacher clues about dress codes and clothing freedom", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Upper Intermediate Abstract Lesson 1", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking · Advanced", detail: "Nuanced responses with precise language and flexible structure", meta: "Advanced practice", level: "Advanced", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Basic", detail: "Simple opinion paragraphs with sentence frames and guided organization", meta: "Guided writing", level: "Basic", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Agreement 1", detail: "Basic agreement practice using Topics 1–10 from Discussion and Practice, with a student structure and teacher sample essays", meta: "Student practice + teacher samples", level: "Basic", contentKey: "TOEFL Writing Agreement 1", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Intermediate", detail: "Clear positions with reasons, examples, and academic transitions", meta: "Paragraph practice", level: "Intermediate", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Class Note", detail: "A Tab 9 class note on connecting agreement, counterargument, evaluation, and practical solutions", meta: "Concept + process + models", level: "Intermediate", contentKey: "TOEFL Writing Incorporating", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Lesson 1: Work from Home", detail: "An intermediate Academic Discussion task with Template 1, separate student and teacher pages, idea clues, and a model response", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 1", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Lesson 2: Free Public Transportation", detail: "An intermediate Academic Discussion task about free buses and trains, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 2", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Lesson 3: Improving the Education System", detail: "An intermediate Academic Discussion task comparing teacher training and hiring more teachers, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 3", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Upper Intermediate", detail: "Developed academic discussion responses with logical support", meta: "Timed response", level: "Upper Intermediate", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 1 – University Spending", detail: "A student page, a separate sample-essay page, and a teacher page with clues, useful expressions, and the original Tab 6 essay", meta: "Student + samples + teacher", level: "Advanced", contentKey: "TOEFL Writing University Spending", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 2 – Animals in Zoos", detail: "A student page, a separate sample-essay page, and a teacher page with clues, useful expressions, and the original Tab 7 essays", meta: "Student + samples + teacher", level: "Advanced", contentKey: "TOEFL Writing Animals in Zoos", accent: "green" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "TOEFL Email Writing · Lesson 1 – Volunteer Club Invitation", detail: "A seven-minute email task with a step-by-step writing form, useful expressions, and Level 1 and Level 2 sample emails", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Email Writing Lesson 1", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "Recommendation – Lesson 1", detail: "A trip-recommendation email task with a student writing form, travel clues, and two sample emails", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Recommendation Lesson 1", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "Recommendation – Lesson 2", detail: "A restaurant-recommendation email task with a student writing form, useful clues, and Level 2 and Level 3 samples", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Recommendation Lesson 2", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Advanced", detail: "Nuanced arguments with precise vocabulary and sophisticated support", meta: "Advanced response", level: "Advanced", accent: "green" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Basic", detail: "Basic-level answer keys, model responses, lesson notes, and teaching tips", meta: "Teacher only", level: "Basic", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Intermediate", detail: "Intermediate answer keys, model responses, scoring notes, and lesson plans", meta: "Teacher only", level: "Intermediate", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Upper Intermediate", detail: "Upper-intermediate answer keys, models, scoring notes, and class plans", meta: "Teacher only", level: "Upper Intermediate", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Advanced", detail: "Advanced model responses, detailed explanations, rubrics, and lesson plans", meta: "Teacher only", level: "Advanced", accent: "purple" },

  { catalog: "SAT", subcategory: "Writing & Grammar", title: "SAT · Writing & Grammar", detail: "Practice with sentence boundaries, transitions, usage, and rhetorical skills", meta: "Practice set", accent: "coral" },
  { catalog: "SAT", subcategory: "Reading", title: "SAT · Reading", detail: "Short passages with comprehension, evidence, inference, and vocabulary questions", meta: "Reading set", accent: "blue" },
  { catalog: "SAT", subcategory: "Teacher Materials", title: "SAT · Teacher Materials", detail: "Answer keys, explanations, lesson notes, and printable materials", meta: "Teacher only", accent: "purple" },
];

const agreementLessonTopics = [
  {
    topic: "Should AI Be Allowed in Schools?",
    name: "Sarah",
    opinion: "I think AI should be allowed in schools because it can provide immediate feedback to students. For example, students can quickly identify and correct their mistakes while studying. As a result, they can improve more efficiently.",
    sample: "I agree with Sarah’s idea because AI can provide immediate feedback to students. To be specific, students can see and correct their mistakes while they are studying. For example, a student who has trouble with grammar can use AI to find an error and learn the correct form. As a result, students can improve more efficiently.",
  },
  {
    topic: "Should Students Receive Grades?",
    name: "Michael",
    opinion: "I believe students should receive grades because they help students understand their progress. For example, a low grade can show students which subjects need more attention. As a result, students can set goals and improve.",
    sample: "I agree with Michael’s idea because grades help students understand their progress. To explain, grades can show students which subjects they need to study more. For example, a low math grade may encourage a student to review difficult concepts or ask the teacher for help. For this reason, grades can help students set goals and improve.",
  },
  {
    topic: "Should Remote Work Continue?",
    name: "Emma",
    opinion: "I support remote work because it gives employees more flexibility. For example, workers can spend less time commuting and more time with their families. As a result, they may have a better work-life balance.",
    sample: "I agree with Emma’s idea because remote work gives employees more flexibility. To be specific, workers can save commuting time and manage their daily schedules more easily. For example, a parent who works from home may have more time to prepare dinner and care for their children. As a result, employees may have a better work-life balance.",
  },
  {
    topic: "Is Homework Beneficial?",
    name: "Daniel",
    opinion: "I think homework is beneficial because regular practice reinforces classroom learning. For example, students can review important concepts after school. As a result, they are more likely to remember what they have learned.",
    sample: "I agree with Daniel’s idea because homework gives students regular practice. To explain, reviewing a lesson at home helps students remember important concepts from class. For example, completing a few math problems after school can help students understand a new formula. As a result, students are more likely to remember what they have learned.",
  },
  {
    topic: "Should Schools Require Community Service?",
    name: "Olivia",
    opinion: "I believe community service should be required because it teaches responsibility. For example, students can volunteer at local organizations and learn to help others. As a result, they become more caring members of society.",
    sample: "I agree with Olivia’s idea because community service teaches students responsibility. To be specific, students learn to use their time and effort to support other people. For example, they can volunteer at a local food bank or help clean a neighborhood park. As a result, they can become more caring members of society.",
  },
  {
    topic: "Should Autonomous Public Transit Be Introduced?",
    name: "Ryan",
    opinion: "I support autonomous public transit because it can improve safety. For example, technology does not become tired or distracted while operating vehicles. As a result, public transportation could become safer.",
    sample: "I agree with Ryan’s idea because autonomous public transit can improve safety. To explain, technology does not become tired or distracted while operating a vehicle. For example, an autonomous bus can use sensors to notice obstacles and stop quickly. As a result, public transportation could become safer for passengers.",
  },
  {
    topic: "Should University Education Be Free?",
    name: "Sophia",
    opinion: "I think university education should be free because everyone deserves equal opportunities. For example, students from low-income families could continue their education without financial stress. As a result, more people could achieve their goals.",
    sample: "I agree with Sophia’s idea because everyone deserves an equal opportunity to attend university. To be specific, high tuition fees can prevent capable students from continuing their education. For example, students from low-income families could study without worrying about large loans. As a result, more people could achieve their academic and career goals.",
  },
  {
    topic: "Should Social Media Be Restricted for Teenagers?",
    name: "Ethan",
    opinion: "I believe social media can be beneficial because it helps people stay connected. For example, teenagers can communicate with friends and share ideas online. As a result, they can maintain important relationships.",
    sample: "I agree with Ethan’s idea because social media helps teenagers stay connected. To explain, online communication can help them maintain friendships when they cannot meet in person. For example, teenagers can share messages and ideas with friends who live far away. As a result, they can maintain important relationships.",
  },
  {
    topic: "Should Zoos Continue to Exist?",
    name: "Grace",
    opinion: "I support zoos because they help protect endangered animals. For example, some zoos participate in breeding programs to increase animal populations. As a result, certain species may avoid extinction.",
    sample: "I agree with Grace’s idea because zoos can help protect endangered animals. To be specific, well-managed zoos provide safe habitats and support breeding programs. For example, zoo experts can care for animals whose populations are very small in the wild. As a result, certain species may avoid extinction.",
  },
  {
    topic: "Should Governments Spend Money on Space Exploration?",
    name: "Chloe",
    opinion: "I think governments should spend money on space exploration because it can lead to important discoveries. For example, space research can create new technology that is useful in daily life. As a result, society can benefit from scientific progress.",
    sample: "I agree with Chloe’s idea because space exploration can lead to useful discoveries. To be specific, scientists develop new tools and technology while studying space. For example, space research has helped improve satellites used for weather forecasts and communication. As a result, investing in space exploration can benefit people’s daily lives.",
  },
];

const vocabulary = [
  ["stenography", "a system of writing rapidly by using special symbols", "속기술"],
  ["transcription", "a written copy of spoken words or another text", "필사본, 기록"],
  ["indispensable", "so important or useful that it cannot be replaced", "필수적인"],
  ["collusion", "secret cooperation for an illegal or dishonest purpose", "공모, 결탁"],
  ["corroborate", "to provide evidence that confirms a statement or theory", "입증하다, 확증하다"],
  ["reticent", "unwilling to reveal thoughts, feelings, or information", "말을 아끼는, 과묵한"],
  ["incriminate", "to make someone appear guilty of a crime or wrongdoing", "죄를 씌우다, 연루시키다"],
  ["clandestine", "kept secret because it is improper or unlawful", "은밀한, 비밀의"],
  ["subterfuge", "a deceptive strategy used to hide a true purpose", "속임수, 계략"],
  ["retribution", "punishment given in return for a wrong or harmful act", "응징, 보복"],
];

const toeflDay1Vocabulary = [
  ["abrupt", "갑작스러운"], ["adverse", "불리한, 해로운"], ["advocate", "옹호하다, 지지자"],
  ["amplify", "확대하다, 증폭시키다"], ["autonomous", "자율적인"], ["bolster", "강화하다, 북돋우다"],
  ["causal", "인과 관계의"], ["corroborate", "입증하다, 확증하다"], ["crucial", "결정적인, 매우 중요한"],
  ["cumulative", "누적되는"], ["deliberate", "신중한, 의도적인"], ["detrimental", "해로운"],
  ["discern", "식별하다, 알아차리다"], ["disseminate", "널리 퍼뜨리다"], ["dominant", "지배적인, 우세한"],
  ["explicit", "명백한, 명시적인"], ["facilitate", "촉진하다, 용이하게 하다"], ["formidable", "감당하기 어려운, 강력한"],
  ["inevitable", "불가피한"], ["innovative", "혁신적인"], ["integral", "필수적인, 완전한 일부를 이루는"],
  ["justify", "정당화하다"], ["legitimate", "정당한, 합법적인"], ["mandatory", "의무적인"],
  ["nuanced", "미묘한 차이가 있는"], ["objective", "객관적인, 목표"], ["prevalent", "널리 퍼진"],
  ["prospective", "장래의, 예상되는"], ["rigorous", "엄격한, 철저한"], ["synthesize", "종합하다"],
];

const toeflDay1Phrases = [
  ["adverse effects", "부정적인 영향"], ["advocate a policy", "정책을 옹호하다"],
  ["corroborate the evidence", "증거를 확증하다"], ["facilitate learning", "학습을 촉진하다"],
  ["rigorous analysis", "철저한 분석"],
];

const advancedDaySets = {
  2: {
    vocabulary: [
      ["ambiguous", "모호한"], ["arbitrary", "임의적인, 제멋대로의"], ["coherent", "일관성 있는"],
      ["compelling", "설득력 있는"], ["conventional", "전통적인, 관습적인"], ["discrepancy", "차이, 불일치"],
      ["empirical", "경험적, 실증적인"], ["enhance", "향상시키다"], ["exacerbate", "악화시키다"],
      ["feasible", "실행 가능한"], ["fluctuate", "변동하다"], ["hypothesis", "가설"], ["inherent", "내재된, 타고난"],
      ["intrinsic", "본질적인, 내재적인"], ["marginal", "미미한, 주변적인"], ["mitigate", "완화하다"],
      ["paradigm", "전형, 사고의 틀"], ["persistent", "지속적인"], ["plausible", "그럴듯한, 타당한"],
      ["preliminary", "예비의, 초기의"], ["profound", "깊은, 심오한"], ["prominent", "두드러진, 저명한"],
      ["radical", "급진적인, 근본적인"], ["refine", "개선하다, 정제하다"], ["resilient", "회복력 있는"],
      ["scrutinize", "면밀히 조사하다"], ["subsequent", "그 이후의"], ["substantial", "상당한, 중요한"],
      ["valid", "타당한, 유효한"], ["viable", "실행 가능한, 생존 가능한"],
    ],
    phrases: [["empirical evidence", "실증적 증거"], ["mitigate the impact", "영향을 완화하다"], ["a plausible explanation", "그럴듯한 설명"], ["scrutinize the data", "자료를 면밀히 조사하다"], ["subsequent research", "이후의 연구"]],
  },
  3: {
    vocabulary: [
      ["accumulate", "축적하다"], ["adjacent", "인접한"], ["allocate", "할당하다"], ["analogous", "유사한, 비슷한"],
      ["ascertain", "확인하다, 알아내다"], ["coherent", "일관성 있는"], ["coincide", "동시에 일어나다, 일치하다"],
      ["collapse", "붕괴하다"], ["commence", "시작하다"], ["compensate", "보상하다"], ["constrain", "제한하다"],
      ["contradict", "모순되다"], ["conventional", "전통적인, 관습적인"], ["decline", "감소하다"],
      ["derive", "얻다, 유래하다"], ["detect", "감지하다, 발견하다"], ["deviate", "벗어나다"],
      ["encounter", "마주치다, 접하다"], ["exert", "행사하다, 가하다"], ["fluctuate", "변동하다"],
      ["imply", "암시하다"], ["impose", "부과하다, 강요하다"], ["incorporate", "포함하다, 통합하다"],
      ["indicate", "나타내다, 보여주다"], ["infer", "추론하다"], ["intervene", "개입하다"],
      ["manipulate", "조작하다"], ["modify", "수정하다, 변경하다"], ["negligible", "무시할 만한"], ["obtain", "얻다"],
    ],
    phrases: [["accumulate evidence", "증거를 축적하다"], ["allocate resources", "자원을 할당하다"], ["contradict a theory", "이론과 모순되다"], ["exert influence", "영향력을 행사하다"], ["infer meaning", "의미를 추론하다"]],
  },
  4: {
    vocabulary: [
      ["abolish", "폐지하다"], ["abstract", "추상적인"], ["abundant", "풍부한"], ["accommodate", "수용하다, 맞추다"],
      ["aggregate", "합계, 집합체"], ["amend", "수정하다"], ["anticipate", "예상하다"], ["apparent", "명백한, 분명한"],
      ["bias", "편견, 편향"], ["clarify", "명확히 하다"], ["comparable", "비교할 만한"], ["complement", "보완하다"],
      ["comprehensive", "포괄적인"], ["conceive", "생각해 내다"], ["consensus", "합의"], ["contradict", "모순되다"],
      ["controversy", "논란"], ["criterion", "기준"], ["deduct", "빼다, 공제하다"], ["deteriorate", "악화되다"],
      ["dimension", "측면, 차원"], ["displace", "대체하다, 이동시키다"], ["diverse", "다양한"], ["eliminate", "제거하다"],
      ["equivalent", "동등한"], ["exceed", "초과하다"], ["exploit", "활용하다, 착취하다"], ["fundamental", "근본적인"],
      ["generate", "발생시키다, 만들어 내다"], ["hierarchy", "계층, 위계"],
    ],
    phrases: [["abolish a system", "제도를 폐지하다"], ["apparent reason", "명백한 이유"], ["reach a consensus", "합의에 도달하다"], ["exceed expectations", "기대를 초과하다"], ["fundamental principle", "근본 원칙"]],
  },
} as const;

const toeflDay5Vocabulary = [
  ["adapt", "적응하다"], ["adjacent", "인접한"], ["allocate", "할당하다"], ["alter", "바꾸다, 변경하다"],
  ["analyze", "분석하다"], ["apparent", "명백한, 분명한"], ["approximate", "대략적인"], ["assess", "평가하다"],
  ["attribute", "원인으로 여기다"], ["beneficial", "유익한"], ["capacity", "능력, 수용력"], ["cease", "중단되다, 멈추다"],
  ["circumstance", "상황"], ["coincide", "동시에 일어나다, 일치하다"], ["compensate", "보상하다"],
  ["component", "구성 요소"], ["considerable", "상당한"], ["consist", "구성되다"], ["constant", "지속적인, 끊임없는"],
  ["contribute", "기여하다"], ["conventional", "전통적인, 관습적인"], ["derive", "얻다, 유래하다"],
  ["detect", "감지하다, 발견하다"], ["diminish", "줄어들다, 약화시키다"], ["distinguish", "구별하다"],
  ["emerge", "나타나다"], ["enhance", "향상시키다"], ["establish", "설립하다, 확립하다"],
  ["estimate", "추정하다"], ["evaluate", "평가하다"],
];

const toeflDay5Phrases = [
  ["adapt to change", "변화에 적응하다"], ["allocate resources", "자원을 할당하다"],
  ["assess the impact", "영향을 평가하다"], ["contribute to development", "발전에 기여하다"],
  ["establish a connection", "관련성을 확립하다"],
];

const toeflDay6Vocabulary = [
  ["abate", "약해지다, 감소하다"], ["anomalous", "이례적인, 변칙적인"], ["articulate", "명확히 표현하다"],
  ["circumvent", "우회하다, 피하다"], ["compatible", "양립할 수 있는"], ["contingent", "~에 달려 있는, 조건부의"],
  ["converge", "한곳으로 모이다, 수렴하다"], ["credible", "신뢰할 수 있는"], ["delineate", "상세히 설명하다, 윤곽을 그리다"],
  ["diminish", "감소시키다, 줄어들다"], ["discrete", "별개의, 분리된"], ["distort", "왜곡하다"],
  ["elucidate", "명확히 설명하다"], ["encompass", "포함하다, 아우르다"], ["foster", "촉진하다, 육성하다"],
  ["impartial", "공정한, 편견 없는"], ["impede", "방해하다, 지연시키다"], ["invoke", "언급하다, 적용하다"],
  ["latent", "잠재된, 숨어 있는"], ["obsolete", "더 이상 사용되지 않는, 구식의"], ["pervasive", "널리 퍼져 있는"],
  ["reconcile", "조화시키다, 화해시키다"], ["redundant", "불필요한, 중복되는"], ["salient", "가장 두드러진, 중요한"],
  ["skeptical", "회의적인, 의심하는"], ["sporadic", "간헐적인, 산발적인"], ["stringent", "엄격한, 까다로운"],
  ["tentative", "잠정적인, 확실하지 않은"], ["undermine", "약화시키다, 훼손하다"], ["validate", "입증하다, 타당성을 확인하다"],
];

const toeflDay6Phrases = [
  ["articulate an idea", "생각을 명확히 표현하다"],
  ["foster development", "발전을 촉진하다"],
  ["impede progress", "진전을 방해하다"],
  ["a pervasive influence", "널리 퍼진 영향"],
  ["validate the results", "결과의 타당성을 확인하다"],
];

const toeflDay7Vocabulary = [
  ["acquiesce", "마지못해 동의하다, 묵인하다"], ["augment", "증가시키다, 증대하다"],
  ["coalesce", "합쳐지다, 하나가 되다"], ["concede", "인정하다, 양보하다"],
  ["concurrent", "동시에 일어나는"], ["confer", "상의하다, 부여하다"],
  ["conspicuous", "눈에 잘 띄는"], ["constitute", "구성하다, ~에 해당하다"],
  ["deplete", "고갈시키다"], ["diffuse", "퍼뜨리다, 확산시키다"],
  ["dissent", "반대하다, 의견 차이"], ["elicit", "이끌어 내다"],
  ["enduring", "오래 지속되는"], ["entail", "수반하다, 필요로 하다"],
  ["equivocal", "애매한, 명확하지 않은"], ["formulate", "만들어 내다, 공식화하다"],
  ["impetus", "자극, 추진력"], ["inhibit", "억제하다, 방해하다"],
  ["innate", "타고난, 선천적인"], ["integrity", "진실성, 완전성"],
  ["mediate", "중재하다"], ["perpetuate", "지속시키다"],
  ["pertinent", "관련 있는, 적절한"], ["predominant", "지배적인, 가장 두드러진"],
  ["reciprocal", "상호 간의"], ["replenish", "보충하다, 다시 채우다"],
  ["subordinate", "하위의, 종속된"], ["transient", "일시적인, 단기 체류의"],
  ["ubiquitous", "어디에나 있는"], ["unprecedented", "전례 없는"],
];

const toeflDay7Phrases = [
  ["augment capacity", "능력을 증대하다"],
  ["elicit a response", "반응을 이끌어 내다"],
  ["inhibit growth", "성장을 억제하다"],
  ["pertinent evidence", "관련 있는 증거"],
  ["unprecedented change", "전례 없는 변화"],
];

const toeflDay8Vocabulary = [
  ["communal", "공동의, 공동체의"], ["exacerbate", "악화시키다"], ["prolonged", "장기간의, 오래 지속되는"],
  ["pollination", "수분 (꽃가루받이)"], ["epidemic", "유행병, 급속한 확산"], ["infectious", "전염성의"],
  ["catalyst", "촉매, 변화의 계기"], ["profound", "깊은, 심오한"], ["intuition", "직관"],
  ["divert", "방향을 바꾸다, 전환하다"], ["linear", "직선의, 선형적인"], ["vertical", "수직의"],
  ["wear away", "닳아 없어지다, 침식되다"], ["erode", "침식하다, 약화시키다"], ["conservation", "보존, 보호"],
  ["postulate", "가정하다, 이론으로 제시하다"], ["surrender", "포기하다, 항복하다"], ["alternative", "대안, 대체 가능한"],
  ["forgo", "포기하다, 삼가다"], ["trade-off", "절충, 상충 관계"], ["sacrifice", "희생하다, 희생"],
  ["figure out", "이해하다, 해결하다"], ["traffic congestion", "교통 혼잡"], ["obstacle", "장애물"],
  ["radiate", "방출하다, 퍼져 나가다"], ["authority", "권위, 당국"], ["liberty", "자유"],
  ["textile", "직물, 섬유"], ["altitude", "고도"], ["humidity", "습도"],
];

const toeflDay8Phrases = [
  ["exacerbate a problem", "문제를 악화시키다"],
  ["a profound effect", "깊은 영향"],
  ["environmental conservation", "환경 보존"],
  ["a viable alternative", "실행 가능한 대안"],
  ["overcome an obstacle", "장애물을 극복하다"],
];

const toeflDay9Vocabulary = [
  ["humanism", "인문주의, 인간 중심주의"], ["decipher", "해독하다, 의미를 알아내다"], ["acquisition", "습득, 획득"],
  ["babble", "옹알이하다; 알아듣기 어렵게 말하다"], ["predisposition", "성향, 소인"], ["folklore", "민간 설화, 민속 문화"],
  ["ethnic", "민족의, 종족의"], ["heritage", "유산, 전통"], ["replicate", "복제하다, 재현하다"],
  ["bold", "대담한, 선명한"], ["collective", "집단의, 공동의"], ["notion", "개념, 생각"],
  ["norm", "규범, 일반적인 기준"], ["inherently", "본질적으로"], ["alignment", "조정, 일치, 정렬"],
  ["discrepancy", "불일치, 차이"], ["pivotal", "중추적인, 매우 중요한"], ["assess", "평가하다"],
  ["utility", "유용성, 효용"], ["budget", "예산"], ["intermittent", "간헐적인"],
  ["volatile", "변동이 심한, 불안정한"], ["residue", "잔여물, 잔류물"], ["disposal", "처리, 폐기"],
  ["hail", "우박"], ["updraft", "상승 기류"], ["droplet", "작은 물방울"],
  ["remnant", "잔해, 남은 부분"], ["fundamental", "근본적인, 필수적인"], ["genetic modification", "유전자 변형"],
];

const toeflDay9Phrases = [
  ["cultural heritage", "문화유산"], ["replicate the results", "결과를 재현하다"],
  ["a pivotal role", "중추적인 역할"], ["assess the utility", "유용성을 평가하다"],
  ["genetic modification", "유전자 변형"],
];

const toeflDay10Vocabulary = [
  ["virtually", "사실상, 거의"], ["medium", "매체, 수단; 중간의"], ["delineate", "상세히 설명하다, 윤곽을 나타내다"],
  ["tangible", "유형의, 명백한"], ["artifact", "인공물, 유물"], ["frequency", "빈도; 주파수"],
  ["wavelength", "파장"], ["celestial", "천체의, 하늘의"], ["compress", "압축하다"],
  ["complement", "보완하다; 보완물"], ["generalizability", "일반화 가능성"], ["consumption", "소비, 소모"],
  ["demolition", "철거, 파괴"], ["cognitive", "인지의, 인지적인"], ["extraterrestrial", "외계의; 외계 생명체"],
  ["demographics", "인구 통계, 인구 특성"], ["phenomenon", "현상"], ["suppression", "억제, 진압"],
  ["entitle", "자격을 주다, 권리를 부여하다"], ["foster", "촉진하다, 육성하다"], ["abuse", "남용하다; 학대하다"],
  ["discrimination", "차별; 구별"], ["uphold", "지지하다, 유지하다"], ["vibrant", "활기찬, 생동감 있는"],
  ["sustainability", "지속 가능성"], ["pesticide", "살충제, 농약"], ["yield", "산출하다; 생산량"],
  ["chronic", "만성적인, 장기간 지속되는"], ["flourish", "번성하다, 잘 자라다"], ["rationality", "합리성"],
];

const toeflDay10Phrases = [
  ["a tangible benefit", "명백한 이점"], ["cognitive development", "인지 발달"],
  ["uphold a principle", "원칙을 지키다"], ["environmental sustainability", "환경적 지속 가능성"],
  ["increase crop yield", "작물 생산량을 늘리다"],
];

const toeflDay11Vocabulary = [
  ["sophisticated", "정교한, 세련된"], ["nocturnal", "야행성의, 밤에 활동하는"], ["exceptional", "뛰어난, 예외적인"],
  ["swiftly", "신속하게, 빠르게"], ["mechanism", "기제, 작동 원리"], ["secrete", "분비하다"],
  ["bloodstream", "혈류"], ["surge", "급증하다; 급증"], ["enrollment certification", "재학 증명서, 등록 증명서"],
  ["registrar", "학적 담당자, 등록 담당관"], ["appliance", "가전제품, 기기"], ["retail outlet", "소매점, 판매점"],
  ["amenity", "편의 시설"], ["pleasant", "쾌적한, 기분 좋은"], ["commitment", "약속, 헌신"],
  ["alternative", "대안; 대체 가능한"], ["thorough", "철저한, 면밀한"], ["windowsill", "창턱"],
  ["outstanding balance", "미지불 잔액"], ["installation", "설치"], ["designated", "지정된"],
  ["possession", "소유, 소지품"], ["destination", "목적지"], ["be on hand", "준비되어 있다, 가까이에 있다"],
  ["headquarters", "본사, 본부"], ["representative", "대표자, 담당자"], ["cozy", "아늑한"],
  ["inspection", "점검, 검사"], ["exclusive", "독점적인, 전용의"], ["receptionist", "접수 담당자"],
];

const toeflDay11Phrases = [
  ["a sophisticated mechanism", "정교한 작동 원리"], ["enter the bloodstream", "혈류로 들어가다"],
  ["an outstanding balance", "미지불 잔액"], ["a designated area", "지정된 구역"],
  ["conduct an inspection", "점검을 실시하다"],
];

const reviewTests = {
  "1-3": {
    partA: [["abrupt", "갑작스러운"], ["adverse", "불리한, 해로운"], ["advocate", "옹호하다; 옹호자"], ["amplify", "증폭시키다"], ["autonomous", "자율적인"], ["ambiguous", "모호한"], ["compelling", "설득력 있는"], ["empirical", "경험적, 실증적인"], ["accumulate", "축적하다"], ["allocate", "할당하다"]],
    partB: [["강화하다, 북돋우다", "bolster"], ["인과 관계의", "causal"], ["확증하다, 뒷받침하다", "corroborate"], ["결정적인, 매우 중요한", "crucial"], ["불일치, 차이", "discrepancy"], ["실행 가능한", "feasible"], ["완화하다", "mitigate"], ["회복력 있는", "resilient"], ["유사한, 비슷한", "analogous"], ["확인하다, 알아내다", "ascertain"]],
    bank: ["adjacent", "coherent", "coincide", "collapse", "constrain", "derive", "detect", "encounter", "exacerbate", "exert", "fluctuate", "hypothesis", "inherent", "plausible", "scrutinize"],
    blanks: [["A strong academic essay should present a __________ argument from beginning to end.", "coherent"], ["A shortage of clean water may __________ existing health problems.", "exacerbate"], ["Temperatures can __________ greatly between day and night in the desert.", "fluctuate"], ["The researchers developed a __________ before collecting the data.", "hypothesis"], ["Editors must __________ every source before publishing the report.", "scrutinize"], ["The laboratory is located in a building __________ to the library.", "adjacent"], ["The two historical events happened to __________ in the same year.", "coincide"], ["Limited funding may __________ the scope of the research project.", "constrain"], ["Many English words __________ from Latin or Greek roots.", "derive"], ["The instrument can __________ very small changes in air pressure.", "detect"]],
  },
  "4-6": {
    partA: [["abolish", "폐지하다"], ["abstract", "추상적인"], ["abundant", "풍부한"], ["accommodate", "수용하다, 맞추다"], ["aggregate", "합계, 집합체"], ["articulate", "명확히 표현하다"], ["converge", "한곳으로 모이다, 수렴하다"], ["delineate", "상세히 설명하다"], ["elucidate", "명확히 설명하다"], ["pervasive", "널리 퍼져 있는"]],
    partB: [["수정하다", "amend"], ["예상하다", "anticipate"], ["명백한, 분명한", "apparent"], ["편견, 편향", "bias"], ["비교할 만한", "comparable"], ["보완하다", "complement"], ["고갈시키다", "deplete"], ["방해하다, 지연시키다", "impede"], ["잠재된, 숨어 있는", "latent"], ["타당성을 확인하다", "validate"]],
    bank: ["clarify", "comprehensive", "conceive", "consensus", "deteriorate", "dimension", "displace", "encompass", "foster", "impartial", "invoke", "obsolete", "reconcile", "salient", "stringent"],
    blanks: [["The professor asked the student to __________ the main point of the essay.", "clarify"], ["The report provides a __________ analysis of the national education system.", "comprehensive"], ["The committee finally reached a __________ after several hours of discussion.", "consensus"], ["Road conditions may __________ rapidly during a severe winter storm.", "deteriorate"], ["The new highway could __________ hundreds of local residents.", "displace"], ["The course will __________ history, economics, and political science.", "encompass"], ["Good teachers __________ curiosity by encouraging students to ask questions.", "foster"], ["A judge must remain __________ when evaluating the evidence.", "impartial"], ["Many older devices became __________ after digital technology was introduced.", "obsolete"], ["Scientists tried to __________ the conflicting results of the two studies.", "reconcile"]],
  },
  "7-10": {
    partA: [["acquiesce", "마지못해 동의하다"], ["augment", "증가시키다"], ["coalesce", "합쳐지다"], ["conspicuous", "눈에 잘 띄는"], ["communal", "공동의, 공동체의"], ["exacerbate", "악화시키다"], ["humanism", "인문주의"], ["decipher", "해독하다"], ["virtually", "사실상, 거의"], ["tangible", "유형의, 명백한"]],
    partB: [["고갈시키다", "deplete"], ["반대하다; 의견 차이", "dissent"], ["이끌어 내다", "elicit"], ["오래 지속되는", "enduring"], ["촉매, 변화의 계기", "catalyst"], ["직관", "intuition"], ["민간 설화", "folklore"], ["일반화 가능성", "generalizability"], ["철거, 파괴", "demolition"], ["지속 가능성", "sustainability"]],
    bank: ["alternative", "assess", "celestial", "chronic", "compress", "discrepancy", "flourish", "frequency", "pesticide", "pivotal", "replicate", "residue", "suppression", "uphold", "wavelength"],
    blanks: [["Researchers attempted to __________ the original experiment under identical conditions.", "replicate"], ["Teachers use several methods to __________ students’ progress.", "assess"], ["The discovery played a __________ role in the development of modern medicine.", "pivotal"], ["There was a serious __________ between the two sets of financial records.", "discrepancy"], ["Computer systems can __________ digital files to reduce the storage space required.", "compress"], ["A radio receiver must be tuned to the correct __________.", "frequency"], ["The constitution requires courts to __________ the rights of all citizens.", "uphold"], ["Some agricultural chemicals leave a harmful __________ in the soil.", "residue"], ["The patient suffers from __________ pain that has continued for several years.", "chronic"], ["Small businesses began to __________ after the local economy recovered.", "flourish"]],
  },
} as const;

const printDataKeys = ["printDay5", "printSpeaking", "printEmailWriting", "printDiscussionWriting", "printLiteratureVocab", "printChapter16", "printLemonade", "printChapter13", "printSeventhGrade"] as const;

type PrintDataKey = typeof printDataKeys[number];
type PrintSetting = { key: PrintDataKey; value: string };

function applyPrintSetting(body: HTMLElement, setting?: PrintSetting) {
  printDataKeys.forEach((key) => delete body.dataset[key]);
  if (setting) body.dataset[setting.key] = setting.value;
}

function showPrintPageFallback(printUrl: string) {
  const existingFallback = document.getElementById("print-page-fallback");
  if (existingFallback instanceof HTMLAnchorElement) {
    existingFallback.href = printUrl;
    return;
  }

  const fallback = document.createElement("a");
  fallback.id = "print-page-fallback";
  fallback.href = printUrl;
  fallback.target = "_blank";
  fallback.rel = "noreferrer";
  fallback.textContent = "Open print page";
  fallback.setAttribute("role", "status");
  Object.assign(fallback.style, {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    zIndex: "9999",
    padding: "13px 18px",
    borderRadius: "999px",
    background: "#173f67",
    color: "#ffffff",
    fontWeight: "800",
    textDecoration: "none",
    boxShadow: "0 10px 28px rgba(23, 63, 103, 0.28)",
  });
  document.body.appendChild(fallback);
}

function printCurrentPage(setting?: PrintSetting) {
  const body = document.body;

  if (window.self !== window.top) {
    const printUrl = new URL(window.location.href);
    const selectedResource = document.querySelector<HTMLElement>("main")?.dataset.selectedResource;
    printUrl.searchParams.set("print", "1");
    if (selectedResource) printUrl.searchParams.set("resource", selectedResource);
    if (setting) {
      printUrl.searchParams.set("printKey", setting.key);
      printUrl.searchParams.set("printValue", setting.value);
    } else {
      printUrl.searchParams.delete("printKey");
      printUrl.searchParams.delete("printValue");
    }
    printUrl.hash = "selected-material";

    let printWindow: Window | null = null;
    try {
      printWindow = window.open(printUrl.toString(), "_blank");
    } catch {
      // A sandboxed side pane can block popup creation.
    }
    if (printWindow) {
      printWindow.opener = null;
      printWindow.focus();
      return;
    }
    showPrintPageFallback(printUrl.toString());
    return;
  }

  applyPrintSetting(body, setting);

  const cleanUp = () => printDataKeys.forEach((key) => delete body.dataset[key]);
  window.addEventListener("afterprint", cleanUp, { once: true });

  // Keep the print call inside the original click event. Safari may block a
  // print dialog when it is delayed through animation frames.
  window.focus();
  window.print();
}

function printDay5(section: "list" | "test" | "test1" | "test2" | "answers") {
  printCurrentPage({ key: "printDay5", value: section });
}

function VocabularyTestPrintButtons() {
  return (
    <div className="test-print-buttons" aria-label="Print vocabulary tests separately">
      <button onClick={() => printDay5("test1")}>Print Test 1 (A–C)</button>
      <button onClick={() => printDay5("test2")}>Print Test 2 (D–F)</button>
    </div>
  );
}

function printLiteratureVocabulary(section: "list" | "test") {
  printCurrentPage({ key: "printLiteratureVocab", value: section });
}

function printSpeaking(section: "student" | "teacher") {
  printCurrentPage({ key: "printSpeaking", value: section });
}

function printEmailWriting(section: "student" | "teacher") {
  printCurrentPage({ key: "printEmailWriting", value: section });
}

function printDiscussionWriting(section: "student" | "samples" | "teacher") {
  printCurrentPage({ key: "printDiscussionWriting", value: section });
}

function ToeflDay1Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 1</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>
      <p className="instructions">Study the thirty advanced academic words and five common TOEFL phrases.</p>
      <div className="toefl-vocab-grid" aria-label="TOEFL Day 1 vocabulary list">
        {toeflDay1Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay1Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

const advancedDayTests = {
  2: {
    partA: ["ambiguous", "compelling", "discrepancy", "empirical", "feasible", "hypothesis", "inherent", "plausible", "scrutinize"],
    partAAnswers: ["모호한", "설득력 있는", "차이, 불일치", "경험적, 실증적인", "실행 가능한", "가설", "내재된, 타고난", "그럴듯한, 타당한", "면밀히 조사하다"],
    partB: ["임의적인, 제멋대로의", "일관성 있는", "악화시키다", "변동하다", "본질적인, 내재적인", "완화하다", "지속적인", "회복력 있는", "실행 가능한, 생존 가능한"],
    partBAnswers: ["arbitrary", "coherent", "exacerbate", "fluctuate", "intrinsic", "mitigate", "persistent", "resilient", "viable"],
    partC: ["to make something better or more effective", "based on reason or evidence; acceptable or correct", "coming after something else in time or order", "large or important enough to have an effect", "a model or pattern of thinking about something"],
    partCAnswers: ["enhance", "valid", "subsequent", "substantial", "paradigm"],
    bank: "conventional / marginal / preliminary / prominent / refine / radical / intrinsic / coherent / substantial / empirical",
    partD: ["The student revised the essay several times to __________ his argument.", "The professor gave a __________ explanation that was easy to follow.", "The study is still in the __________ stage, so more research is needed.", "The new law caused a __________ change in the education system.", "Reading books is a more __________ way of studying than using only short videos.", "The scientist became a __________ figure in the field of climate research."],
    partDAnswers: ["refine", "coherent", "preliminary", "radical", "conventional", "prominent"],
    sentenceWords: ["mitigate", "profound"],
    phraseKorean: ["empirical evidence", "mitigate the impact"],
    phraseKoreanAnswers: ["실증적 증거", "영향을 완화하다"],
    phraseEnglish: ["그럴듯한 설명", "자료를 면밀히 조사하다", "이후의 연구"],
    phraseEnglishAnswers: ["a plausible explanation", "scrutinize the data", "subsequent research"],
  },
  3: {
    partA: ["accumulate", "adjacent", "allocate", "analogous", "ascertain", "coincide", "collapse", "commence", "constrain"],
    partAAnswers: ["축적하다", "인접한", "할당하다", "유사한, 비슷한", "확인하다, 알아내다", "동시에 일어나다, 일치하다", "붕괴하다", "시작하다", "제한하다"],
    partB: ["보상하다", "모순되다", "전통적인, 관습적인", "감소하다", "얻다, 유래하다", "감지하다, 발견하다", "벗어나다", "마주치다, 접하다", "행사하다, 가하다"],
    partBAnswers: ["compensate", "contradict", "conventional", "decline", "derive", "detect", "deviate", "encounter", "exert"],
    partC: ["to change often, especially from one level or amount to another", "to suggest something without saying it directly", "to force someone to accept a rule, tax, or burden", "to include something as part of a larger whole", "to form an opinion based on evidence or reasoning"],
    partCAnswers: ["fluctuate", "imply", "impose", "incorporate", "infer"],
    bank: "accumulate / allocate / contradict / infer / modify / obtain / intervene / manipulate / negligible / indicate",
    partD: ["Scientists continued to __________ evidence over many years.", "The government must __________ resources carefully during a crisis.", "The new data seems to __________ the earlier theory.", "Students can __________ meaning from context when they do not know a word.", "The difference was so small that it was almost __________.", "The researchers had to __________ the procedure after discovering an error."],
    partDAnswers: ["accumulate", "allocate", "contradict", "infer", "negligible", "modify"],
    sentenceWords: ["coherent", "fluctuate"],
    phraseKorean: ["accumulate evidence", "allocate resources"],
    phraseKoreanAnswers: ["증거를 축적하다", "자원을 할당하다"],
    phraseEnglish: ["이론과 모순되다", "영향력을 행사하다", "의미를 추론하다"],
    phraseEnglishAnswers: ["contradict a theory", "exert influence", "infer meaning"],
  },
  4: {
    partA: ["abolish", "abstract", "abundant", "accommodate", "aggregate", "amend", "anticipate", "apparent", "bias"],
    partAAnswers: ["폐지하다", "추상적인", "풍부한", "수용하다, 맞추다", "합계, 집합체", "수정하다", "예상하다", "명백한, 분명한", "편견, 편향"],
    partB: ["명확히 하다", "비교할 만한", "보완하다", "포괄적인", "생각해 내다", "합의", "모순되다", "논란", "기준"],
    partBAnswers: ["clarify", "comparable", "complement", "comprehensive", "conceive", "consensus", "contradict", "controversy", "criterion"],
    partC: ["to take away an amount from a total", "to become worse in quality, condition, or value", "one part or aspect of a situation", "to take the place of something or move something from its usual position", "showing many different types or forms"],
    partCAnswers: ["deduct", "deteriorate", "dimension", "displace", "diverse"],
    bank: "eliminate / equivalent / exceed / exploit / fundamental / generate / hierarchy / apparent / controversy / comprehensive",
    partD: ["The school tried to __________ unnecessary rules from the system.", "The two courses are almost __________ in difficulty.", "The company’s profits may __________ expectations this year.", "Some companies __________ natural resources for economic gain.", "Respect for others is a __________ principle in many societies.", "The new policy may __________ considerable public debate."],
    partDAnswers: ["eliminate", "equivalent", "exceed", "exploit", "fundamental", "generate"],
    sentenceWords: ["clarify", "generate"],
    phraseKorean: ["abolish a system", "apparent reason"],
    phraseKoreanAnswers: ["제도를 폐지하다", "명백한 이유"],
    phraseEnglish: ["합의에 도달하다", "기대를 초과하다", "근본 원칙"],
    phraseEnglishAnswers: ["reach a consensus", "exceed expectations", "fundamental principle"],
  },
} as const;

function AdvancedDayMaterial({ day }: { day: 2 | 3 | 4 }) {
  const material = advancedDaySets[day];
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day {day}</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>
      <p className="instructions">Study the thirty advanced academic words and five common TOEFL phrases.</p>
      <div className="toefl-vocab-grid" aria-label={`TOEFL Day ${day} vocabulary list`}>
        {material.vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}
      </div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{material.phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function AdvancedDayTest({ day }: { day: 2 | 3 | 4 }) {
  const test = advancedDayTests[day];
  return (
    <section className="full-material test-sheet" id={`day${day}-test`}>
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day {day} — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{test.partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the English spelling.</h3><div className="compact-answer-list">{test.partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the correct word for the English definition.</h3><div className="definition-test-list">{test.partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Fill in the blank with the proper word.</h3><p className="word-bank">{test.bank}</p><ol className="fill-list">{test.partD.map((item) => <li key={item}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{test.sentenceWords.map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{test.phraseKorean.map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{test.phraseEnglish.map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function AdvancedDayAnswers({ day }: { day: 2 | 3 | 4 }) {
  const test = advancedDayTests[day];
  return (
    <section className="full-material answer-key" id={`day${day}-answers`}>
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day {day} — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{test.partAAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Spelling</h3><ol>{test.partBAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{test.partCAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Fill in the Blank</h3><ol>{test.partDAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol>{test.phraseKoreanAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol><h4>F-2</h4><ol>{test.phraseEnglishAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
    </section>
  );
}

function ToeflDay5Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 5</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>
      <p className="instructions">Study the thirty advanced academic words and five common TOEFL phrases.</p>
      <div className="toefl-vocab-grid" aria-label="TOEFL Day 5 vocabulary list">
        {toeflDay5Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay5Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay6Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 6</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>
      <p className="instructions">Study these thirty advanced academic words and their Korean meanings.</p>
      <div className="toefl-vocab-grid" aria-label="TOEFL Day 6 vocabulary list">
        {toeflDay6Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay6Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

const testLine = <span className="answer-line" aria-hidden="true" />;

function ToeflDay6Test() {
  const partA = ["abate", "anomalous", "articulate", "circumvent", "compatible", "contingent", "converge", "credible", "delineate"];
  const partB = ["감소시키다, 줄어들다", "별개의, 분리된", "왜곡하다", "명확히 설명하다", "포함하다, 아우르다", "촉진하다, 육성하다", "공정한, 편견 없는", "방해하다, 지연시키다", "언급하다, 적용하다"];
  const partC = [
    "present but hidden or not yet developed",
    "no longer used because something newer exists",
    "spreading widely throughout an area or group",
    "to find a way to make two different ideas or situations compatible",
    "unnecessary because it repeats something or is no longer useful",
  ];
  const partD = [
    <>Many scientists remain <b>__________</b> until the results are supported by additional evidence.</>,
    <>The region experienced only <b>__________</b> rainfall during the long dry season.</>,
    <>The laboratory follows <b>__________</b> safety regulations when handling chemicals.</>,
    <>The committee reached a <b>__________</b> conclusion that may change after further review.</>,
    <>Repeated misinformation can <b>__________</b> public trust in scientific institutions.</>,
    <>Independent researchers attempted to <b>__________</b> the findings by repeating the experiment.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day6-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 6 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">credible / impartial / reconcile / salient / skeptical / sporadic / stringent / tentative / undermine / validate</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["credible", "impartial"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["articulate an idea", "foster development"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["진전을 방해하다", "널리 퍼진 영향", "결과의 타당성을 확인하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay6Answers() {
  return (
    <section className="full-material answer-key" id="day6-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 6 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["약해지다, 감소하다", "이례적인, 변칙적인", "명확히 표현하다", "우회하다, 피하다", "양립할 수 있는", "~에 달려 있는, 조건부의", "한곳으로 모이다, 수렴하다", "신뢰할 수 있는", "상세히 설명하다, 윤곽을 그리다"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["diminish", "discrete", "distort", "elucidate", "encompass", "foster", "impartial", "impede", "invoke"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["latent", "obsolete", "pervasive", "reconcile", "redundant"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["skeptical", "sporadic", "stringent", "tentative", "undermine", "validate"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>생각을 명확히 표현하다</li><li>발전을 촉진하다</li></ol><h4>F-2</h4><ol><li>impede progress</li><li>a pervasive influence</li><li>validate the results</li></ol></div>
    </section>
  );
}

function ToeflDay7Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 7</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>
      <p className="instructions">Study these thirty advanced academic words and five common TOEFL phrases.</p>
      <div className="toefl-vocab-grid" aria-label="TOEFL Day 7 vocabulary list">
        {toeflDay7Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay7Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay7Test() {
  const partA = ["acquiesce", "augment", "coalesce", "concede", "concurrent", "confer", "conspicuous", "constitute", "deplete"];
  const partB = ["퍼뜨리다, 확산시키다", "반대하다, 의견 차이", "이끌어 내다", "오래 지속되는", "수반하다, 필요로 하다", "애매한, 명확하지 않은", "만들어 내다, 공식화하다", "자극, 추진력", "억제하다, 방해하다"];
  const partC = [
    "existing naturally from birth rather than learned",
    "the quality of being honest and morally principled",
    "to intervene between people or groups to help resolve a disagreement",
    "to cause a situation, belief, or problem to continue",
    "directly related and important to the matter being considered",
  ];
  const partD = [
    <>Agriculture remains the <b>__________</b> source of employment in the region.</>,
    <>The two countries developed a <b>__________</b> trade relationship that benefits both sides.</>,
    <>Heavy rainfall helped <b>__________</b> the city&apos;s depleted water supply.</>,
    <>The assistant played a <b>__________</b> role while the director made the final decisions.</>,
    <>The medicine produced only a <b>__________</b> improvement that disappeared after a few hours.</>,
    <>Digital devices have become <b>__________</b> in modern classrooms and workplaces.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day7-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 7 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">integrity / mediate / pertinent / predominant / reciprocal / replenish / subordinate / transient / ubiquitous / unprecedented</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["unprecedented", "inhibit"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["augment capacity", "elicit a response"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["성장을 억제하다", "관련 있는 증거", "전례 없는 변화"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay7Answers() {
  return (
    <section className="full-material answer-key" id="day7-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 7 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["마지못해 동의하다, 묵인하다", "증가시키다, 증대하다", "합쳐지다, 하나가 되다", "인정하다, 양보하다", "동시에 일어나는", "상의하다, 부여하다", "눈에 잘 띄는", "구성하다, ~에 해당하다", "고갈시키다"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["diffuse", "dissent", "elicit", "enduring", "entail", "equivocal", "formulate", "impetus", "inhibit"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["innate", "integrity", "mediate", "perpetuate", "pertinent"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["predominant", "reciprocal", "replenish", "subordinate", "transient", "ubiquitous"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>능력을 증대하다</li><li>반응을 이끌어 내다</li></ol><h4>F-2</h4><ol><li>inhibit growth</li><li>pertinent evidence</li><li>unprecedented change</li></ol></div>
    </section>
  );
}

function ToeflDay8Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 8</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>
      <p className="instructions">Study these thirty advanced academic words and five common TOEFL phrases.</p>
      <div className="toefl-vocab-grid" aria-label="TOEFL Day 8 vocabulary list">
        {toeflDay8Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay8Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay8Test() {
  const partA = ["communal", "exacerbate", "prolonged", "pollination", "epidemic", "infectious", "catalyst", "profound", "intuition"];
  const partB = ["방향을 바꾸다, 전환하다", "직선의, 선형적인", "수직의", "닳아 없어지다, 침식되다", "침식하다, 약화시키다", "보존, 보호", "가정하다, 이론으로 제시하다", "포기하다, 항복하다", "대안, 대체 가능한"];
  const partC = [
    "to choose not to have or do something",
    "a balance in which gaining one advantage requires accepting a disadvantage",
    "to give up something valuable for another purpose",
    "to understand or solve a problem",
    "a condition in which too many vehicles slow or block movement",
  ];
  const partD = [
    <>Lack of funding remains a major <b>__________</b> to completing the project.</>,
    <>The sun can <b>__________</b> heat across a vast distance.</>,
    <>Local health <b>__________</b> issued new safety guidelines.</>,
    <>The constitution protects individual <b>__________</b> and freedom of expression.</>,
    <>Cotton is widely used in the <b>__________</b> industry.</>,
    <>At high <b>__________</b>, the air becomes thinner and contains less oxygen.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day8-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 8 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">altitude / authority / humidity / liberty / obstacle / radiate / textile / trade-off / vertical / conservation</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["humidity", "divert"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["exacerbate a problem", "a profound effect"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["환경 보존", "실행 가능한 대안", "장애물을 극복하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay8Answers() {
  return (
    <section className="full-material answer-key" id="day8-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 8 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["공동의, 공동체의", "악화시키다", "장기간의, 오래 지속되는", "수분 (꽃가루받이)", "유행병, 급속한 확산", "전염성의", "촉매, 변화의 계기", "깊은, 심오한", "직관"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["divert", "linear", "vertical", "wear away", "erode", "conservation", "postulate", "surrender", "alternative"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["forgo", "trade-off", "sacrifice", "figure out", "traffic congestion"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["obstacle", "radiate", "authority", "liberty", "textile", "altitude"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>문제를 악화시키다</li><li>깊은 영향</li></ol><h4>F-2</h4><ol><li>environmental conservation</li><li>a viable alternative</li><li>overcome an obstacle</li></ol></div>
    </section>
  );
}

function ToeflDay9Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 9</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>
      <p className="instructions">Study these thirty advanced academic words and five common TOEFL phrases.</p>
      <div className="toefl-vocab-grid" aria-label="TOEFL Day 9 vocabulary list">{toeflDay9Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{toeflDay9Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay9Test() {
  const partA = ["humanism", "decipher", "acquisition", "babble", "predisposition", "folklore", "ethnic", "heritage", "replicate", "bold"];
  const partB = ["집단의, 공동의", "개념, 생각", "규범, 일반적인 기준", "본질적으로", "조정, 일치, 정렬", "불일치, 차이", "중추적인, 매우 중요한", "평가하다", "유용성, 효용", "예산"];
  const partC = ["occurring at irregular intervals", "likely to change suddenly and unpredictably", "material left after a process is complete", "the act of getting rid of something", "small balls of ice that fall from clouds"];
  const partD = [
    <>A strong <b>__________</b> can carry water droplets high into a storm cloud.</>,
    <>Each tiny water <b>__________</b> freezes as it rises through the cold air.</>,
    <>Only a small <b>__________</b> of the ancient structure remains today.</>,
    <>Trust is a <b>__________</b> element of successful cooperation.</>,
    <>Scientists continue to debate the benefits and risks of <b>__________</b>.</>,
    <>The sudden <b>__________</b> damaged crops across the region.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day9-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 9 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">droplet / fundamental / genetic modification / hail / remnant / updraft / volatile / residue / disposal / intermittent</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["discrepancy", "pivotal"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["cultural heritage", "a pivotal role"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["결과를 재현하다", "유용성을 평가하다", "유전자 변형"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay9Answers() {
  return (
    <section className="full-material answer-key" id="day9-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 9 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay9Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{toeflDay9Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["intermittent", "volatile", "residue", "disposal", "hail"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["updraft", "droplet", "remnant", "fundamental", "genetic modification", "hail"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>문화유산</li><li>중추적인 역할</li></ol><h4>F-2</h4><ol><li>replicate the results</li><li>assess the utility</li><li>genetic modification</li></ol></div>
    </section>
  );
}

function ToeflDay10Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 10</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>
      <p className="instructions">Study these thirty advanced academic words and five common TOEFL phrases.</p>
      <div className="toefl-vocab-grid" aria-label="TOEFL Day 10 vocabulary list">{toeflDay10Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{toeflDay10Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay10Test() {
  const partA = ["virtually", "medium", "delineate", "tangible", "artifact", "frequency", "wavelength", "celestial", "compress", "complement"];
  const partB = ["일반화 가능성", "소비, 소모", "철거, 파괴", "인지의, 인지적인", "외계의; 외계 생명체", "인구 통계, 인구 특성", "현상", "억제, 진압", "자격을 주다, 권리를 부여하다", "촉진하다, 육성하다"];
  const partC = ["to use something wrongly or harmfully", "unfair treatment based on a personal characteristic", "to support or maintain a law, principle, or decision", "full of energy, activity, and life", "the ability to continue without exhausting resources"];
  const partD = [
    <>Farmers reduced their use of chemical <b>__________</b> to protect nearby insects.</>,
    <>Improved irrigation can increase crop <b>__________</b> during dry seasons.</>,
    <>The patient requires long-term treatment for a <b>__________</b> illness.</>,
    <>Local businesses began to <b>__________</b> after tourism returned.</>,
    <>Scientific decisions should be guided by evidence and <b>__________</b>.</>,
    <>The policy aims to prevent the <b>__________</b> of public authority.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day10-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 10 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">abuse / chronic / flourish / pesticide / rationality / suppression / yield / vibrant / uphold / consumption</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["phenomenon", "foster"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["a tangible benefit", "cognitive development"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["원칙을 지키다", "환경적 지속 가능성", "작물 생산량을 늘리다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay10Answers() {
  return (
    <section className="full-material answer-key" id="day10-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 10 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay10Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{toeflDay10Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["abuse", "discrimination", "uphold", "vibrant", "sustainability"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["pesticide", "yield", "chronic", "flourish", "rationality", "abuse"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>명백한 이점</li><li>인지 발달</li></ol><h4>F-2</h4><ol><li>uphold a principle</li><li>environmental sustainability</li><li>increase crop yield</li></ol></div>
    </section>
  );
}

function ToeflDay11Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 11</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>
      <p className="instructions">Study these thirty advanced words and phrases and five useful TOEFL combinations.</p>
      <div className="toefl-vocab-grid" aria-label="TOEFL Day 11 vocabulary list">{toeflDay11Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic and practical combinations</h3><div className="phrase-list">{toeflDay11Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay11Test() {
  const partA = ["sophisticated", "nocturnal", "exceptional", "swiftly", "mechanism", "secrete", "bloodstream", "surge", "enrollment certification", "registrar"];
  const partB = ["가전제품, 기기", "소매점, 판매점", "편의 시설", "쾌적한, 기분 좋은", "약속, 헌신", "대안; 대체 가능한", "철저한, 면밀한", "창턱", "미지불 잔액", "설치"];
  const partC = ["officially chosen for a particular purpose", "the state of owning something", "the place to which someone or something is going", "available and ready to be used", "the main office of an organization"];
  const partD = [
    <>A company <b>__________</b> will explain the new service to customers.</>,
    <>The small hotel offers a warm and <b>__________</b> place to stay.</>,
    <>A safety <b>__________</b> must be completed before the building opens.</>,
    <>Members receive <b>__________</b> access to the private study room.</>,
    <>Please ask the <b>__________</b> for directions when you enter the office.</>,
    <>All visitors must leave personal <b>__________</b> in the storage area.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day11-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 11 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word or phrase.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word or phrase that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">cozy / exclusive / inspection / possession / receptionist / representative / designated / destination / headquarters / be on hand</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["commitment", "thorough"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Useful Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["a sophisticated mechanism", "enter the bloodstream"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["미지불 잔액", "지정된 구역", "점검을 실시하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay11Answers() {
  return (
    <section className="full-material answer-key" id="day11-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 11 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay11Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words and Phrases</h3><ol>{toeflDay11Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["designated", "possession", "destination", "be on hand", "headquarters"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["representative", "cozy", "inspection", "exclusive", "receptionist", "possessions"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Useful Phrases</h3><h4>F-1</h4><ol><li>정교한 작동 원리</li><li>혈류로 들어가다</li></ol><h4>F-2</h4><ol><li>an outstanding balance</li><li>a designated area</li><li>conduct an inspection</li></ol></div>
    </section>
  );
}

function ReviewTestMaterial({ range }: { range: keyof typeof reviewTests }) {
  const review = reviewTests[range];
  return (
    <>
      <section className="full-material test-sheet" id="selected-material">
        <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED REVIEW</span><h2>Review Test — Days {range}</h2></div><button onClick={() => printDay5("test")}>Print review test</button></div>
        <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
        <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{review.partA.map(([word], index) => <div key={word}><b>{index + 1}. {word}</b>{testLine}</div>)}</div></section>
        <section className="test-part"><span>PART B</span><h3>Write the correct English spelling.</h3><div className="compact-answer-list">{review.partB.map(([meaning], index) => <div key={meaning}><b>{index + 1}. {meaning}</b>{testLine}</div>)}</div></section>
        <section className="test-part review-blank-part"><span>PART C</span><h3>Complete the ten sentences using the word bank.</h3><p className="instructions">Fifteen words are given. Five words will not be used.</p><p className="word-bank">{review.bank.join(" / ")}</p><ol className="fill-list">{review.blanks.map(([sentence]) => <li key={sentence}>{sentence.replace("__________", "____________________")}</li>)}</ol></section>
      </section>
      <section className="full-material answer-key" id={`review-${range}-answers`}>
        <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED REVIEW</span><h2>Review Days {range} — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
        <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{review.partA.map(([word, meaning]) => <li key={word}><b>{word}</b> — {meaning}</li>)}</ol></div>
        <div className="answer-part"><span>PART B</span><h3>English Spelling</h3><ol>{review.partB.map(([meaning, word]) => <li key={word}><b>{word}</b> — {meaning}</li>)}</ol></div>
        <div className="answer-part"><span>PART C</span><h3>Sentence Completion</h3><ol>{review.blanks.map(([, answer]) => <li key={answer}>{answer}</li>)}</ol></div>
      </section>
    </>
  );
}

function ToeflDay1Test() {
  const partA = ["abrupt", "adverse", "advocate", "amplify", "autonomous", "bolster", "causal", "corroborate", "crucial"];
  const partB = ["누적되는", "신중한, 의도적인", "해로운", "식별하다, 알아차리다", "널리 퍼뜨리다", "지배적인, 우세한", "명백한, 명시적인", "촉진하다, 용이하게 하다", "감당하기 어려운, 강력한"];
  const partC = [
    "certain to happen and impossible to avoid",
    "introducing new ideas or methods",
    "necessary and important as a complete part of something",
    "to show or prove that something is reasonable",
    "allowed by law or generally accepted as fair",
  ];
  const partD = [
    <>A good academic response should remain <b>__________</b> and avoid personal bias.</>,
    <>The disease is especially <b>__________</b> in densely populated regions.</>,
    <>The committee conducted a <b>__________</b> review of all available evidence.</>,
    <>Researchers must <b>__________</b> information from several studies before reaching a conclusion.</>,
    <>The author presents a <b>__________</b> argument that recognizes small but important differences.</>,
    <>Several <b>__________</b> students attended an information session before applying.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day1-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 1 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">explicit / mandatory / nuanced / objective / prevalent / prospective / rigorous / synthesize / inevitable / innovative</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["bolster", "detrimental"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["adverse effects", "advocate a policy"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["증거를 확증하다", "학습을 촉진하다", "철저한 분석"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay1Answers() {
  return (
    <section className="full-material answer-key" id="day1-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 1 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["갑작스러운", "불리한, 해로운", "옹호하다, 지지자", "확대하다, 증폭시키다", "자율적인", "강화하다, 북돋우다", "인과 관계의", "입증하다, 확증하다", "결정적인, 매우 중요한"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["cumulative", "deliberate", "detrimental", "discern", "disseminate", "dominant", "explicit", "facilitate", "formidable"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["inevitable", "innovative", "integral", "justify", "legitimate"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["objective", "prevalent", "rigorous", "synthesize", "nuanced", "prospective"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>부정적인 영향</li><li>정책을 옹호하다</li></ol><h4>F-2</h4><ol><li>corroborate the evidence</li><li>facilitate learning</li><li>rigorous analysis</li></ol></div>
    </section>
  );
}

function ToeflDay5Test() {
  const partA = ["adapt", "allocate", "analyze", "apparent", "assess", "capacity", "cease", "considerable", "conventional"];
  const partB = ["인접한", "바꾸다, 변경하다", "대략적인", "유익한", "상황", "보상하다", "구성 요소", "지속적인, 끊임없는", "기여하다"];
  const partC = [
    "to happen at the same time or to agree exactly",
    "to be made up of particular parts or elements",
    "to obtain something from a particular source",
    "to discover or notice something that is difficult to observe",
    "to recognize or show the difference between two things",
  ];
  const partD = [
    <>Researchers must <b>__________</b> the reliability of the data before drawing a conclusion.</>,
    <>The new program may <b>__________</b> students&apos; ability to think critically.</>,
    <>Scientists <b>__________</b> the decline in the population to habitat loss.</>,
    <>The two universities hope to <b>__________</b> a long-term research partnership.</>,
    <>Experts <b>__________</b> that the project will take approximately three years.</>,
    <>Without proper maintenance, the effectiveness of the system may gradually <b>__________</b>.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day5-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 5 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">adapt / attribute / contribute / diminish / emerge / enhance / establish / estimate / evaluate / distinguish</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["adapt", "contribute"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["adapt to change", "allocate resources"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["영향을 평가하다", "발전에 기여하다", "관련성을 확립하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay5Answers() {
  return (
    <section className="full-material answer-key" id="day5-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 5 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["적응하다", "할당하다", "분석하다", "명백한, 분명한", "평가하다", "능력, 수용력", "중단되다, 멈추다", "상당한", "전통적인, 관습적인"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["adjacent", "alter", "approximate", "beneficial", "circumstance", "compensate", "component", "constant", "contribute"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["coincide", "consist", "derive", "detect", "distinguish"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["evaluate", "enhance", "attribute", "establish", "estimate", "diminish"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>변화에 적응하다</li><li>자원을 할당하다</li></ol><h4>F-2</h4><ol><li>assess the impact</li><li>contribute to development</li><li>establish a connection</li></ol></div>
    </section>
  );
}

const environmentSpeaking = [
  {
    question: "Have you ever changed one of your daily habits to help protect the environment? What did you do, and what happened?",
    process: "What I changed → Why it was hard or easy → What happened → How I felt",
    clues: [
      "using a reusable shopping bag or water bottle",
      "separating recycling more carefully",
      "using digital notes instead of printing",
      "turning off lights and electronics",
      "walking or using public transportation",
      "avoiding disposable items",
      "choosing eco-friendly products",
    ],
    details: [
      { label: "What you changed", examples: ["I stopped using plastic bags.", "I started bringing my own reusable bag.", "I began using digital notes instead of printing."] },
      { label: "When you changed it", examples: ["About a year ago, …", "A few months ago, I decided to …", "When I learned more about plastic waste, …"] },
      { label: "Why it was difficult or easy", examples: ["At first, I sometimes forgot to bring the bag with me.", "It was easy because I kept the bag near the front door.", "Changing my routine took a little time."] },
      { label: "What happened", examples: ["After a few weeks, it became a natural habit.", "I used fewer disposable items.", "My family started doing the same thing."] },
      { label: "A specific result", examples: ["I reduced plastic waste.", "I also saved a little money.", "I became more careful about what I bought."] },
      { label: "How you felt", examples: ["I felt that I was doing something positive.", "I was proud that a small change made a difference.", "I felt motivated to change another habit."] },
    ],
    endings: [
      "This small change made me feel that I was helping the environment.",
      "After a while, it became part of my daily routine.",
      "It showed me that even a small habit can make a difference.",
    ],
    sample: "I stopped using plastic bags and started bringing my own reusable bag. At first, I sometimes forgot to bring it, so it was a little inconvenient. However, after a few weeks, it became a habit. I also saved a little money because I didn’t have to pay for plastic bags. This small change made me feel that I was helping the environment in my daily life.",
    advanced: "Yes, I have. There are many environmental issues, such as excessive waste, pollution, and the destruction of animal habitats. About a year ago, I decided to stop using plastic bags and started carrying reusable shopping bags instead. At first, it was a little inconvenient, but after a while it became a habit. I also noticed that I was saving money because I no longer had to pay for plastic bags. In addition, I tried to reduce my use of everyday products that contain harmful chemicals because they can end up polluting the environment. It was a small change, but it made me feel that I was doing something positive for the environment.",
  },
  {
    question: "Tell me about a place in nature that left a strong impression on you.",
    process: "Place → When and with whom → What I did → What I noticed → What I learned or felt",
    clues: [
      "a mountain — hiking, sunrise, wildflowers, fresh air",
      "a forest — camping, collecting leaves, birds, plants",
      "a beach — sunset, swimming, shells, clear water",
      "a river or lake — picnic, canoeing, fish, quiet scenery",
      "a national park — trails, waterfalls, wildlife, photos",
      "a botanical garden — flowers, unusual plants, plant names",
      "the countryside — farms, fields, fruit picking, peaceful atmosphere",
    ],
    details: [
      { label: "What the place was", examples: ["One place I still remember is a national park.", "The place was a quiet beach near my hometown.", "I visited a mountain surrounded by untouched nature."] },
      { label: "When and with whom you went", examples: ["I visited it with my family a few years ago.", "I went there during a school trip.", "Last summer, I traveled there with two friends."] },
      { label: "What you did", examples: ["We spent the day hiking and taking pictures.", "We walked along the beach and watched the sunset.", "I collected leaves and learned about different plants."] },
      { label: "What you noticed", examples: ["The air was fresh and the area was very quiet.", "The water was clear, and I could see small fish.", "It was completely different from the busy city."] },
      { label: "A memorable detail", examples: ["I could see mountains, a river, and beautiful natural scenery.", "The sunset changed the sky to orange and pink.", "I heard birds and the sound of wind in the trees."] },
      { label: "What you learned or felt", examples: ["I realized how relaxing and valuable nature can be.", "I felt peaceful and refreshed.", "The experience made me want to protect natural places."] },
    ],
    endings: [
      "That experience made me appreciate nature more.",
      "It helped me realize how beautiful and powerful nature can be.",
      "It made me want to protect natural places.",
      "It is still one of the most memorable places I have ever visited.",
    ],
    sample: "One place I still remember is a national park that I visited with my family a few years ago. The air was fresh, and everything was so quiet compared to the city. We spent the whole day hiking and taking pictures of the mountains and the river. I realized how relaxing nature can be, and since then I’ve tried to spend more time outdoors whenever I have a chance.",
    advanced: "One place I still remember is Mt. Cook, which I visited during a biology camp when I was in secondary school. It was surrounded by lush greenery and untouched nature. During the camp, we collected different kinds of leaves, studied them, and classified them according to their species. Through that experience, I realized how vast, diverse, and resilient the natural world is, especially plant life. It made me appreciate nature much more than before.",
  },
];

function StudentUsefulEndings({ endings }: { endings: readonly string[] }) {
  return (
    <section className="useful-endings student-useful-endings">
      <h4>Useful Ending Sentences</h4>
      <ul>{endings.map((ending) => <li key={ending}>{ending}</li>)}</ul>
    </section>
  );
}

function EnvironmentSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "environment-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 1 – Environment</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>
      {teacher && <p className="instructions">Organized like the Learning Languages source: each question includes useful clues, details to include, ending sentences, and model answers for a 45-second response.</p>}
      <div className="speaking-question-stack">
        {environmentSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><p>You can talk about:</p><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section>
                    <h4>Useful Details to Include</h4>
                    <div className="useful-details-list">
                      {item.details.map((detail) => {
                        return (
                          <div className="useful-detail-row lesson-detail" key={detail.label}>
                            <strong>– {detail.label}</strong>
                            <ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
                <section className="sample-response advanced-response"><span>ADVANCED SAMPLE</span><p>{item.advanced}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const languageLearningSpeaking = [
  {
    question: "Tell me about a time when you successfully communicated in another language.",
    process: "Situation → Who I spoke with → What I did → Result → What I learned",
    clues: [
      "giving directions to a tourist",
      "ordering food at a restaurant abroad",
      "asking for help at an airport or station",
      "talking with an international student",
      "helping a foreign customer",
      "making a hotel reservation",
      "solving a misunderstanding",
      "having a short conversation with a neighbor or coworker",
    ],
    details: [
      { label: "When and where it happened", examples: ["A few months ago, …", "When I traveled to …", "One day at a train station, …"] },
      { label: "Who you spoke with", examples: ["I met a tourist who …", "I spoke with a hotel employee.", "A foreign customer asked me …"] },
      { label: "How you felt", examples: ["At first, I felt nervous.", "I was worried about making mistakes.", "I wasn’t confident about my pronunciation."] },
      { label: "What you did", examples: ["I stayed calm and used simple words.", "I spoke slowly and clearly.", "I used gestures when I didn’t know a word.", "I repeated or rephrased my explanation."] },
      { label: "The result", examples: ["The person understood me.", "We successfully solved the problem.", "The conversation went better than I expected."] },
    ],
    endings: [
      "This experience gave me more confidence in speaking English.",
      "It taught me that communication is more important than perfect grammar.",
      "After that experience, I became less afraid of making mistakes.",
      "I realized that even simple English can be useful in real-life situations.",
      "This experience motivated me to continue studying English.",
      "Although it was a short conversation, I felt proud of myself.",
    ],
    sample: "A few months ago, I met a tourist who asked me for directions in English. At first, I was a little nervous because I wasn’t sure whether I could explain the route clearly. However, I stayed calm and used simple words and gestures. I also spoke slowly and repeated the most important information. Fortunately, the tourist understood me and thanked me before leaving. Although it was only a short conversation, I felt proud of myself. This experience taught me that communication is more important than speaking perfect English, and it gave me more confidence to speak English in the future.",
    alternative: "A few months ago, I met a tourist who asked me for directions in English. At first, I was a little nervous because I wasn’t sure if I could explain clearly. However, I stayed calm and used simple English. The tourist understood me and thanked me before leaving. Even though it was a short conversation, it gave me much more confidence in my English-speaking ability.",
  },
  {
    question: "Describe a language-learning activity that you really enjoyed.",
    process: "Activity → When and where → What I did → Why I enjoyed it → What I learned",
    clues: [
      "watching movies or TV shows with English subtitles",
      "listening to English songs and studying the lyrics",
      "practicing conversation with a foreign friend",
      "playing an English vocabulary game",
      "participating in a group discussion",
      "reading an interesting English novel",
      "using a language-learning application",
      "acting out a short role-play with classmates",
    ],
    details: [
      { label: "What the activity was", examples: ["One activity I really enjoyed was …", "My favorite language-learning activity was …"] },
      { label: "When and where you did it", examples: ["I did this activity during an English class.", "I started doing it a few months ago.", "I usually did it at home after school."] },
      { label: "What you did", examples: ["I watched a short scene and repeated the dialogue.", "I learned new expressions from the lyrics.", "My classmates and I acted out different situations.", "I practiced speaking without reading a script."] },
      { label: "Why you enjoyed it", examples: ["It was entertaining and educational.", "It made learning feel less stressful.", "I could study expressions used in real conversations.", "It gave me many opportunities to practice speaking."] },
      { label: "What you learned", examples: ["I improved my pronunciation and listening skills.", "I became more comfortable speaking English.", "I learned useful everyday expressions.", "I remembered new words more easily."] },
    ],
    endings: [
      "This activity showed me that learning a language can be both useful and enjoyable.",
      "It helped me improve my English without feeling pressured.",
      "Because of this experience, I became more interested in learning English.",
      "It motivated me to practice English more regularly.",
      "I would definitely like to do this activity again.",
      "Overall, it was one of the most enjoyable and effective ways to study English.",
    ],
    sample: "One language-learning activity that I really enjoyed was watching English movies with subtitles. I started doing this at home a few months ago. While watching, I wrote down useful expressions and repeated some of the characters’ lines. I enjoyed this activity because it was entertaining and did not feel like traditional studying. It also helped me understand how native speakers use English in everyday conversations. As a result, I improved my listening skills and learned many natural expressions. Overall, this activity showed me that learning English can be both enjoyable and effective.",
    alternative: "One activity I really enjoy is watching TED Talks in English. I usually watch a short video and write down useful expressions that I hear. Then I try to use those expressions when I practice speaking. It doesn’t feel like studying because the topics are interesting, and I also learn about science, culture, and business at the same time.",
  },
];

function LanguageLearningSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "language-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 2 – Learning Languages</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>
      {teacher && <p className="instructions">Each question includes a response process, useful clues, details to include, ending sentences, and sample answers for a 45-second response.</p>}
      <div className="speaking-question-stack">
        {languageLearningSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><p>You can talk about:</p><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section>
                    <h4>Useful Details to Include</h4>
                    <div className="useful-details-list">
                      {item.details.map((detail) => {
                        return (
                          <div className="useful-detail-row lesson-detail" key={detail.label}>
                            <strong>– {detail.label}</strong>
                            <ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
                <section className="sample-response advanced-response"><span>ALTERNATIVE SAMPLE</span><p>{item.alternative}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const technologySpeaking = [
  {
    question: "Tell me about a piece of technology that has made your daily life easier. How has it helped you?",
    process: "Technology → How I use it → Life before it → How it helps → Result",
    clues: [
      "a smartphone — schedule, communication, studying",
      "a navigation app — directions and travel",
      "a language-learning app — vocabulary and pronunciation",
      "online banking — payments and money transfers",
      "a tablet or laptop — schoolwork and documents",
      "a smartwatch — exercise and health tracking",
      "a video-call app — staying in touch with family",
      "a delivery app — ordering food or groceries",
    ],
    details: [
      { label: "What the technology is", examples: ["The piece of technology I use the most is my smartphone.", "One useful tool in my daily life is a navigation app."] },
      { label: "When and why you started using it", examples: ["I started using it a few years ago.", "I began using it because I needed a better way to manage my schedule."] },
      { label: "How you use it", examples: ["I use it to communicate with my family and organize my schedule.", "I often use vocabulary apps while I’m commuting."] },
      { label: "What life was like before", examples: ["Before I used it, I found it difficult to study consistently.", "I used to waste time looking for directions."] },
      { label: "How it has helped", examples: ["Now I can study whenever I have a few free minutes.", "It helps me finish everyday tasks much more quickly."] },
    ],
    endings: [
      "It has made my life much more convenient.",
      "It saves me a lot of time every day.",
      "I use it almost every day.",
      "I can’t imagine my life without it now.",
      "It has become an essential part of my daily routine.",
    ],
    sample: "The piece of technology I use the most is my smartphone. I use it to manage my schedule, communicate with my family, and even study English. For example, I often use vocabulary apps while I’m commuting. Before I started using these apps, I found it difficult to study consistently. Now I can review English for just a few minutes whenever I have free time, which has really helped me improve.",
  },
  {
    question: "Describe a time when technology helped you solve a problem.",
    process: "Problem → Technology used → What happened → Result → Feeling",
    clues: [
      "navigation app — got lost and found the right route",
      "translation app — translated a menu or sign",
      "online banking — remembered and paid a bill quickly",
      "video call — contacted someone for immediate help",
      "search engine — found instructions to fix something",
      "AI tool — received ideas or grammar suggestions",
      "weather app — avoided rain or changed plans",
      "delivery app — ordered food or groceries when unable to go out",
      "school app — checked homework or class announcements",
      "digital map — found a nearby hospital, store, or station",
    ],
    details: [
      { label: "What the problem was", examples: ["Last year, I was visiting a city I had never been to before.", "I got lost after taking the wrong train."] },
      { label: "What technology you used", examples: ["Fortunately, I opened a navigation app on my phone.", "I used a translation app to understand the sign."] },
      { label: "What you did", examples: ["I entered my destination and followed the route.", "I searched for instructions and followed them step by step."] },
      { label: "The result", examples: ["The app showed me exactly how to reach my destination.", "I solved the problem without wasting much time."] },
      { label: "How you felt", examples: ["I felt relieved and grateful.", "The experience reminded me how useful technology can be."] },
    ],
    endings: [
      "It saved me a lot of time.",
      "Without it, I would have been really stressed.",
      "It helped me solve the problem quickly.",
      "That experience showed me how useful technology can be.",
      "Since then, I have relied on it more often.",
    ],
    sample: "Last year, I was traveling to a city that I had never visited before. I got lost because I took the wrong train. Fortunately, I used a navigation app on my phone, and it showed me exactly how to get to my destination. Without it, I probably would have wasted a lot of time. That experience reminded me how useful technology can be in everyday life.",
  },
];

function TechnologySpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "technology-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 3 – Technology</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>
      {teacher && <p className="instructions">Each question includes a response process, useful clues, details to include, ending sentences, and a sample answer for a 45-second response.</p>}
      <div className="speaking-question-stack">
        {technologySpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><p>You can talk about:</p><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const multiculturalismSpeaking = [
  {
    question: "Tell me about a time when you met someone from a different culture.",
    process: "When and where → Who I met → What we talked about → What surprised me → What I learned",
    clues: [
      "an international student at school",
      "a traveler at a café or tourist attraction",
      "a coworker or neighbor from another country",
      "a host family during a trip abroad",
      "a participant in an international event",
      "someone I met through a language exchange",
      "a foreign customer at work",
      "a teammate in a sports club or online community",
    ],
    details: [
      { label: "When and where it happened", examples: ["When I was traveling, …", "A few months ago at school, …", "One day at a café, …"] },
      { label: "Who you met", examples: ["I met a college student from Canada.", "I spoke with an international student.", "I met someone who had recently moved to Japan."] },
      { label: "How the conversation started", examples: ["We were both waiting for our drinks.", "I offered to help with directions.", "We started talking during a group activity."] },
      { label: "What you talked about", examples: ["We discussed food, school life, and family traditions.", "We compared our education systems.", "We talked about holidays in our countries."] },
      { label: "What surprised or interested you", examples: ["The conversation was more open than I expected.", "I learned that we had many interests in common.", "I was interested in the differences between our daily routines."] },
      { label: "What you learned", examples: ["People from different backgrounds can still have a lot in common.", "I became more open-minded.", "The experience made me more curious about other cultures."] },
    ],
    endings: [
      "The experience helped me understand another culture better.",
      "It showed me that people from different backgrounds often have many things in common.",
      "After that conversation, I became more interested in meeting people from other countries.",
      "It taught me to be more open-minded.",
    ],
    sample: "When I was traveling, I met a college student from Canada at a café. We started talking because we were both waiting for our drinks. We discussed our cultures, food, and education systems. I was surprised by how open and friendly the conversation was. It helped me realize that even though people come from different backgrounds, we often have many things in common.",
  },
  {
    question: "Describe an experience when you tried food from another culture.",
    process: "Food and place → Who I was with → First impression → Taste or preparation → What happened next",
    clues: [
      "Vietnamese rice noodles at a local restaurant",
      "Indian curry with unfamiliar spices",
      "Mexican tacos at a cultural festival",
      "Korean food prepared by a friend",
      "Japanese food during a trip",
      "a traditional dessert from another country",
      "food cooked by a host family",
      "a new dish recommended by a restaurant owner",
    ],
    details: [
      { label: "What food you tried", examples: ["I tried Vietnamese rice noodles for the first time.", "A friend introduced me to a traditional dish.", "I ordered a meal that I had never eaten before."] },
      { label: "When and where you tried it", examples: ["I tried it at a local restaurant.", "It happened during a cultural festival.", "I ate it while traveling with my family."] },
      { label: "Who you were with", examples: ["I was with a group of friends.", "My host family prepared it for me.", "A friend from another country recommended it."] },
      { label: "How you felt at first", examples: ["I wasn’t sure whether I would like it.", "The ingredients looked unfamiliar.", "I was excited but a little nervous."] },
      { label: "What it tasted like", examples: ["The broth was rich and flavorful.", "It was spicier than I expected.", "The texture and fresh ingredients made it delicious."] },
      { label: "What you learned or did later", examples: ["The owner explained how the dish was prepared.", "I learned more about the culture behind the food.", "Since then, I have enjoyed trying unfamiliar dishes."] },
    ],
    endings: [
      "The experience made me more willing to try unfamiliar food.",
      "I learned that food is an enjoyable way to understand another culture.",
      "Since then, I have tried foods from many different countries.",
      "It became one of my favorite dishes.",
    ],
    sample: "The first time I tried Vietnamese rice noodles was with my friends at a local restaurant. I had never eaten this kind of dish before, so I wasn’t sure if I would like it. Surprisingly, it was delicious. The broth was rich and flavorful, and the noodles were soft and fresh. The owner even explained how the dish was prepared, which made the experience even more interesting. Since then, I’ve enjoyed trying foods from different cultures whenever I have the opportunity.",
  },
];

function MulticulturalismSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "multiculturalism-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 4 – Multiculturalism</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>
      {teacher && <p className="instructions">Each question includes a response process, useful clues, details to include, ending sentences, and a sample answer for a 45-second response.</p>}
      <div className="speaking-question-stack">
        {multiculturalismSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><p>You can talk about:</p><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const preferenceSpeaking = [
  {
    topic: "Environment",
    question: "Some people prefer spending their free time in nature, while others prefer spending it in the city. Which do you prefer, and why?",
    process: "My preference → Main reason → Personal example → Result",
    clues: [
      "Nature — fresh air, quiet surroundings, hiking, beautiful scenery",
      "Nature — less stress, exercise, time away from screens",
      "City — restaurants, shopping, museums, entertainment",
      "City — convenient transportation, meeting friends, many choices",
    ],
    details: [
      { label: "State your preference", examples: ["I prefer spending my free time in nature.", "I would rather spend my free time in the city."] },
      { label: "Give your main reason", examples: ["Nature helps me relax after a busy week.", "The city gives me more activities to choose from."] },
      { label: "Add a personal example", examples: ["Last weekend, I went hiking with my family.", "For example, I often meet my friends downtown."] },
      { label: "Explain the result", examples: ["I returned home feeling calm and refreshed.", "We can eat, shop, and visit a museum in one afternoon."] },
    ],
    endings: [
      "That’s why spending time in nature is more enjoyable for me.",
      "For these reasons, I would rather spend my free time in the city.",
      "It helps me relax and return to my daily routine feeling refreshed.",
      "Overall, this choice fits my personality and lifestyle better.",
    ],
    intermediate: "I prefer spending my free time in nature because it helps me relax. For example, I sometimes go hiking with my family on weekends. The fresh air and quiet surroundings help me forget about school and other worries. Afterward, I usually feel healthier and more refreshed. That’s why spending time in nature is more enjoyable for me.",
    natural: "Personally, I’d choose nature over the city. City life can be busy and crowded, while natural places like mountains, forests, and even rural areas are peaceful and relaxing. I often go hiking in the mountains. As soon as I enter a forest and hear birds singing and streams flowing, I can leave the stress of city life behind. Spending time in nature helps me feel refreshed and gives me new energy. So, whenever I have free time, nature is definitely my first choice.",
  },
  {
    topic: "Technology",
    question: "Some people like trying the newest technology as soon as it becomes available, while others prefer waiting until it has been widely tested. Which are you more like, and why?",
    process: "My preference → Main reason → Personal example → Result",
    clues: [
      "Try it early — enjoy new features, save time, learn new tools quickly",
      "Try it early — useful for work or study, exciting to explore",
      "Wait — avoid technical problems, high prices, and disappointing products",
      "Wait — read reviews, compare choices, buy a more reliable version",
    ],
    details: [
      { label: "State your preference", examples: ["I like trying new technology right away.", "I prefer waiting until a product has been widely tested."] },
      { label: "Give your main reason", examples: ["New tools can make my work faster.", "Waiting helps me avoid technical problems and high prices."] },
      { label: "Add a personal example", examples: ["I bought a new device as soon as it was released.", "I once waited several months before buying a new phone."] },
      { label: "Explain the result", examples: ["I learned useful features before most people.", "I read reviews and chose a more reliable model."] },
    ],
    endings: [
      "That’s why I enjoy trying new technology as soon as possible.",
      "For these reasons, I prefer to wait until a product has been tested.",
      "This approach helps me make a smarter and more reliable choice.",
      "Overall, it is the most practical choice for me.",
    ],
    intermediate: "I prefer waiting until new technology has been widely tested. New products are often expensive and may have technical problems. For example, I once waited several months before buying a new phone. During that time, I read reviews and found a more reliable model at a lower price. This approach helps me make a smarter choice.",
    natural: "I’m definitely the kind of person who waits before buying new technology. Brand-new devices can be exciting, but they’re often overpriced and sometimes come with problems that nobody has discovered yet. I usually give a product a few months, read real customer reviews, and see whether the price drops. That strategy helped me choose a much more reliable phone last year. So for me, waiting is simply the smarter and less stressful option.",
  },
];

function PreferenceSpeakingMaterial() {
  return (
    <section className="full-material speaking-material student-speaking preference-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 5 – Preference Questions</h2>
          <p className="material-version">Student Page · Environment &amp; Technology</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Choose one side and answer in about 45 seconds. Plan your reason and example, then finish with one useful ending sentence.</p>
      <div className="speaking-question-stack">
        {preferenceSpeaking.map((item, index) => (
          <article className="speaking-question-card preference-question-card" key={item.topic}>
            <span className="speaking-number">QUESTION {index + 1} · {item.topic.toUpperCase()}</span>
            <h3>{item.question}</h3>
            <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
            <StudentUsefulEndings endings={item.endings} />
            <div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} />
          </article>
        ))}
      </div>
    </section>
  );
}

function PreferenceSpeakingTeacherMaterial() {
  return (
    <section className="full-material speaking-material teacher-speaking" id="preference-teacher-source">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 5 – Preference Questions</h2>
          <p className="material-version">Teacher’s Source · Environment &amp; Technology</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s source</button>
      </div>
      <p className="instructions">Each question follows the Lesson 1 teacher format with a response process, useful clues, useful details, ending sentences, an intermediate model, and a natural-flow model.</p>
      <div className="speaking-question-stack">
        {preferenceSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.topic}>
            <span className="speaking-number">QUESTION {index + 1} · {item.topic.toUpperCase()}</span>
            <h3>{item.question}</h3>
            <div className="teacher-speaking-content">
              <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
              <div className="teacher-speaking-grid">
                <section><h4>Useful Clues</h4><p>You can talk about:</p><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
              </div>
              <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
              <section className="sample-response"><span>INTERMEDIATE SAMPLE</span><p>{item.intermediate}</p></section>
              <section className="sample-response advanced-response"><span>NATURAL FLOW</span><p>{item.natural}</p></section>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingMaterial() {
  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · UPPER INTERMEDIATE</span>
          <h2>Lesson 1 – Question 3: Abstract Questions</h2>
          <p className="material-version">Student Page · Complete Template &amp; Example</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Use this flexible structure to give a clear 45-second opinion. Replace the words in brackets with your own ideas.</p>

      <section className="abstract-template">
        <div className="abstract-section-heading">
          <span>RESPONSE STRUCTURE</span>
          <h3>Build Your Answer in Four Steps</h3>
        </div>
        <ol className="abstract-step-list">
          <li><strong>Opinion and Reason</strong><p>Personally, I believe <b>[main idea]</b> because <b>[reason]</b>.<br /><em>OR</em><br />I believe <b>[main idea]</b>. The main reason is that <b>[reason]</b>.</p></li>
          <li><strong>Develop your idea</strong><p>To be specific, <b>[explanation]</b>.<br /><em>OR</em><br />When people <b>[situation or action]</b>, they can <b>[positive result]</b>.</p></li>
          <li><strong>Give an example</strong><p>For example, <b>[person or group]</b> may <b>[specific situation]</b>. In this case, <b>[explain what happens]</b>.</p></li>
          <li><strong>Finish your answer</strong><p>That’s why I believe <b>[repeat your main idea naturally]</b>.</p></li>
        </ol>
      </section>

      <section className="abstract-complete-template">
        <span>COMPLETE TEMPLATE</span>
        <p>Personally, I believe <strong>[main idea]</strong> because <strong>[reason]</strong>. <em>OR</em> I believe <strong>[main idea]</strong>. The main reason is that <strong>[reason]</strong>. To be specific, <strong>[explanation]</strong>. <em>OR</em> When people <strong>[action or situation]</strong>, they can <strong>[result]</strong>. For example, <strong>[give a specific example]</strong>. In this case, <strong>[explain how the example supports your opinion]</strong>. That’s why I believe <strong>[repeat your main idea naturally]</strong>.</p>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>EXAMPLE QUESTION</span>
          <h3>Some schools and companies have dress codes to make sure people are dressed appropriately. Do you think dress codes are necessary, or should people be free to choose their own clothing? Why?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p>Personally, I believe that dress codes are necessary because they help create a respectful and professional environment. To be specific, in certain places, inappropriate clothing can be seen as disrespectful. For example, people usually wear black clothing at funerals to express respect and sadness, while colorful clothing may appear rude. Also, if employees wear casual clothes in a shop, customers may not be able to tell who the employees are. Dress codes do not need to be overly strict, but reasonable guidelines can help everyone understand what is appropriate. That’s why I believe dress codes are useful in schools and workplaces.</p>
        </div>
      </section>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingTeacherMaterial() {
  const dressCodeClues = [
    "Clear clothing rules create a respectful and professional environment.",
    "Dress codes can prevent distracting or inappropriate clothing.",
    "Uniform standards may reduce pressure to buy expensive or fashionable clothes.",
    "Customers may trust employees more when they look neat and professional.",
    "Reasonable guidelines help everyone understand what is appropriate.",
  ];
  const clothingFreedomClues = [
    "Clothing allows people to express their personality, culture, and identity.",
    "People can choose comfortable clothes that help them work or study effectively.",
    "Strict rules may be unfair to people with different cultural or religious needs.",
    "Most people can judge what is appropriate without detailed restrictions.",
    "Flexible guidelines allow individuality while still requiring respectful clothing.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="abstract-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · UPPER INTERMEDIATE</span>
          <h2>Lesson 1 – Question 3: Abstract Questions</h2>
          <p className="material-version">Teacher’s Resource · Dress Codes</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students choose one position, select one main reason, and support it with a specific example.</p>

      <section className="abstract-question-box">
        <span>EXAMPLE QUESTION</span>
        <h3>Some schools and companies have dress codes to make sure people are dressed appropriately. Do you think dress codes are necessary, or should people be free to choose their own clothing? Why?</h3>
      </section>

      <div className="teacher-speaking-grid abstract-clue-grid">
        <section>
          <h4>Clues for Dress Codes</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{dressCodeClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
        <section>
          <h4>Clues for Clothing Freedom</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{clothingFreedomClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
      </div>
    </section>
  );
}

function AgreementLesson1Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=agreement-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".agreement-one-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page agreement-one-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · BASIC</span><h2>Agreement 1</h2><p className="material-version">Discussion and Practice · Topics 1–10</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <p className="instructions">Read each student’s opinion. Then write a short response agreeing with the student and adding your own explanation and example.</p>

        <section className="agreement-basic-structure">
          <span>BASIC STRUCTURE</span>
          <h3>Agreement + Explanation + Example + Result</h3>
          <p>I agree with <strong>[Name]</strong>’s idea because <strong>[reason]</strong>. <strong>To be specific / To explain,</strong> [explanation]. <strong>For example,</strong> [specific example]. <strong>As a result / For this reason,</strong> [result or conclusion].</p>
        </section>

        <div className="agreement-topic-grid">
          {agreementLessonTopics.map((item, index) => (
            <article className="agreement-topic-card" key={item.topic}>
              <span>TOPIC {index + 1}</span>
              <h3>{item.topic}</h3>
              <div className="agreement-speaker"><b>{item.name}</b><p>{item.opinion}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="full-material writing-material discussion-teacher-page agreement-one-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · BASIC</span><h2>Agreement 1</h2><p className="material-version">Topics 1–10 &amp; Sample Essays</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <p className="instructions">Each model follows the basic structure: agreement, explanation, example, and result.</p>
        <div className="agreement-teacher-list">
          {agreementLessonTopics.map((item, index) => (
            <article className="agreement-teacher-card" key={item.topic}>
              <span>TOPIC {index + 1}</span>
              <h3>{item.topic}</h3>
              <div className="agreement-speaker"><b>{item.name}</b><p>{item.opinion}</p></div>
              <div className="agreement-sample"><b>SAMPLE ESSAY</b><p>{item.sample}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function IncorporatingWritingMaterial() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-class-note");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <section className="full-material writing-material discussion-student-page incorporating-class-note" id="selected-material">
      <div className="material-title-row">
        <div><span>CLASS NOTE · TOEFL DISCUSSION WRITING · INTERMEDIATE</span><h2>Incorporating</h2></div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the class note text">{pageCopied ? "✓ Note copied!" : "⧉ Copy class note"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print class note</button>
        </div>
      </div>
      <p className="instructions"><strong>Goal:</strong> Create one connected argument by acknowledging an opposing idea, defending the stronger position, and explaining why it is stronger.</p>
      <section className="discussion-professor incorporating-topic"><span>TOPIC</span><p><strong>Should schools teach environmental education?</strong></p></section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article><span>BENJAMIN</span><p>Schools should teach environmental education because students need to understand problems such as climate change and pollution.</p></article>
        <article><span>EMMA</span><p>Schools should focus on core subjects because students already have too many classes.</p></article>
      </div>

      <section className="incorporating-structure-page incorporating-structure-one">
        <div className="incorporating-structure-heading"><span>STRUCTURE 1</span><h3>Agreement + Counterargument with “However”</h3><p>Use a clear, direct structure before moving to a more developed response.</p></div>

        <section className="incorporating-note-section">
          <span>STEP 1 · CONCEPT</span><h3>Do not write two separate opinions</h3>
          <div className="incorporating-concept-flow">
            <article><b>Agreement only</b><p>“Benjamin is right.”</p></article>
            <article><b>Counterargument only</b><p>“Emma is wrong.”</p></article>
            <article className="connected-argument"><b>One connected argument</b><p>“Benjamin’s idea is stronger even though Emma has a reasonable point.”</p></article>
          </div>
        </section>

        <section className="incorporating-note-section incorporating-attitude">
          <span>STEP 2 · ATTITUDE</span><h3>Acknowledge the concern and offer a solution</h3>
          <p><strong>Emma’s concern is reasonable, but the problem can be solved by incorporating environmental education into existing subjects.</strong></p>
          <p>The goal is not simply to say that the opposing opinion is wrong. Acknowledge the concern, then provide a practical solution.</p>
        </section>

        <section className="incorporating-note-section incorporating-template">
          <span>STEP 3 · TEMPLATE 1</span><h3>Use the direct incorporated-response structure</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <b>Template 1</b>
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <article className="writing-sample incorporating-single-model"><span>INCORPORATED RESPONSE</span><p>I agree with Benjamin’s idea because students need to learn how to protect the planet. Nowadays, we often see news about global warming, excessive waste, the destruction of animals’ habitats, and animal extinction. These have become serious issues throughout the world. Emma mentions that students already have too many classes and that schools do not need to create a new subject. However, environmental topics can be included in existing science classes. Therefore, students can learn how to protect the environment without adding another class.</p></article>

        <section className="incorporating-note-section incorporating-side-clues">
          <span>OTHER CLUES</span><h3>Ideas for each side</h3>
          <div className="discussion-viewpoints">
            <article><span>BENJAMIN’S SIDE</span><ul><li>Students should understand climate change and global warming.</li><li>Excessive waste and pollution damage the planet.</li><li>Habitat destruction can lead to animal extinction.</li><li>Students can learn practical habits such as recycling and saving energy.</li></ul></article>
            <article><span>EMMA’S SIDE</span><ul><li>Students already have crowded class schedules.</li><li>Schools need to give enough time to core subjects.</li><li>A new subject could create more homework and pressure.</li><li>Environmental topics can be taught in existing science classes.</li></ul></article>
          </div>
        </section>
      </section>

      <section className="incorporating-structure-page incorporating-structure-two">
        <div className="incorporating-structure-heading"><span>STRUCTURE 2</span><h3>A More Developed Incorporated Response</h3><p>Connect the opposing view with “although,” evaluate it, and support your position with a specific example.</p></div>

        <section className="incorporating-note-section">
          <span>STEP 1 · COMBINE WITH “ALTHOUGH”</span><h3>Connect the two positions in one sentence</h3>
          <div className="incorporating-process-grid structure-two-process">
            <article><b>Combine the ideas</b><p>Although Emma argues that students already have too many classes, I agree with Benjamin because environmental education has an important long-term benefit.</p></article>
          </div>
        </section>

        <section className="incorporating-note-section">
          <span>STEP 2 · ADD EVALUATION</span><h3>Explain why your position is stronger</h3>
          <div className="incorporating-evaluation-box">
            <h4>Ways to evaluate the stronger position</h4>
            <div className="evaluation-tags"><span>benefits more people</span><span>has a greater long-term impact</span><span>solves the main problem</span><span>is more practical</span><span>is less expensive</span><span>provides equal opportunities</span></div>
            <p><strong>Evaluation example:</strong> Benjamin’s idea would have a greater long-term impact because environmentally responsible habits can continue throughout adulthood.</p>
          </div>
        </section>

        <section className="incorporating-note-section">
          <span>STEP 3 · ADD ONE SPECIFIC EXAMPLE</span><h3>Show how the idea could work</h3>
          <div className="incorporating-process-grid structure-two-process">
            <article><b>Specific example</b><p>For example, students could learn in science class how reducing plastic use helps protect oceans and wildlife.</p></article>
          </div>
        </section>

        <section className="incorporating-note-section incorporating-template">
          <span>STEP 4 · TEMPLATE 2</span><h3>Use the developed incorporated-response structure</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <b>Template 2</b>
              <p>I agree with <strong>[Name]</strong> because <strong>[reason or explanation]</strong>. For example, <strong>[specific example]</strong>. Although <strong>[Other Name]</strong> raises a valid point that <strong>[opposing idea]</strong>, I still believe <strong>[your evaluation]</strong> because <strong>[counterargument]</strong>. For example, <strong>[specific example]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <article className="writing-sample incorporating-single-model"><span>SAMPLE ESSAY · STANDARD VERSION</span><p>I agree with Benjamin that schools should teach environmental education because students need to understand how their actions affect the planet. Although Emma raises a valid point that students already have busy schedules, environmental education does not necessarily require a separate class. Schools could include topics such as recycling, climate change, and energy conservation in science or social studies lessons. For example, students could learn how reducing plastic use helps protect oceans and wildlife. Therefore, schools can teach environmental responsibility without placing too much additional pressure on students.</p></article>

        <section className="incorporating-note-section incorporating-expressions">
          <span>USEFUL EXPRESSIONS</span><h3>Language for incorporation and evaluation</h3>
          <div className="teacher-expression-grid">
            <article><h4>To acknowledge the other side</h4><ul><li>_____ raises a valid point that …</li><li>_____ is right to point out that …</li><li>I understand _____’s concern that …</li><li>Although _____ argues that …</li><li>While _____’s idea may be helpful, …</li></ul></article>
            <article><h4>To defend the stronger position</h4><ul><li>However, this overlooks the fact that …</li><li>Nevertheless, I believe _____’s idea is more practical because …</li><li>Even so, _____ would have a greater impact because …</li><li>This benefit is limited because …</li><li>In contrast, _____ would benefit a wider range of students.</li></ul></article>
          </div>
        </section>
      </section>
    </section>
  );
}

function IncorporatingLesson1Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const text = `INCORPORATING – LESSON 1
TOEFL Academic Discussion · Intermediate

TOPIC: Should Employees Be Allowed to Work from Home?

PROFESSOR
Many companies now allow employees to work from home. Some people believe remote work improves employees’ lives, while others think working in an office is more effective. Should employees be allowed to work from home? Why or why not?

BENJAMIN
I think employees should be allowed to work from home because they can save commuting time and have more flexible schedules. As a result, they may feel less stressed and become more productive.

EMMA
I believe employees should work in an office because face-to-face communication makes teamwork easier. Employees can share ideas, solve problems quickly, and build stronger relationships with their coworkers.

TEMPLATE 1

I agree with [Name]’s idea. This is because [reason and explanation]. For example, [specific example]. [Other Name] mentions / argues that [opposing idea]. However, [counterargument – solution]. Therefore, [conclusion].

STUDENT SAMPLE ESSAY · TEMPLATE 1

I agree with Benjamin’s idea. This is because remote work can reduce commuting stress and help employees manage their time more efficiently. For example, I used to spend three hours commuting each day, and rush-hour trains were especially crowded. I always felt tired and could not do other things, such as exercise or even make a doctor’s appointment. After my company began allowing employees to work remotely three days a week, my work-life balance improved greatly. Emma mentions that face-to-face communication makes teamwork easier. However, employees can still communicate effectively through video meetings and online collaboration tools. Therefore, remote work can help employees achieve a better work-life balance and become more productive.`;
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-one-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 1</h2><p className="material-version">Should Employees Be Allowed to Work from Home?</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Many companies now allow employees to work from home. Some people believe remote work improves employees’ lives, while others think working in an office is more effective. <strong>Should employees be allowed to work from home? Why or why not?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think employees should be allowed to work from home because they can save commuting time and have more flexible schedules. As a result, they may feel less stressed and become more productive.</p></article>
          <article><span>EMMA</span><p>I believe employees should work in an office because face-to-face communication makes teamwork easier. Employees can share ideas, solve problems quickly, and build stronger relationships with their coworkers.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea. This is because remote work can reduce commuting stress and help employees manage their time more efficiently. For example, I used to spend three hours commuting each day, and rush-hour trains were especially crowded. I always felt tired and could not do other things, such as exercise or even make a doctor’s appointment. After my company began allowing employees to work remotely three days a week, my work-life balance improved greatly. Emma mentions that face-to-face communication makes teamwork easier. However, employees can still communicate effectively through video meetings and online collaboration tools. Therefore, remote work can help employees achieve a better work-life balance and become more productive.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-one-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 1</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article>
            <span>BENJAMIN · WORK FROM HOME</span>
            <h3>Other Clues for Benjamin’s Side</h3>
            <ul>
              <li>Employees can save money on transportation, meals, and work clothes.</li>
              <li>Flexible schedules can make it easier to manage childcare or family responsibilities.</li>
              <li>A quiet home environment may help some employees concentrate better.</li>
              <li>Better work-life balance can reduce stress and prevent burnout.</li>
              <li>Companies can hire talented employees who live far from the office.</li>
            </ul>
          </article>
          <article>
            <span>EMMA · WORK IN AN OFFICE</span>
            <h3>Other Clues for Emma’s Side</h3>
            <ul>
              <li>Face-to-face discussions can reduce misunderstandings.</li>
              <li>Teams can brainstorm ideas and solve urgent problems more quickly.</li>
              <li>New employees can receive training and guidance more easily.</li>
              <li>Regular office contact can strengthen trust and company culture.</li>
              <li>Some employees may feel isolated or become distracted at home.</li>
            </ul>
          </article>
        </div>

      </section>
    </>
  );
}

function IncorporatingLesson2Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-2#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-lesson-two-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-two-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 2</h2><p className="material-version">Should Public Transportation Be Free?</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Some cities are considering making buses and trains free for everyone. Supporters believe this would benefit residents and reduce traffic, while others worry about the cost. <strong>Should public transportation be free? Why or why not?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think public transportation should be free because it would help people save money and encourage them to drive less. This could reduce traffic congestion and air pollution in cities.</p></article>
          <article><span>EMMA</span><p>I do not think public transportation should be completely free because operating buses and trains is expensive. Without ticket income, the government might have to raise taxes or reduce the quality of transportation services.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea. This is because free public transportation would help people save money and reduce the number of cars on the road. For example, more workers might take buses or trains instead of driving to work, which could decrease traffic congestion and air pollution. Emma mentions that operating public transportation is expensive and that the government might have to raise taxes. However, cities could cover some of the cost by charging tourists or using money collected from parking fees. Therefore, making public transportation free for local residents could create cleaner and less crowded cities.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-two-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 2</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article>
            <span>BENJAMIN · FREE PUBLIC TRANSPORTATION</span>
            <h3>Other Clues for Benjamin’s Side</h3>
            <ul>
              <li>Low-income residents, students, and older adults could travel more easily.</li>
              <li>Families could spend less money on fuel, parking, and transportation fares.</li>
              <li>Fewer private cars could reduce traffic congestion during rush hour.</li>
              <li>Lower vehicle emissions could improve air quality in crowded cities.</li>
              <li>Better access to transportation could help people reach jobs, schools, and hospitals.</li>
            </ul>
          </article>
          <article>
            <span>EMMA · KEEP TICKET FARES</span>
            <h3>Other Clues for Emma’s Side</h3>
            <ul>
              <li>Ticket income helps pay for fuel, maintenance, and employees’ salaries.</li>
              <li>The government might have to raise taxes to replace lost fare revenue.</li>
              <li>Free services could become overcrowded, especially during rush hour.</li>
              <li>A lack of funding could lead to fewer routes or less frequent service.</li>
              <li>Discounted fares for residents in need may be fairer than free transportation for everyone.</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}

function IncorporatingLesson3Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-3#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-lesson-three-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-three-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 3</h2><p className="material-version">Improving the Education System</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Over the next few weeks, we are going to explore ways to improve the education system. <strong>Which measure is more important for improving the quality of education: providing more training opportunities for existing teachers or hiring more teachers? Why?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think schools should hire more teachers because smaller classes allow teachers to give students more individual attention. As a result, students can receive better support and improve their academic performance.</p></article>
          <article><span>EMMA</span><p>I believe providing more training opportunities for current teachers is more important. With better training, teachers can learn new teaching methods and manage their classrooms more effectively, improving learning without hiring many new teachers.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid"><article className="discussion-complete-template"><p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p></article></div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea. This is because hiring more teachers can reduce class sizes and allow students to receive more individual attention. For example, a teacher with fewer students can spend more time explaining difficult concepts and giving personal feedback. Emma argues that current teachers should receive more training. However, even well-trained teachers cannot effectively help every student if their classes are too large. Therefore, hiring more teachers is the better solution for improving the quality of education.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-three-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 3</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>
        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article><span>BENJAMIN · HIRE MORE TEACHERS</span><h3>Benjamin Side</h3><ul><li>reduce class size</li><li>give individual attention</li><li>monitor students more closely</li><li>improve classroom discipline</li><li>increase student participation</li><li>improve academic performance</li></ul></article>
          <article><span>EMMA · PROVIDE MORE TRAINING</span><h3>Emma Side</h3><ul><li>learn new teaching methods</li><li>improve classroom management</li><li>use technology effectively</li><li>stay updated with educational trends</li><li>improve teaching quality</li><li>cost-effective in the long term</li></ul></article>
        </div>
        <section className="writing-sample incorporating-lesson-sample">
          <span>ORIGINAL MODEL ESSAY</span>
          <p>In my opinion, employing additional teachers should be prioritized over training to upgrade the education system. The main reason is that it would lead to reduced class sizes and alleviate the workload of each teacher. This would allow teachers to focus on improving the overall quality of education instead of becoming overwhelmed and fatigued, which can adversely affect student learning outcomes.</p>
          <p>Moreover, reducing class sizes can also optimize classroom management and discipline. With fewer students to supervise, teachers can more easily monitor student behavior and intervene in problematic situations.</p>
          <p>For example, research has shown that teachers with smaller classes are better able to provide individual attention to each student, which has been demonstrated to yield elevated academic performance. This is a natural consequence of students taking part in more engaging lessons within smaller-sized classes.</p>
        </section>
      </section>
    </>
  );
}

function UniversitySpendingWritingMaterial() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=university-spending#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".discussion-student-page");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };
  return (
    <>
    <section className="full-material writing-material discussion-student-page" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>STUDENT PAGE · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 1 – University Spending</h2>
        </div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
        </div>
      </div>
      <p className="instructions">Read the professor’s question and the two classmates’ responses. Then use the basic structure to plan a response that contributes to the academic discussion. In the test, you will have 10 minutes. An effective response will contain at least 100 words.</p>
      <section className="discussion-professor">
        <span>PROFESSOR</span>
        <p>Funding for education is a really hot topic nowadays, so today we’re going to talk about how universities use their limited resources. In the discussion board, please respond to the following question: <strong>Should universities prioritize funding academic facilities like libraries, or is it okay to spend just as much money on sports and athletic programs?</strong></p>
      </section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article>
          <span>RACHEL</span>
          <p>I think universities should prioritize funding for libraries. Libraries are essential for academic research, and they provide students with access to information and resources that they might not have otherwise. Investing in libraries can also help attract and retain the most talented professors, which can ultimately benefit the universities as a whole. Sports, on the other hand, appeal to just a few people.</p>
        </article>
        <article>
          <span>MIKE</span>
          <p>While I agree that libraries are important, I think that sports programs should also be a priority for universities. Sports can bring the campus community together, even if that just means they attend sports and cheer for their favorite athletes. Meanwhile, among the athletes themselves, sports promote teamwork and leadership skills. Additionally, successful sports programs can generate revenue for the university and boost its reputation.</p>
        </article>
      </div>
      <section className="discussion-template">
        <span>BASIC ESSAY STRUCTURE</span>
        <h3>Combine Agreement + Counterargument</h3>
        <div className="discussion-template-steps">
          <article><b>1. Give your opinion</b><p>I agree with __________’s opinion because ______________________________.</p></article>
          <article><b>2. Support the opinion</b><p>He/She mentions that ________________________________________________.</p><p>I would add that _________________________________________________.</p></article>
          <article><b>3. Give an example</b><p>For example, _____________________________________________________.</p><p>As a result, ______________________________________________________.</p></article>
          <article><b>4. Add a counterargument</b><p>__________ <strong>raises a valid point that / argues that</strong> _________________________________.</p><p>However, _________________________________________________________.</p></article>
        </div>
        <div className="discussion-complete-template">
          <b>Complete Template</b>
          <p>I agree with <u>__________</u>’s opinion because <u>____________________</u>. He/She mentions that <u>____________________</u>. I would add that <u>____________________</u>. For example, <u>____________________</u>. As a result, <u>____________________</u>. <u>__________</u> <strong>raises a valid point that / argues that</strong> <u>____________________</u>. However, <u>____________________</u>.</p>
        </div>
      </section>
    </section>
    <section className="full-material writing-material discussion-samples-page">
      <div className="material-title-row">
        <div>
          <span>SAMPLE ESSAYS · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 1 – University Spending</h2>
        </div>
        <button onClick={() => printDiscussionWriting("samples")}>Print sample essays</button>
      </div>
      <p className="instructions">Use these models after students have completed the student page. Each response combines agreement, support, an example, and a counterargument.</p>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 1 · PRIORITIZE ACADEMIC FACILITIES</span>
        <p>I agree with Rachel’s opinion because universities should prioritize academic facilities. She mentions that libraries give students access to information and research resources. I would add that modern libraries also provide technology, quiet study spaces, and academic support that can benefit the whole student body. For example, students who cannot afford expensive databases or a quiet place to study at home can use these services on campus. Mike raises a valid point that athletic events bring people together. However, universities can build school spirit through more cost-effective activities, such as campus festivals, instead of spending a large amount of money on one football team.</p>
      </section>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 2 · SUPPORT ATHLETIC PROGRAMS</span>
        <p>I agree with Mike’s opinion that universities should provide strong financial support for athletic programs. He mentions that sports can unite the campus community, and I would add that successful teams often maintain graduates’ connection to their university. For example, alumni may return to watch important games, donate money, and support student scholarships. Rachel raises a valid point that libraries benefit a large number of students. However, funding does not have to be an either-or choice. Revenue from ticket sales, sponsorships, and broadcasts can help athletic programs cover some of their own costs while the university continues investing in essential academic facilities.</p>
      </section>
    </section>
    <section className="full-material writing-material discussion-teacher-page">
      <div className="material-title-row">
        <div>
          <span>TEACHER’S PAGE · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 1 – Teacher’s Clues &amp; Useful Expressions</h2>
        </div>
        <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
      </div>
      <div className="discussion-viewpoints teacher-opinion-clues">
        <article>
          <span>RACHEL · PRIORITIZE ACADEMIC FACILITIES</span>
          <h3>Other Clues for Rachel’s Opinion</h3>
          <ul>
            <li>Libraries give all students access to books, journals, databases, technology, and quiet study spaces.</li>
            <li>Better academic facilities can improve research and the overall quality of education.</li>
            <li>Strong libraries and laboratories may attract talented students and professors.</li>
            <li>Academic resources benefit the whole student body, while expensive athletic programs directly serve fewer students.</li>
          </ul>
        </article>
        <article>
          <span>MIKE · SUPPORT ATHLETIC PROGRAMS</span>
          <h3>Other Clues for Mike’s Opinion</h3>
          <ul>
            <li>Sports create school spirit and bring students, staff, alumni, and local supporters together.</li>
            <li>Student athletes develop teamwork, discipline, leadership, time-management skills, and healthy habits.</li>
            <li>Successful teams can attract applicants and strengthen the university’s public reputation.</li>
            <li>Ticket sales, sponsorships, broadcasts, and alumni donations may generate revenue for the university.</li>
          </ul>
        </article>
      </div>
      <section className="teacher-useful-expressions">
        <span>USEFUL EXPRESSIONS</span>
        <h3>Language for Building the Response</h3>
        <div className="teacher-expression-grid">
          <article>
            <h4>Agreeing &amp; Supporting</h4>
            <ul>
              <li>I agree with ___’s opinion that …</li>
              <li>___ makes a convincing point about …</li>
              <li>Another important consideration is that …</li>
              <li>This should be a priority because …</li>
            </ul>
          </article>
          <article>
            <h4>Examples &amp; Results</h4>
            <ul>
              <li>A good example of this is …</li>
              <li>For instance, investing in ___ can …</li>
              <li>This gives students access to …</li>
              <li>As a result, the university can …</li>
            </ul>
          </article>
          <article>
            <h4>Counterarguments</h4>
            <ul>
              <li>___ raises a valid point that …</li>
              <li>Although ___ argues that …, I believe …</li>
              <li>However, there are more cost-effective ways to …</li>
              <li>Nevertheless, this does not necessarily mean that …</li>
            </ul>
          </article>
          <article>
            <h4>Topic-Specific Language</h4>
            <ul>
              <li>prioritize / allocate funding for academic facilities</li>
              <li>provide access to academic resources</li>
              <li>strengthen the campus community / promote school spirit</li>
              <li>generate revenue / boost the university’s reputation</li>
            </ul>
          </article>
        </div>
      </section>
      <section className="writing-sample original-tab6-sample">
        <span>ORIGINAL SAMPLE ESSAY · GOOGLE DOC TAB 6</span>
        <p>In my opinion, universities should spend more money on academic facilities. I’m convinced that they also help schools recruit the best possible students, which improves their whole academic environment. Everyone enjoys classes a lot when their classmates are intelligent and devoted to their studies, so this seems like an obvious choice to make. Mike raised the relevant point that athletic events bring people close together, but he didn’t mention that there are other ways to do that which are much more affordable. For example, organizing a campus festival is a more cost-effective way to help students bond than funding an entire football team.</p>
      </section>
    </section>
    </>
  );
}

function AnimalsInZoosWritingMaterial() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=animals-in-zoos#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".discussion-student-page");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };
  return (
    <>
    <section className="full-material writing-material discussion-student-page" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>STUDENT PAGE · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 2 – Animals in Zoos</h2>
        </div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
        </div>
      </div>
      <p className="instructions">Read the professor’s question and the two classmates’ responses. Then use the basic structure to plan a response that contributes to the academic discussion. In the test, you will have 10 minutes. An effective response will contain at least 100 words.</p>
      <section className="discussion-professor">
        <span>PROFESSOR</span>
        <p>Animal rights are grounded in legal and moral principles, and they have inspired an ongoing debate in biology. One issue that continually arises is whether animals should be kept in zoos. Some people argue that zoos protect animals, while others insist that animals should live in their natural habitats. <strong>What do you think about zoos? Are they beneficial or harmful to animals? Why?</strong></p>
      </section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article>
          <span>KIM</span>
          <p>I think zoos are beneficial to animals. For one thing, zoos offer veterinary care for sick animals that have been injured or abandoned in the wild. Zoos also provide a safe environment for endangered species to breed and have saved many species from extinction. Modern zoos emphasize conservation and education, and they offer many opportunities to learn about the animals there.</p>
        </article>
        <article>
          <span>DAVID</span>
          <p>I strongly disagree with Kim’s claim that zoos prioritize conservation and education. In my opinion, they are operated mainly to entertain people at the expense of animals. Animals confined in zoos do not have the space that they would have in their natural habitats. Their small exhibition areas are designed to help visitors see them, not to allow the animals to live and behave as they would in the wild.</p>
        </article>
      </div>
      <section className="discussion-template">
        <span>BASIC ESSAY STRUCTURE</span>
        <h3>Combine Agreement + Counterargument</h3>
        <div className="discussion-template-steps">
          <article><b>1. Give your opinion</b><p>I agree with __________’s opinion because ______________________________.</p></article>
          <article><b>2. Support the opinion</b><p>He/She mentions that ________________________________________________.</p><p>I would add that _________________________________________________.</p></article>
          <article><b>3. Give an example</b><p>For example, _____________________________________________________.</p><p>As a result, ______________________________________________________.</p></article>
          <article><b>4. Add a counterargument</b><p>__________ <strong>raises a valid point that / argues that</strong> _________________________________.</p><p>However, _________________________________________________________.</p></article>
        </div>
        <div className="discussion-complete-template">
          <b>Complete Template</b>
          <p>I agree with <u>__________</u>’s opinion because <u>____________________</u>. He/She mentions that <u>____________________</u>. I would add that <u>____________________</u>. For example, <u>____________________</u>. As a result, <u>____________________</u>. <u>__________</u> <strong>raises a valid point that / argues that</strong> <u>____________________</u>. However, <u>____________________</u>.</p>
        </div>
      </section>
    </section>
    <section className="full-material writing-material discussion-samples-page">
      <div className="material-title-row">
        <div>
          <span>SAMPLE ESSAYS · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 2 – Animals in Zoos</h2>
        </div>
        <button onClick={() => printDiscussionWriting("samples")}>Print sample essays</button>
      </div>
      <p className="instructions">Compare two complete responses. Notice how each writer supports one classmate’s position and answers the opposing viewpoint.</p>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 1 · ZOOS ARE HARMFUL</span>
        <p>I agree with David’s opinion. He mentions that zoos do not give animals enough space. For example, when I visited a zoo with my family, I saw killer whales living in a very small enclosure. They repeatedly struck their heads against the wall, which appeared to be a sign of stress. Kim argues that zoos provide opportunities to learn about animals. However, zoos are not always the best places for education because visitors cannot observe animals hunting, roaming, or behaving naturally. Documentaries can show animals in their real habitats and provide more detailed information about their diets, social behavior, and survival skills.</p>
      </section>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 2 · ZOOS ARE BENEFICIAL</span>
        <p>I agree with Kim’s opinion. He mentions that zoos provide safe environments where endangered species can breed and sick animals can receive care. For example, polar bears are losing their natural habitats because Arctic ice is melting as a result of global warming. Well-managed zoos can protect some of these animals, provide veterinary treatment, and support breeding programs. David raises a valid concern that zoos may not give animals enough space. However, many modern zoos are creating larger, more natural environments, such as safari parks and spacious aquatic habitats, to reduce animals’ stress and improve their quality of life.</p>
      </section>
    </section>
    <section className="full-material writing-material discussion-teacher-page">
      <div className="material-title-row">
        <div>
          <span>TEACHER’S PAGE · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 2 – Teacher’s Clues &amp; Useful Expressions</h2>
        </div>
        <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
      </div>
      <div className="discussion-viewpoints teacher-opinion-clues">
        <article>
          <span>KIM · ZOOS ARE BENEFICIAL</span>
          <h3>Other Clues for Kim’s Opinion</h3>
          <ul>
            <li>Rescue centers can protect injured or orphaned animals that could not survive in the wild.</li>
            <li>Scientists can study animal health and reproduction, then use the findings in wildlife-conservation programs.</li>
            <li>Seeing endangered animals in person can make visitors care more about habitat loss and support conservation.</li>
            <li>Carefully managed breeding programs can increase endangered populations and sometimes return animals to protected habitats.</li>
          </ul>
        </article>
        <article>
          <span>DAVID · ZOOS ARE HARMFUL</span>
          <h3>Other Clues for David’s Opinion</h3>
          <ul>
            <li>Captive animals may lose natural skills such as hunting, migrating, finding food, and raising their young.</li>
            <li>Unnatural spaces can cause stress behaviors, including pacing, rocking, or repeatedly striking enclosure walls.</li>
            <li>When ticket sales are the priority, popular animals may receive attention while less attractive endangered species are ignored.</li>
            <li>Many zoo-born animals can never be released, so breeding them does not always restore wild populations.</li>
          </ul>
        </article>
      </div>
      <section className="teacher-useful-expressions">
        <span>USEFUL EXPRESSIONS</span>
        <h3>Language for Building the Response</h3>
        <div className="teacher-expression-grid">
          <article>
            <h4>Agreeing &amp; Supporting</h4>
            <ul>
              <li>I agree with ___’s opinion that …</li>
              <li>___ makes a convincing point about …</li>
              <li>Another important point is that …</li>
              <li>This is especially important because …</li>
            </ul>
          </article>
          <article>
            <h4>Examples &amp; Results</h4>
            <ul>
              <li>A good example of this is …</li>
              <li>For instance, well-managed zoos can …</li>
              <li>This can lead to …</li>
              <li>As a result, animals may …</li>
            </ul>
          </article>
          <article>
            <h4>Counterarguments</h4>
            <ul>
              <li>___ raises a valid point that …</li>
              <li>Although ___ argues that …, I believe …</li>
              <li>However, this concern can be addressed by …</li>
              <li>Nevertheless, this does not necessarily mean that …</li>
            </ul>
          </article>
          <article>
            <h4>Topic-Specific Language</h4>
            <ul>
              <li>provide veterinary care / protect endangered species</li>
              <li>support breeding and conservation programs</li>
              <li>recreate more natural habitats / improve animals’ quality of life</li>
              <li>show signs of stress / prioritize entertainment over animal welfare</li>
            </ul>
          </article>
        </div>
      </section>
      <section className="writing-sample original-tab7-sample">
        <span>ORIGINAL SAMPLE ESSAY 1 · GOOGLE DOC TAB 7</span>
        <p>I agree with David’s opinion. He mentions that zoo do not have the space enough to animal. In my case, I went to the zoo with my family last week. I saw three killer whales that live in a small space. They often show stressful behavior such as striking their head toward the wall. Some experts say that Killer whales living in a zoo, whose life expectancy is shorter than those living in the wilds.</p>
        <p>Kim mentions that zoos provide many chances to learn about the animals. However, zoos are not a good place to educate. We can see them real animals but we cannot see their wilderness because they can’t run, or hunt in the zoos. If you want to learn about an animal, documentaries are better sources. There are many points of animal’s diet or hunting.</p>
      </section>
      <section className="writing-sample original-tab7-sample">
        <span>ORIGINAL SAMPLE ESSAY 2 · GOOGLE DOC TAB 7</span>
        <p>I agree with Kim’s opinion. He mentions that zoos provide safe environment for endangered species to breed and care for sick animals. For example, Now polar bears do not have a place to live in. Polar bear’s habitat are melting because of global warming. So zoos are helping a polar bear to breed well and they also care many other endangered animals.</p>
        <p>David mentions that zoos does not have the space to enough to animals. However, recently, zoos are making large spaces for animals to reduce their stresses such as safaris and aquariums. There are also similar with their habitats.</p>
      </section>
    </section>
    </>
  );
}

function EmailWritingLesson1Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=email-writing-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 1 – Volunteer Club Invitation</h2></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={() => printEmailWriting("student")}>Print student page</button>
          </div>
        </div>
        <section className="email-task-box">
          <span>TOEFL EMAIL TASK</span>
          <p>You will have <strong>seven minutes</strong> to read the instructions and write the email.</p>
          <p>You are a member of the university Volunteer Club. The club is looking for new members this semester, and you want to invite your classmates to join.</p>
          <p><strong>Write an email to your classmate, Gabriel.</strong> In your email, do the following:</p>
          <ul><li>Explain the purpose of the Volunteer Club.</li><li>Describe the main activities of the club.</li><li>Provide the date, time, and location of the first meeting.</li></ul>
        </section>
        <section className="email-form-section">
          <div className="section-kicker">STUDENT WRITING FORM</div><h3>Build Your Email in Five Parts</h3>
          <div className="email-form-grid">
            <article><b>1. Greeting</b><p>Hi Gabriel,</p></article>
            <article><b>2. Friendly Opening</b><p>How’s your week going?</p><div className="email-writing-line" /></article>
            <article><b>3. Purpose</b><p>I’m writing because our university’s Volunteer Club is __________.</p><div className="email-writing-line" /></article>
            <article><b>4. Details</b><p>We usually __________. Our first meeting is __________ at __________ in __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
            <article><b>5. Friendly Closing</b><p>It would be great if you could join us!</p><p>Best,<br />__________</p></article>
          </div>
        </section>
        <section className="email-samples student-email-sample">
          <article><span>SAMPLE 1</span><div className="email-paper">
            <p>Hi Gabriel,</p>
            <p>How’s your week going? I’m writing because our university’s Volunteer Club is looking for new members. Basically, the club is all about giving back to the community and helping people nearby.</p>
            <p>We do a lot of different things, like spending time with children at local schools or helping out at the city park. It’s a lot of fun and a great way to meet people outside of class.</p>
            <p>Our first meeting is this Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. It would be great if you could make it!</p>
            <p>Best,<br />Lee</p>
          </div></article>
        </section>
      </section>

      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 1 – Clues &amp; Sample Emails</h2></div>
          <button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button>
        </div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Purpose</h3><ul><li>give back to the local community</li><li>help people who need support</li><li>make the neighborhood a better place</li><li>bring students together through service</li></ul></section>
          <section><h3>Clues: Activities</h3><ul><li>tutor younger students</li><li>organize food or clothing drives</li><li>help at local schools</li><li>clean parks or public spaces</li><li>visit elderly people</li></ul></section>
          <section><h3>Clues: Meeting Details</h3><ul><li>Friday, May 1st</li><li>5:00 p.m.</li><li>Student Hall, Room 202</li><li>invite Gabriel in a friendly way</li></ul></section>
          <section><h3>Useful Expressions</h3><ul><li>I’m writing because …</li><li>The club is all about …</li><li>We do things like …</li><li>Our first meeting will be held …</li><li>You should definitely swing by if you’re free.</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students must cover all three task points.</li><li>Use a friendly tone because the recipient is a classmate.</li><li>Keep the opening and closing short so there is enough time for the required details.</li><li>Encourage clear paragraphs: purpose, activities, then meeting information.</li></ul></section>
        <section className="email-samples">
          <article><span>SAMPLE 1 · BASIC FLOW</span><div className="email-paper"><p>Hi Gabriel,</p><p>How’s your week going? I’m writing because our university’s Volunteer Club is looking for new members. Basically, the club is all about giving back to the community and helping people nearby.</p><p>We do a lot of different things, like spending time with children at local schools or helping out at the city park. It’s a lot of fun and a great way to meet people outside of class.</p><p>Our first meeting is this Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. It would be great if you could make it!</p><p>Best,<br />Lee</p></div></article>
          <article><span>SAMPLE 2 · NATURAL FLOW</span><div className="email-paper"><p>Hi Gabriel,</p><p>How’s your week going? I’m writing because I’m part of the Volunteer Club on campus, and we’re trying to recruit some new faces this term. The whole point of the club is to tackle local issues and make the neighborhood a bit better.</p><p>We’re usually pretty busy with activities like organizing food drives or tutoring younger students. It’s honestly rewarding, and it looks good on a résumé, too!</p><p>Anyway, we’re having a kickoff meeting on Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. You should definitely swing by if you’re free.</p><p>Catch you later,<br />Lee</p></div></article>
        </section>
      </section>
    </>
  );
}

function RecommendationLesson1Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=recommendation-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const sampleOne = <div className="email-paper"><p>Hi Zack,</p><p>It’s so exciting to hear that you’re visiting my city next month! Let me recommend some local places to help you enjoy your trip.</p><p>First, you don’t want to miss Gyeongbokgung Palace in the center of Seoul. You should also check out the trendy streets and fashion stores in Hongdae. You can watch street performances and live shows there, too.</p><p>For food, I recommend trying Korean barbecue. I’ll text you the location of a restaurant that my family often visits. You’re going to love the grilled pork belly and side dishes.</p><p>Finally, one useful tip is to carry a little cash. Cards are widely accepted, but some street markets and smaller shops still prefer cash. I hope this helps you plan your trip!</p><p>Best,<br />Lee</p></div>;
  const sampleTwo = <div className="email-paper"><p>Hi Zack,</p><p>I’m so excited to hear that you’re finally visiting New Zealand! If you enjoy the outdoors, you must visit Aoraki / Mount Cook. It is the country’s highest mountain, and the view of the snow-capped peaks reflected in the glacier lakes is absolutely breathtaking. Even if you aren’t an experienced climber, the walking tracks around the base are very accessible.</p><p>For food, you should visit a local bakery and try a mince-and-cheese pie, which is a classic Kiwi favorite. For dessert, don’t miss hokey pokey ice cream—vanilla ice cream mixed with crunchy honeycomb pieces.</p><p>Finally, the weather can be unpredictable, so pack several layers and always carry a waterproof jacket. The sun is also very strong, even on cloudy days, so remember to use sunscreen.</p><p>I hope you have an amazing trip!</p><p>Best,<br />Lee</p></div>;
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page recommendation-student-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 1</h2></div>
          <div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div>
        </div>
        <section className="email-task-box"><span>TOEFL EMAIL TASK · TRIP 1</span><p>Your close friend Zack is planning to visit your city for the first time next month. He has asked you for recommendations to make his trip enjoyable.</p><p><strong>Write an email to Zack.</strong> In your email, do the following:</p><ul><li>Recommend places he should visit.</li><li>Suggest local food he should try.</li><li>Give advice for traveling in your country.</li></ul></section>
        <section className="email-form-section"><div className="section-kicker">STUDENT WRITING FORM</div><h3>Plan Your Recommendation Email</h3><div className="email-form-grid">
          <article><b>1. Greeting &amp; Opening</b><p>Hi Zack,<br />I’m so excited that you’re visiting __________!</p></article>
          <article><b>2. Places</b><p>You should visit __________ because __________.</p><div className="email-writing-line" /></article>
          <article><b>3. Local Food</b><p>I recommend trying __________. It is __________.</p><div className="email-writing-line" /></article>
          <article><b>4. Travel Advice</b><p>One useful tip is to __________. Also, remember to __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
          <article><b>5. Closing</b><p>I hope you have an amazing trip!</p><p>Best,<br />__________</p></article>
        </div></section>
        <section className="email-samples"><article><span>SAMPLE 1 · KOREA</span>{sampleOne}</article><article><span>SAMPLE 2 · NEW ZEALAND</span>{sampleTwo}</article></section>
      </section>

      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 1 · Clues &amp; Samples</h2></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Places</h3><ul><li>a traditional palace or temple</li><li>a famous mountain or national park</li><li>a shopping or entertainment district</li><li>a museum, market, beach, or scenic viewpoint</li></ul></section>
          <section><h3>Clues: Local Food</h3><ul><li>a popular barbecue restaurant</li><li>street food at a traditional market</li><li>a local bakery or regional specialty</li><li>a traditional dessert or ice cream flavor</li></ul></section>
          <section><h3>Clues: Travel Advice</h3><ul><li>carry some cash</li><li>use public transportation</li><li>pack for changing weather</li><li>bring sunscreen or a waterproof jacket</li></ul></section>
          <section><h3>Useful Recommendation Language</h3><ul><li>You don’t want to miss …</li><li>You should definitely check out …</li><li>I highly recommend trying …</li><li>One useful tip is to …</li><li>Remember to …</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students should clearly cover places, food, and travel advice.</li><li>Each recommendation should include a short reason or useful detail.</li><li>Use a warm, friendly tone because Zack is a close friend.</li><li>Organize the email into short paragraphs so it is easy to follow.</li></ul></section>
        <section className="email-samples"><article><span>SAMPLE 1 · KOREA</span>{sampleOne}</article><article><span>SAMPLE 2 · NEW ZEALAND</span>{sampleTwo}</article></section>
      </section>
    </>
  );
}

function RecommendationLesson2Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=recommendation-lesson-2#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const levelTwo = <div className="email-paper"><p>Hi Daniel,</p><p>I was so happy to hear that you’re planning a special dinner for your family this weekend. If you’re looking for a unique place in the neighborhood, I highly recommend a restaurant called The Green Garden.</p><p>I think it’s a perfect choice for a celebration because of its incredible atmosphere. The restaurant uses soft, colorful lighting that changes with each course, and it plays relaxing ambient sounds that make you feel as if you’re dining in nature. It creates a calm and sophisticated environment that your family will definitely enjoy.</p><p>When you go, you should try their sweet-and-sour pork. It has a perfectly crispy texture on the outside and a balanced sauce that isn’t too heavy. I also suggest ordering the steamed vegetable dumplings, which are a great starter for a big group.</p><p>I’m sure you’ll have a memorable evening there. Have a wonderful time with your family!</p><p>Best regards,<br />Lee</p></div>;
  const levelThree = <div className="email-paper"><p>Dear Daniel,</p><p>I was thrilled to hear that you’re organizing a special dinner for your family this weekend! Given the importance of the occasion, I highly suggest booking a table at The Green Garden, a local gem known for its exceptional atmosphere.</p><p>What sets this restaurant apart is its unique sensory design. It uses subtle, dynamic lighting that changes with the timing of each course, complemented by soothing ambient sounds that create a tranquil natural atmosphere. This combination produces a sophisticated yet intimate setting that would be ideal for a meaningful family gathering.</p><p>Regarding the menu, I suggest prioritizing the signature sweet-and-sour pork. It is renowned for the contrast between its perfectly crisp exterior and its rich, well-balanced sauce. For a shared dish, the locally sourced vegetable platter is also an excellent accompaniment.</p><p>I’m confident that your family will find the experience truly memorable. Please let me know if you decide to go—I’d love to hear your thoughts!</p><p>Warm regards,<br />Lee</p></div>;
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page recommendation-student-page" id="selected-material">
        <div className="material-title-row"><div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 2</h2></div><div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div></div>
        <section className="email-task-box"><span>TOEFL EMAIL TASK · RESTAURANT</span><p>Your friend Daniel is planning a special family dinner this weekend. He has asked whether there are any good restaurants in the neighborhood.</p><p><strong>Write an email to Daniel.</strong> In your email, do the following:</p><ul><li>Recommend a restaurant for the special dinner.</li><li>Explain why it is a good choice for the occasion.</li><li>Suggest dishes that Daniel and his family should try.</li></ul></section>
        <section className="email-form-section"><div className="section-kicker">STUDENT WRITING FORM</div><h3>Plan Your Restaurant Recommendation</h3><div className="email-form-grid">
          <article><b>1. Greeting &amp; Opening</b><p>Hi Daniel,<br />I was happy to hear that __________.</p></article>
          <article><b>2. Restaurant</b><p>I highly recommend __________.</p><div className="email-writing-line" /></article>
          <article><b>3. Why It Fits</b><p>It’s a great choice because __________.</p><div className="email-writing-line" /></article>
          <article><b>4. Dishes</b><p>You should try __________. I also suggest __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
          <article><b>5. Closing</b><p>I hope you have a memorable evening!</p><p>Best,<br />__________</p></article>
        </div></section>
        <section className="email-samples student-email-sample"><article><span>SAMPLE 1 · LEVEL 2</span>{levelTwo}</article></section>
      </section>
      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 2 · Clues &amp; Samples</h2></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Restaurant</h3><ul><li>a quiet Italian restaurant</li><li>a traditional Korean restaurant</li><li>a family-style Chinese restaurant</li><li>a local restaurant with private rooms</li></ul></section>
          <section><h3>Clues: Why It Is Suitable</h3><ul><li>a calm and elegant atmosphere</li><li>friendly service and comfortable seating</li><li>enough space for a family group</li><li>a special menu for celebrations</li></ul></section>
          <section><h3>Clues: Dishes</h3><ul><li>a signature main dish</li><li>dumplings or soup as a starter</li><li>a shared vegetable or meat platter</li><li>a popular dessert</li></ul></section>
          <section><h3>Useful Recommendation Language</h3><ul><li>I highly recommend …</li><li>It would be a perfect choice because …</li><li>What sets this restaurant apart is …</li><li>You should definitely try …</li><li>I also suggest ordering …</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students should clearly name a restaurant and connect it to the special occasion.</li><li>Give at least one specific reason about atmosphere, service, or seating.</li><li>Recommend two dishes and briefly describe one of them.</li><li>Keep the tone friendly and enthusiastic.</li></ul></section>
        <section className="email-samples"><article><span>LEVEL 2 SAMPLE</span>{levelTwo}</article><article><span>LEVEL 3 SAMPLE</span>{levelThree}</article></section>
      </section>
    </>
  );
}

const quiz = [
  { q: "Why does Sydelle suddenly become important to the other heirs?", a: ["She knows where Westing hid his money.", "She made a copy of the will in shorthand.", "She saw the murderer leave the mansion.", "She owns every pair’s clues.", "She was Westing’s private secretary."] },
  { q: "What does Chris begin to suspect about some clue words?", a: ["They may point to the names of heirs.", "They form Westing’s factory address.", "They describe the room where Westing died.", "They give directions to a key.", "They must be read in a mirror."] },
  { q: "What does Theo suggest the heirs should do with their clues?", a: ["Destroy them.", "Give them to Judge Ford.", "Pool them so everyone can study the full set.", "Trade them only for money.", "Send them to a newspaper."] },
  { q: "Why does Doug doubt Theo’s plan will work?", a: ["He thinks the clues are meaningless.", "He believes the heirs are too greedy to share.", "He fears the police will stop the game.", "He wants to leave Sunset Towers.", "He has lost his clues."] },
  { q: "What makes Judge Ford question whether Westing was actually murdered?", a: ["Westing had no enemies.", "No body was found.", "A powerful man like Westing could have arranged protection.", "The will never mentions a murderer.", "The police arrested a suspect."] },
  { q: "What does Judge Ford believe may be true about one heir?", a: ["The heir committed some other wrong against Westing.", "The heir wrote the will.", "The heir does not want the inheritance.", "The heir solved every clue.", "The heir plans to leave the country."] },
  { q: "Why does Judge Ford decide to investigate the heirs?", a: ["She wants to win before Sandy.", "She wants justice, not revenge, to guide the result.", "She wants to prove the will is illegal.", "She wants to help Grace.", "She wants to publish a story."] },
  { q: "What do Angela and Sydelle discover at Sydelle’s apartment?", a: ["The clues have been replaced.", "A stranger is waiting.", "The door is open and Sydelle’s notebook is gone.", "The apartment is empty.", "A message from Westing is on the table."] },
  { q: "How do the tenants begin communicating publicly in Sunset Towers?", a: ["They leave notes on the elevator wall.", "They use the intercom.", "They meet in the lobby.", "They send letters through Crow.", "They post in the restaurant."] },
  { q: "Why do Angela and Sydelle plan to dress alike at Judge Ford’s party?", a: ["To confuse Grace.", "To test their idea about twins.", "To hide from the thief.", "To look like Westing’s daughters.", "To distract the heirs."] },
];

function LiteratureMaterial({ kind }: { kind: string }) {
  return (
    <section className={`full-material ${kind === "Vocabulary Test" ? "one-page-vocab-test-material" : ""}`} id="selected-material">
      <div className="material-title-row">
        <div><span>THE WESTING GAME · CHAPTER 8</span><h2>{kind}</h2></div>
        <button onClick={() => printCurrentPage()}>Print this material</button>
      </div>

      {kind === "Vocabulary List" && (
        <>
          <p className="instructions">Study the ten advanced words and their meanings before taking the vocabulary test.</p>
          <div className="vocab-table" role="table" aria-label="Chapter 8 vocabulary">
            <div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>
            {vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}
          </div>
        </>
      )}

      {kind === "Vocabulary Test" && (
        <div className="vocabulary-test">
          <section className="test-part"><span>PART A</span><h3>Write the English Definition</h3><p>Write the English definition of each word.</p>
            {vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}
          </section>
          <section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>
            {vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}
          </section>
          <section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How might a <strong>clandestine</strong> act or a deliberate <strong>subterfuge</strong> incriminate one of the heirs? Explain in 2–3 sentences.</p><div className="writing-lines long-answer" /></section>
        </div>
      )}

      {kind === "Quiz" && (
        <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>
      )}

      {kind === "Short Answer" && (
        <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 8.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>Why is Sydelle’s notebook valuable to the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>Compare Theo’s approach to the game with Judge Ford’s approach. What does each person want to do?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>How does the theft of Sydelle’s notebook increase suspicion and tension among the heirs?</h3><div className="writing-lines" /></li></ol></>
      )}

      {kind === "Essay" && (
        <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt with your group.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does Sydelle change from an ignored tenant into an important heir?</li><li>Compare cooperation and competition in Chapter 8.</li><li>How does the stolen notebook create suspense?</li><li>Why is Judge Ford concerned about justice rather than revenge?</li><li>How does the “twin” idea show the importance of wordplay in the game?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Should the heirs share their clues? Explain why or why not.</li><li>Can a competition be fair when the prize is extremely valuable?</li></ol></div></div><div className="writing-lines long" /></>
      )}

      {kind === "Teacher Materials" && (
        <div className="teacher-key">
          <h3>Vocabulary Test Key</h3><p><strong>Part A:</strong> Accept the English definitions or accurate Korean meanings from the vocabulary list.</p><p><strong>Part C sample:</strong> A clandestine theft could incriminate an heir because it shows secret access to Sydelle’s apartment and a motive to obtain her transcription. However, the act might also be a subterfuge designed to make an innocent person appear guilty.</p>
          <h3>Quiz Answer Key</h3><div className="answer-strip">{["1. B", "2. A", "3. C", "4. B", "5. C", "6. A", "7. B", "8. C", "9. A", "10. B"].map((answer) => <b key={answer}>{answer}</b>)}</div>
          <h3>Short-Answer Sample Answers</h3>
          <ol><li>Sydelle’s notebook contains her shorthand copy of the will. The exact wording may contain clues that the heirs cannot remember.</li><li>Theo wants the heirs to cooperate by pooling their clues. Judge Ford prefers to investigate independently so that justice—not Westing’s revenge—guides the outcome.</li><li>The theft proves that someone will invade another heir’s private space to gain an advantage. It makes the heirs less willing to trust one another.</li></ol>
          <h3>Teaching Notes</h3><ul><li>Focus: cooperation versus competition, justice versus revenge, and rising suspense.</li><li>Ask students to support each answer with a Chapter 8 event.</li><li>Simpler version: give students the word bank <em>notebook, will, clues, trust, justice</em>.</li></ul>
          <h3>Essay Talking Points</h3><p>Strong responses should explain how the notebook changes Sydelle’s social position, how secrecy increases tension, and how Judge Ford introduces a moral question about the game.</p>
        </div>
      )}
    </section>
  );
}

const chapter7Vocabulary = [
  ["stipulation", "a condition or requirement stated in an agreement", "규정, 조건"],
  ["beneficiary", "a person who receives money or property", "수혜자, 상속인"],
  ["disburse", "to pay out money from a fund", "지급하다"],
  ["forfeit", "to lose or give up something as a penalty", "몰수당하다, 포기하다"],
  ["incompetence", "lack of the ability needed to do something successfully", "무능력"],
  ["contemplate", "to think carefully about something", "숙고하다"],
  ["scrutinize", "to examine something very carefully", "면밀히 조사하다"],
  ["ambiguous", "having more than one possible meaning", "모호한"],
  ["implicate", "to show that someone may be involved in wrongdoing", "연루시키다"],
  ["adversary", "a person or group that competes against another", "상대, 적수"],
];

const chapter7Quiz = [
  { q: "How many teams of heirs are formed?", a: ["Four", "Six", "Eight", "Ten", "Sixteen"] },
  { q: "Which pair is absent when the teams are announced?", a: ["Jake Wexler and Madame Hoo", "Turtle and Flora Baumbach", "Judge Ford and Sandy", "Angela and Sydelle", "Crow and Otis Amber"] },
  { q: "How much money does each team present receive?", a: ["$1,000", "$5,000", "$10,000", "$20,000", "$100,000"] },
  { q: "What does each team receive with its money?", a: ["A key to the mansion", "A set of word clues", "A copy of Westing’s diary", "A map of Sunset Towers", "A list of suspects"] },
  { q: "Why do Angela and Sydelle pay close attention to the other heirs?", a: ["They want to identify every chess player.", "They hope to learn the other teams’ clues.", "They plan to leave the game.", "They suspect the lawyer is lying.", "They want to protect Turtle."] },
  { q: "What unusual name does Otis use for his partnership with Crow?", a: ["Doctor and Judge", "Mother and Son", "King Amber and Queen Crow", "North and South", "Sun and Moon"] },
  { q: "What important request does Ed Plum refuse?", a: ["A larger check", "A different partner", "A copy of the will", "Permission to leave", "A police investigation"] },
  { q: "Why is Sydelle’s shorthand especially valuable?", a: ["It records the wording of the will.", "It reveals the stock prices.", "It identifies the murderer.", "It translates Madame Hoo’s words.", "It contains Westing’s signature."] },
  { q: "What warning does the will give the heirs?", a: ["The house will be sold.", "Not everyone is who they say they are.", "Only one team received real clues.", "The game will end that night.", "The lawyer is the murderer."] },
  { q: "What activity quietly continues during the reading and discussion?", a: ["A stock-market broadcast", "A chess game", "A police interview", "A card game", "A secret vote"] },
];

function Chapter7Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch7 ", "");
  return <section className={`full-material ${section === "Vocabulary Test" ? "one-page-vocab-test-material" : ""}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 7</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
    {section === "Vocabulary List" && <><p className="instructions">Study the ten higher-level words and their meanings.</p><div className="vocab-table" role="table" aria-label="Chapter 7 vocabulary"><div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>{chapter7Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}</div></>}
    {section === "Vocabulary Test" && <div className="vocabulary-test"><section className="test-part"><span>PART A</span><h3>Write the English Definition</h3><p>Write the English definition of each word.</p>{chapter7Vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>{chapter7Vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How might an <strong>ambiguous</strong> clue <strong>implicate</strong> an innocent heir? Explain in 2–3 sentences.</p><div className="writing-lines long-answer" /></section></div>}
    {section === "Quiz" && <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{chapter7Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>}
    {section === "Short Answer" && <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 7.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>Why is Sydelle’s shorthand record important to the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>How does pairing the heirs increase both cooperation and conflict?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>What does the warning about false identities add to the mystery?</h3><div className="writing-lines" /></li></ol></>}
    {section === "Essay" && <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does the structure of the will turn inheritance into a competition?</li><li>Analyze the meaning of “It’s not what you have, it’s what you don’t have that counts.”</li><li>How does Chapter 7 develop the theme of uncertain identity?</li><li>Why is Sydelle’s decision to record the will important to the plot?</li><li>How does the unfinished chess game create suspense or foreshadowing?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Would you trust a randomly assigned partner in a high-stakes game?</li><li>Does competition encourage clever thinking or dishonest behavior?</li></ol></div></div><div className="writing-lines long" /></>}
    {section === "Teacher Materials" && <div className="teacher-key"><h3>Vocabulary Test Key</h3><p><strong>Part A:</strong> Accept the definitions or accurate Korean meanings from the Chapter 7 vocabulary list.</p><p><strong>Part C sample:</strong> An ambiguous clue can have several meanings, so an heir may interpret it as another person’s name. Without stronger evidence, that interpretation could wrongly implicate an innocent player.</p><h3>Quiz Answer Key</h3><div className="answer-strip">{["1. C", "2. A", "3. C", "4. B", "5. B", "6. C", "7. C", "8. A", "9. B", "10. B"].map(answer => <b key={answer}>{answer}</b>)}</div><h3>Short-Answer Sample Answers</h3><ol><li>Sydelle recorded the will in shorthand while everyone else only listened. Her notes may preserve exact wording that contains hidden clues.</li><li>Each heir must cooperate with a partner, but every pair competes against the other teams. This arrangement creates alliances while also encouraging secrecy.</li><li>The warning makes every character’s identity seem uncertain. It encourages readers and heirs to question appearances and possible disguises.</li></ol><h3>Teaching Notes</h3><ul><li>Focus: rules of the game, paired competition, unreliable appearances, and wordplay.</li><li>Ask students to track what each team receives and what information remains missing.</li><li>Simpler version word bank: <em>will, partner, clues, shorthand, identity</em>.</li></ul><h3>Essay Talking Points</h3><p>Strong responses should connect the will’s rules to the novel’s larger ideas about greed, trust, identity, and gamesmanship.</p></div>}
  </section>;
}

const chapter9Vocabulary = [
  ["anonymous", "having an unknown or undisclosed identity", "익명의"],
  ["coax", "to gently persuade someone to do something", "달래어 설득하다"],
  ["manipulate", "to influence someone cleverly or unfairly", "조종하다"],
  ["relinquish", "to give up possession or control of something", "포기하다, 넘겨주다"],
  ["solicit", "to ask for or try to obtain something", "요청하다, 구하다"],
  ["speculate", "to form a theory without firm evidence", "추측하다"],
  ["incentive", "something that motivates a person to act", "동기, 유인책"],
  ["deception", "the act of making someone believe something untrue", "속임, 기만"],
  ["conspicuous", "easy to notice or attracting attention", "눈에 띄는"],
  ["litigation", "the process of resolving a dispute in court", "소송"],
];

const chapter10Vocabulary = [
  ["gathering", "a meeting or social event where people come together", "모임, 집회"],
  ["festive", "cheerful and suitable for a celebration", "축제 분위기의, 흥겨운"],
  ["eavesdrop", "to listen secretly to another person’s conversation", "엿듣다"],
  ["apprehensive", "anxious or worried that something unpleasant may happen", "불안해하는, 염려하는"],
  ["interrogate", "to question someone closely in order to obtain information", "심문하다, 캐묻다"],
  ["resentment", "a lasting feeling of anger caused by unfair treatment", "분함, 원망"],
  ["suspicious", "feeling that something may be wrong or dishonest", "의심스러운, 수상한"],
  ["reluctant", "unwilling or hesitant to do something", "마지못해 하는, 꺼리는"],
  ["conceal", "to hide something or prevent it from being known", "숨기다, 감추다"],
  ["commotion", "a sudden period of noise, confusion, or excited activity", "소동, 소란"],
] as const;

const chapter10Quiz = [
  { q: "Where does the long party in Chapter 10 take place?", a: ["In Judge Ford’s apartment", "At Hoo’s restaurant", "In the Westing house", "In the Sunset Towers lobby"], answer: "A" },
  { q: "Why does Judge Ford use the party as an opportunity to observe the heirs?", a: ["She wants to choose a new partner.", "She wants to recover Sydelle’s notebook.", "She wants to learn about their connections to Sam Westing.", "She wants to persuade everyone to leave the game."], answer: "C" },
  { q: "How does the Westing game affect the atmosphere of the party?", a: ["Everyone forgets about the game.", "The guests remain watchful and suspicious of one another.", "The teams agree to share all their clues.", "The heirs decide that the clues are meaningless."], answer: "B" },
  { q: "What are Judge Ford and Sandy mainly trying to collect during their investigation?", a: ["Recipes from each family", "Money from every team", "Copies of every clue", "Information about each heir’s past"], answer: "D" },
  { q: "Which idea is best developed through the heirs’ behavior at the party?", a: ["People may appear friendly while hiding private goals.", "Celebrations always end disagreements.", "Competition makes everyone honest.", "First impressions are always correct."], answer: "A" },
] as const;

function ChapterSummary({ chapter }: { chapter: number }) {
  return <section className="chapter-summary" aria-label={`Chapter ${chapter} summary`}>
    <h3>Summary</h3>
    <p>Summarize the main events of Chapter {chapter} in 3–5 sentences. Use your own words and put the events in order.</p>
    <div className="summary-writing-space" aria-label="Space to write your summary" />
  </section>;
}

function Chapter10Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch10 ", "");
  return (
    <section className={`full-material ${section === "Homework" ? "chapter10-homework-material" : ""} ${section === "Vocabulary Test" ? "one-page-vocab-test-material" : ""}`} id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 10 · THE LONG PARTY</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Vocabulary List" && <>
        <p className="instructions">Study the ten higher-level words and their meanings before discussing Chapter 10.</p>
        <div className="vocab-table" role="table" aria-label="Chapter 10 vocabulary">
          <div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>
          {chapter10Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}
        </div>
      </>}
      {section === "Vocabulary Test" && <div className="vocabulary-test"><section className="test-part"><span>PART A</span><h3>Write the English Definition</h3><p>Write the English definition of each word.</p>{chapter10Vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>{chapter10Vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>Why might an heir <strong>eavesdrop</strong> on another team and then <strong>conceal</strong> what was discovered? Explain in 2–3 sentences.</p><div className="writing-lines long-answer" /></section></div>}
      {section === "Class Material" && <><div className="chapter11-class-sheet">
        <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
        <p className="instructions">Use details from Chapter 10. Discuss your ideas with a partner, then write your own answers.</p>
        <ChapterSummary chapter={10} />
        <h3>1. Setting &amp; Mood · The Long Party</h3>
        <p>Find two moments that make this party feel different from an ordinary celebration.</p>
        <div className="chapter-focus-grid"><p><strong>Party detail 1</strong><br />_________________________________<br /><strong>Mood it creates</strong><br />_________________________________</p><p><strong>Party detail 2</strong><br />_________________________________<br /><strong>Mood it creates</strong><br />_________________________________</p></div>
        <p><strong>How does the contrast between a party and the heirs&apos; behavior build suspense?</strong></p><div className="writing-lines" />
        <h3>2. Questions</h3>
        <ol className="question-list short-list"><li>Why do the heirs stay at a party that few of them seem to enjoy?<div className="writing-lines" /></li><li>What do Chris and Sydelle each watch or discuss at the party, and what are they trying to learn?<div className="writing-lines" /></li><li>How does Angela react when guests focus on her fiancé, and what does Crow do?<div className="writing-lines" /></li></ol>
        <h3>3. Critical Thinking</h3>
        <p><strong>Is it fair to invite people to a party partly to observe them and gather information?</strong> Use Judge Ford&apos;s actions as an example.</p>
        <p className="sentence-frame">I think ___ because ___. In Chapter 10, ___. For example, ___.</p><div className="writing-lines long" />
        <h3>Exit Question</h3><p>How does the party show the difference between friendly appearances and private goals?</p><div className="writing-lines" />
      </div>
      <div className="chapter11-answer-sheet teacher-key aligned-teacher-page"><span>TEACHER’S RESOURCE · THE WESTING GAME · CHAPTER 10</span><h2>Class Material · Questions &amp; Answers</h2>

        <p className="instructions">Use details from Chapter 10. Discuss your ideas with a partner, then write your own answers.</p>
        <h3>1. Setting &amp; Mood · The Long Party</h3>
        <p>Find two moments that make this party feel different from an ordinary celebration.</p>
        <div className="chapter-focus-grid"><p><strong>Party detail 1</strong><br /><br /><strong>Mood it creates</strong><br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Party detail: Guests stay even though few enjoy themselves.<br />Mood: Uneasy and watchful.</span></p><p><strong>Party detail 2</strong><br /><br /><strong>Mood it creates</strong><br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Party detail: Chris looks for someone who limps; Sydelle discusses twins.<br />Mood: Suspicious and tense.</span></p></div>
        <p><strong>How does the contrast between a party and the heirs&apos; behavior build suspense?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> A party should feel relaxed, but the heirs treat conversations as possible clues. Readers wonder what someone may notice or reveal next.</p>
        <h3>2. Questions</h3>
        <ol className="question-list short-list"><li>Why do the heirs stay at a party that few of them seem to enjoy?<p className="teacher-inline-answer"><strong>Sample answer:</strong> They fear missing a clue or an important conversation if they leave, even though many are not enjoying themselves.</p></li><li>What do Chris and Sydelle each watch or discuss at the party, and what are they trying to learn?<p className="teacher-inline-answer"><strong>Sample answer:</strong> Chris watches for another person who limps, while Sydelle repeatedly raises the possibility of twins. Each is testing an idea about the mystery.</p></li><li>How does Angela react when guests focus on her fiancé, and what does Crow do?<p className="teacher-inline-answer"><strong>Sample answer:</strong> Angela grows upset when people ask mainly about her fiancé and goes to the kitchen to cry. Crow wants to comfort her but awkwardly offers a dish towel.</p></li></ol>
        <h3>3. Critical Thinking</h3>
        <p><strong>Is it fair to invite people to a party partly to observe them and gather information?</strong> Use Judge Ford&apos;s actions as an example.</p>
        <p className="sentence-frame">I think ___ because ___. In Chapter 10, ___. For example, ___.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Students may argue either side. For example, she has a reason to investigate a troubling mystery, but guests who believe they are attending a social event may feel manipulated if she uses their conversations mainly as evidence.</p>
        <h3>Exit Question</h3><p>How does the party show the difference between friendly appearances and private goals?</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> The heirs behave like party guests, but many watch one another, protect their own clues, or test theories. Their polite behavior hides their competition.</p>
      </div></>}
      {section === "Homework" && <div className="chapter10-combined-pack">
        <section className="chapter10-student-page">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <h3>Part A · Plot Check</h3>
          <p className="instructions">Answer each question in complete sentences. Use details from Chapter 10.</p>
          <ol className="question-list short-list chapter10-homework">
            <li><h3><span className="question-number">1.</span>Why does Judge Ford invite the heirs to a party?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">2.</span>How do the heirs behave toward one another during the party?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">3.</span>What information are Judge Ford and Sandy trying to discover about the heirs?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">4.</span>Why does the cheerful party still feel tense or suspicious?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">5.</span>What does Chapter 10 reveal about the difference between the heirs’ public behavior and their private goals?</h3><div className="writing-lines" /></li>
          </ol>
          <h3 className="chapter10-quiz-heading">Part B · Quiz</h3>
          <p className="instructions">Choose the best answer for each question.</p>
          <ol className="question-list chapter10-quiz-list">{chapter10Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol>
        </section>
        <section className="chapter10-answer-page teacher-key">
          <span>TEACHER’S PAGE · THE WESTING GAME · CHAPTER 10</span>
          <h2>Homework &amp; Quiz Answer Sheet</h2>
          <h3>Part A · Plot Check — Sample Answers</h3>
          <ol className="chapter10-plot-answers">
            <li><strong>1.</strong> Judge Ford invites the heirs so she can observe them and learn more about their connections to Sam Westing.</li>
            <li><strong>2.</strong> The heirs act politely, but they also watch one another and protect their own information.</li>
            <li><strong>3.</strong> Judge Ford and Sandy are trying to discover each heir’s background and past relationship with Westing.</li>
            <li><strong>4.</strong> The party feels tense because the guests are still competitors and remain suspicious of one another.</li>
            <li><strong>5.</strong> The chapter shows that the heirs may appear friendly in public while privately pursuing their own plans and clues.</li>
          </ol>
          <h3>Part B · Quiz Answers</h3>
          <div className="answer-strip">{chapter10Quiz.map((item, index) => <b key={item.q}>{index + 1}. {item.answer}</b>)}</div>
          <h3>Quiz Answer Notes</h3>
          <ol>
            <li>The party takes place in Judge Ford’s apartment.</li>
            <li>Judge Ford observes the guests to investigate their past relationships with Sam Westing.</li>
            <li>The competition makes the guests watchful and suspicious even during a social gathering.</li>
            <li>Judge Ford and Sandy collect information about each heir’s background and possible connection to Westing.</li>
            <li>The heirs’ polite public behavior often hides private plans, suspicions, and competitive goals.</li>
          </ol>
        </section>
      </div>}
    </section>
  );
}

const chapter11Vocabulary = [
  ["collaborate", "to work together toward a shared goal", "협력하다"],
  ["transcribe", "to make a written copy of spoken words or notes", "기록하다, 옮겨 쓰다"],
  ["illegible", "impossible or very difficult to read", "읽기 어려운"],
  ["anonymous", "made or written by someone whose name is unknown", "익명의"],
  ["concession", "something given up in order to reach an agreement", "양보"],
  ["innocent", "not guilty of a crime or wrongdoing", "무죄인, 결백한"],
  ["adjourn", "to end or pause a meeting", "회의를 중단하다"],
  ["disclose", "to reveal information that was hidden or private", "밝히다, 공개하다"],
  ["consensus", "general agreement among a group of people", "합의"],
  ["suspicion", "a feeling that someone may be guilty or dishonest", "의심"],
] as const;

const chapter11Quiz = [
  { q: "Where do the heirs gather for their meeting?", a: ["In Judge Ford's apartment", "In the Theodorakis coffee shop", "In the Westing house", "In the Sunset Towers lobby"], answer: "B" },
  { q: "What does Theo suggest the heirs should do?", a: ["Share their clues and divide the prize", "Leave Sunset Towers", "Choose new partners", "Stop investigating Sam Westing"], answer: "A" },
  { q: "Why can Grace not read Sydelle's shorthand notes?", a: ["The pages are missing", "They are written in invisible ink", "Sydelle wrote the shorthand in Polish", "Mr. Hoo changed the words"], answer: "C" },
  { q: "What does Judge Ford suggest instead of immediately sharing all the clues?", a: ["Calling the police", "Asking anonymous questions", "Searching every apartment", "Holding a vote for the murderer"], answer: "B" },
  { q: "Who is the only person at the meeting who admits having met Sam Westing?", a: ["Mr. Hoo", "Grace Wexler", "Turtle Wexler", "Theo Theodorakis"], answer: "A" },
] as const;

function Chapter11Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch11 ", "");
  return (
    <section className={`full-material ${section === "Homework" ? "chapter10-homework-material" : ""}`} id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 11 · THE MEETING</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Class Material" && <><div className="chapter11-class-sheet">
        <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
        <p className="instructions">Use details from Chapter 11. Discuss your ideas with a partner, then write your own answers.</p>
        <ChapterSummary chapter={11} />
        <h3>1. Conflict · Share or Protect the Clues?</h3>
        <p>At the meeting, different heirs want different things. Give one reason for each position.</p>
        <div className="chapter-focus-grid"><p><strong>Share the clues</strong><br />Who suggests it? _______________<br />Why? _________________________</p><p><strong>Protect or bargain over information</strong><br />Who does this? ________________<br />Why? _________________________</p></div>
        <p><strong>What compromise does the group use for now, and why have they not agreed to share everything?</strong></p><div className="writing-lines" />
        <h3>2. Questions</h3>
        <ol className="question-list short-list"><li>Why do Sydelle&apos;s notes matter to the group, and what makes them difficult to use?<div className="writing-lines" /></li><li>What does Mr. Hoo offer to Sydelle? What does his suggestion show about the heirs&apos; priorities?<div className="writing-lines" /></li><li>Why does Judge Ford suggest anonymous questions instead of sharing all the clues immediately?<div className="writing-lines" /></li></ol>
        <h3>3. Critical Thinking</h3>
        <p><strong>When people are competing for a prize, should they share information to solve a problem together?</strong> Use the meeting as an example.</p>
        <p className="sentence-frame">I think ___ because ___. In Chapter 11, ___. For example, ___.</p><div className="writing-lines long" />
        <h3>Exit Question</h3><p>What does this meeting reveal about trust among the heirs?</p><div className="writing-lines" />
      </div>
      <div className="chapter11-answer-sheet teacher-key aligned-teacher-page"><span>TEACHER’S RESOURCE · THE WESTING GAME · CHAPTER 11</span><h2>Class Material · Questions &amp; Answers</h2>

        <p className="instructions">Use details from Chapter 11. Discuss your ideas with a partner, then write your own answers.</p>
        <h3>1. Conflict · Share or Protect the Clues?</h3>
        <p>At the meeting, different heirs want different things. Give one reason for each position.</p>
        <div className="chapter-focus-grid"><p><strong>Share the clues</strong><br />Who suggests it? <br />Why? <br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Theo suggests sharing clues to solve the game together and divide the inheritance.</span></p><p><strong>Protect or bargain over information</strong><br />Who does this? <br />Why? <br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Sydelle bargains over her valuable notes and asks for a larger share.</span></p></div>
        <p><strong>What compromise does the group use for now, and why have they not agreed to share everything?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Judge Ford wants to wait until all heirs are present before deciding whether to share. For now, they ask questions instead of revealing every clue. Competition and unequal information make agreement difficult.</p>
        <h3>2. Questions</h3>
        <ol className="question-list short-list"><li>Why do Sydelle&apos;s notes matter to the group, and what makes them difficult to use?<p className="teacher-inline-answer"><strong>Sample answer:</strong> She recorded the will, so the exact wording may help solve the mystery. Most heirs cannot read her Polish shorthand.</p></li><li>What does Mr. Hoo offer to Sydelle? What does his suggestion show about the heirs&apos; priorities?<p className="teacher-inline-answer"><strong>Sample answer:</strong> He suggests a larger share of the inheritance in exchange for the notes in English. The offer shows how money shapes the heirs&apos; choices.</p></li><li>Why does Judge Ford suggest anonymous questions instead of sharing all the clues immediately?<p className="teacher-inline-answer"><strong>Sample answer:</strong> They can learn more without immediately exposing every team&apos;s clues, especially before all the teams agree to share.</p></li></ol>
        <h3>3. Critical Thinking</h3>
        <p><strong>When people are competing for a prize, should they share information to solve a problem together?</strong> Use the meeting as an example.</p>
        <p className="sentence-frame">I think ___ because ___. In Chapter 11, ___. For example, ___.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> I think they should share when everyone can benefit. Theo&apos;s idea could connect clues that make little sense alone. However, the heirs need a fair agreement so that one team does not use everyone else&apos;s information for itself.</p>
        <h3>Exit Question</h3><p>What does this meeting reveal about trust among the heirs?</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> They recognize that cooperation might help, but they do not fully trust one another. They bargain over Sydelle&apos;s notes and consider anonymous questions instead of freely revealing all their clues.</p>
      </div></>}
      {section === "Vocabulary List" && <>
        <p className="instructions">Study the ten higher-level words and their meanings before discussing Chapter 11.</p>
        <div className="vocab-table" role="table" aria-label="Chapter 11 vocabulary">
          <div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>
          {chapter11Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}
        </div>
      </>}
      {section === "Homework" && <div className="chapter10-combined-pack">
        <section className="chapter10-student-page">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <h3>Part A · Plot Check</h3>
          <p className="instructions">Answer each question in complete sentences. Use details from Chapter 11.</p>
          <ol className="question-list short-list chapter10-homework">
            <li><h3><span className="question-number">1.</span>Why does Theo think the heirs should share their clues?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">2.</span>Why are Sydelle's notes valuable, and why can the other heirs not read them?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">3.</span>What compromise does Mr. Hoo suggest concerning Sydelle?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">4.</span>Why does Judge Ford prefer anonymous questions to immediately sharing every clue?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">5.</span>What does the meeting reveal about trust and cooperation among the heirs?</h3><div className="writing-lines" /></li>
          </ol>
          <h3 className="chapter10-quiz-heading">Part B · Quiz</h3>
          <p className="instructions">Choose the best answer for each question.</p>
          <ol className="question-list chapter10-quiz-list">{chapter11Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol>
        </section>
        <section className="chapter10-answer-page teacher-key">
          <span>TEACHER'S PAGE · THE WESTING GAME · CHAPTER 11</span>
          <h2>Homework &amp; Quiz Answer Sheet</h2>
          <h3>Part A · Plot Check — Sample Answers</h3>
          <ol className="chapter10-plot-answers">
            <li><strong>1.</strong> Theo believes that no single team's clues make sense alone. If the heirs combine them, they may solve the mystery and divide the inheritance.</li>
            <li><strong>2.</strong> Sydelle recorded the wording of the will, so her notes may contain extra clues. The others cannot read them because she used Polish shorthand.</li>
            <li><strong>3.</strong> Mr. Hoo suggests giving Sydelle a larger share of the inheritance in exchange for providing her notes in English.</li>
            <li><strong>4.</strong> Judge Ford does not want the heirs to reveal everything before all the teams are present. Anonymous questions allow them to investigate while protecting private information.</li>
            <li><strong>5.</strong> The heirs understand that cooperation could help everyone, but suspicion and self-interest prevent them from fully trusting one another.</li>
          </ol>
          <h3>Part B · Quiz Answers</h3>
          <div className="answer-strip">{chapter11Quiz.map((item, index) => <b key={item.q}>{index + 1}. {item.answer}</b>)}</div>
          <h3>Quiz Answer Notes</h3>
          <ol>
            <li>The heirs meet in the Theodorakis family coffee shop.</li>
            <li>Theo proposes pooling the clues, solving the mystery together, and dividing the inheritance.</li>
            <li>Sydelle explains that her notes are written in Polish shorthand.</li>
            <li>Judge Ford proposes anonymous questions while the group waits to decide whether to share clues.</li>
            <li>Mr. Hoo is the only person present who openly admits that he met Sam Westing.</li>
          </ol>
        </section>
      </div>}
    </section>
  );
}

const chapter12Vocabulary = [
  ["woozy", "feeling weak, dizzy, or confused", "어지러운, 멍한"],
  ["transcribe", "to make a written copy of spoken words or notes", "옮겨 쓰다, 기록하다"],
  ["obituary", "a published notice about a person's death", "부고 기사"],
  ["unbolt", "to open something by moving or removing a bolt", "빗장을 풀다"],
  ["paraphernalia", "objects or equipment used for a particular activity", "관련 도구, 장비"],
  ["coincidence", "events that seem connected but may happen by chance", "우연의 일치"],
  ["investigate", "to examine carefully in order to discover the truth", "조사하다"],
  ["escort", "to accompany someone to a place", "동행하다, 호위하다"],
  ["connection", "a relationship or link between people or things", "연결, 관계"],
  ["suspicious", "making someone think that something may be wrong", "의심스러운"],
] as const;

const chapter12Quiz = [
  { q: "What suddenly interrupts the heirs' meeting?", a: ["A power failure", "An explosion in the coffee-shop kitchen", "A police announcement", "A fight between Turtle and Doug", "A message from Sam Westing"], answer: "B", note: "An explosion in the coffee-shop kitchen abruptly ends the meeting and begins a new mystery." },
  { q: "Why are people frightened when Mrs. Theodorakis comes out of the kitchen?", a: ["She cannot speak", "Her clothes are burning", "She is covered with red liquid that looks like blood", "She says someone attacked her", "She is carrying another bomb"], answer: "C", note: "The red substance looks like blood at first, although it is actually tomato sauce." },
  { q: "What is the red substance on Mrs. Theodorakis?", a: ["Paint", "Tomato sauce", "Blood", "Fruit juice", "Soup"], answer: "B", note: "The frightening red liquid is tomato sauce, mixing suspense with humor." },
  { q: "Why might Mr. Hoo benefit from the coffee shop closing temporarily?", a: ["He owns the coffee shop", "He receives insurance money", "More customers may eat at his restaurant", "Judge Ford promises to pay him", "He can leave the Westing game"], answer: "C", note: "With the coffee shop closed, residents may go to Shin Hoo's restaurant instead." },
  { q: "What is Sydelle doing when Angela visits her apartment?", a: ["Studying stock prices", "Calling the police", "Transcribing her notes of Westing's will", "Searching for the bomber", "Reading Westing's obituary"], answer: "C", note: "Sydelle is turning her shorthand notes of the will into a readable written copy." },
  { q: "What does Turtle accuse Angela of taking?", a: ["Her clues", "Her newspaper", "Her braid ribbon", "Her money", "Her schoolbook"], answer: "B", note: "Turtle comes looking for her newspaper, which Angela has taken." },
  { q: "What important fact does Judge Ford discover about George Theodorakis?", a: ["He worked at Westing's paper mill", "He sued Sam Westing", "He once escorted Violet Westing to a party", "He was Westing's lawyer", "He inherited money from Violet"], answer: "C", note: "George once escorted Violet Westing, showing another past connection between an heir and the Westing family." },
  { q: "What does Judge Ford decide after finding several links to Sam Westing?", a: ["To leave the game", "To accuse George", "To hire professional help for her investigation", "To give Turtle all her clues", "To search the mansion alone"], answer: "C", note: "Judge Ford realizes the heirs may have been chosen deliberately, so she seeks investigative help." },
] as const;

const chapter13Vocabulary = [
  ["scrumptious", "delicious or very pleasant to eat", "아주 맛있는"],
  ["memento", "an object kept as a reminder of a person or event", "기념품, 추억의 물건"],
  ["harried", "feeling troubled and rushed by many demands", "시달리는, 몹시 바쁜"],
  ["awed", "filled with wonder or admiration", "경외감을 느끼는"],
  ["unattainable", "impossible or very difficult to achieve", "이룰 수 없는"],
  ["demeaning", "making someone feel less respected or valued", "품위를 떨어뜨리는"],
  ["bestow", "to give something as an honor or gift", "수여하다, 주다"],
  ["lurk", "to wait or move secretly, often out of sight", "숨어 있다, 잠복하다"],
  ["daintily", "in a delicate or careful manner", "조심스럽고 우아하게"],
  ["distraught", "very upset and unable to think calmly", "몹시 당황한, 심란한"],
] as const;

const chapter13Quiz = [
  { q: "Where does the second explosion occur?", a: ["The Theodorakis coffee shop", "Shin Hoo's restaurant", "Judge Ford's apartment", "The Westing mansion", "The elevator"], answer: "B", note: "The second explosion occurs in the kitchen of Shin Hoo's restaurant." },
  { q: "What new role does Grace take at Mr. Hoo's restaurant?", a: ["Chef", "Bookkeeper", "Hostess", "Delivery driver", "Detective"], answer: "C", note: "Grace works as a hostess and chooses where the guests sit." },
  { q: "Why does Theo plan to delay college?", a: ["To work and help pay for Chris's operation", "To travel with Doug", "To open a restaurant", "To study the clues full time", "To leave Sunset Towers"], answer: "A", note: "Theo wants to earn money to help his brother Chris." },
  { q: "What does Flora tell Judge Ford about Violet Westing?", a: ["Violet played chess", "Violet worked at Sunset Towers", "Flora made Violet's wedding dress", "Violet wrote the will", "Flora taught Violet to sew"], answer: "C", note: "Flora's work on Violet's wedding dress reveals another link to the Westing family." },
  { q: "Who is injured by the second explosion?", a: ["Grace", "Angela", "Turtle", "Sydelle", "Flora"], answer: "D", note: "Sydelle is injured, and Angela accompanies her to the hospital." },
] as const;

function Chapter13Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch13 ", "");
  return (
    <section className={`full-material ${section === "Class Material" ? "chapter13-class-material" : "chapter10-homework-material"}`} id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 13 · THE SECOND BOMB</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Class Material" && <>
        <div className="chapter16-print-buttons"><button onClick={() => printCurrentPage({ key: "printChapter13", value: "student" })}>Print Student Page</button><button onClick={() => printCurrentPage({ key: "printChapter13", value: "answers" })}>Print Answer Page</button></div>
        <section className="chapter13-student chapter11-class-sheet">
          <h3>Chapter 13 · The Second Bomb · Class Material</h3>
          <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
          <p className="instructions">Use only Chapter 13. Support your ideas with a detail from this chapter.</p>
        <ChapterSummary chapter={13} />
          <h3>1. Suspense · What We Know and What We Still Question</h3>
          <p>How does the chapter give the reader information while keeping the mystery unresolved?</p>
          <div className="chapter-focus-grid">
            <p><strong>The reader knows</strong><br />What does the opening show someone doing in the restaurant kitchen?<br />________________________________</p>
            <p><strong>The reader does not know</strong><br />What important information about this person is still hidden?<br />________________________________</p>
            <p><strong>The danger becomes real</strong><br />Who is injured, and what happens to that person?<br />________________________________</p>
            <p><strong>The mystery remains</strong><br />What questions about the bomber and Westing's death remain unanswered?<br />________________________________</p>
          </div>
          <p><strong>Why does knowing that a bomb has been planted make the dinner scene suspenseful?</strong></p><div className="writing-lines" />
          <h3>2. Plot &amp; Inference Questions</h3>
          <ol className="question-list short-list">
            <li><strong>1. How does Grace use her role as hostess to bring different heirs into conversation?</strong><div className="writing-lines" /></li>
            <li><strong>2. What do Theo and Angela's college plans reveal about the pressures each faces?</strong><div className="writing-lines" /></li>
            <li><strong>3. How does Flora's conversation with Judge Ford add to the investigation?</strong><div className="writing-lines" /></li>
          </ol>
          <h3>3. Social Critical Thinking · Suspicion and Fairness</h3>
          <p>After a frightening incident, is it fair to accuse someone simply because they were nearby? Explain the difference between a reason to investigate and proof of guilt.</p>
          <p className="sentence-frame">Being nearby may suggest ___. It does not prove ___. Before making an accusation, we would need ___.</p><div className="writing-lines long" />
          <h3>Simpler Question</h3><p>What is one fact we know and one question we still cannot answer?</p>
        </section>
        <section className="chapter13-answers chapter11-answer-sheet teacher-key aligned-teacher-page"><span>TEACHER’S RESOURCE · THE WESTING GAME · CHAPTER 13</span><h2>Class Material · Questions &amp; Answers</h2>
          <h3>Chapter 13 · The Second Bomb · Class Material</h3>

          <p className="instructions">Use only Chapter 13. Support your ideas with a detail from this chapter.</p>
          <h3>1. Suspense · What We Know and What We Still Question</h3>
          <p>How does the chapter give the reader information while keeping the mystery unresolved?</p>
          <div className="chapter-focus-grid">
            <p><strong>The reader knows</strong><br />What does the opening show someone doing in the restaurant kitchen?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> An unnamed person places a bomb in the restaurant kitchen. The opening shows deliberate action rather than an accidental explosion.</span></p>
            <p><strong>The reader does not know</strong><br />What important information about this person is still hidden?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> The bomber's identity remains hidden. Chapter 13 does not establish which person is responsible.</span></p>
            <p><strong>The danger becomes real</strong><br />Who is injured, and what happens to that person?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Sydelle is injured and taken to the hospital; Angela accompanies her.</span></p>
            <p><strong>The mystery remains</strong><br />What questions about the bomber and Westing's death remain unanswered?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Readers still cannot identify the bomber or establish a connection between the explosions and Westing's death. Do not assume that the bomber and the alleged murderer are the same person.</span></p>
          </div>
          <p><strong>Why does knowing that a bomb has been planted make the dinner scene suspenseful?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> The reader anticipates danger while the diners continue their conversations. Waiting for the hidden threat to interrupt an ordinary meal creates tension.</p>
          <h3>2. Plot &amp; Inference Questions</h3>
          <ol className="question-list short-list">
            <li><strong>1. How does Grace use her role as hostess to bring different heirs into conversation?</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> She mixes the usual partners, allowing new conversations and information to emerge. Hosting becomes a way to learn about the other players.</p></li>
            <li><strong>2. What do Theo and Angela's college plans reveal about the pressures each faces?</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> Theo puts family needs before further study, while Angela's wishes are constrained by expectations about marriage. Their ambitions show that the heirs have personal concerns beyond the prize.</p></li>
            <li><strong>3. How does Flora's conversation with Judge Ford add to the investigation?</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> Flora says she made Violet Westing's wedding dress. Her personal history gives Judge Ford another connection to examine; a connection alone does not prove guilt.</p></li>
          </ol>
          <h3>3. Social Critical Thinking · Suspicion and Fairness</h3>
          <p>After a frightening incident, is it fair to accuse someone simply because they were nearby? Explain the difference between a reason to investigate and proof of guilt.</p>
          <p className="sentence-frame">Being nearby may suggest ___. It does not prove ___. Before making an accusation, we would need ___.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> No. Being nearby may justify asking questions, but an innocent person can also be present. Investigators need evidence connecting a person's actions to the incident before accusing them.</p>
          <h3>Simpler Question</h3><p>What is one fact we know and one question we still cannot answer?</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Fact: Sydelle is injured in the restaurant explosion. Unanswered question: Who planted the bomb?</p>
        </section>
      </>}
      {section === "Homework" && <div className="chapter10-combined-pack">
        <section className="chapter10-student-page">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <h3>Part A · Plot Check</h3><p className="instructions">Answer in complete sentences. Use details from Chapter 13.</p>
          <ol className="question-list short-list chapter10-homework">
            <li><h3><span className="question-number">1.</span>What does Grace do at Mr. Hoo&apos;s restaurant, and how does she arrange the guests?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">2.</span>What do Theo and Angela reveal about their hopes for college?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">3.</span>What does Flora tell Judge Ford about her connection to Violet Westing?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">4.</span>Where does the second explosion happen, and who is hurt?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">5.</span>Why does the explosion make the heirs more worried even though the police offer a different explanation?</h3><div className="writing-lines" /></li>
          </ol>
          <h3 className="chapter10-quiz-heading">Part B · Quick Quiz</h3><p className="instructions">Choose the best answer.</p>
          <ol className="question-list chapter10-quiz-list">{chapter13Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol>
        </section>
        <section className="chapter10-answer-page teacher-key chapter12-homework-answers">
          <span>ANSWER PAGE · THE WESTING GAME · CHAPTER 13</span><h2>Homework &amp; Quiz Answers</h2>
          <h3>Part A · Questions &amp; Sample Answers</h3>
          <ol className="chapter12-homework-pairs">
            <li><strong>What does Grace do at the restaurant?</strong><span>She works as a hostess and seats guests with people they may not know well, hoping to learn more for the game.</span></li>
            <li><strong>What do Theo and Angela reveal about college?</strong><span>Theo wants to study but plans to work to help pay for Chris&apos;s operation. Angela wanted to become a doctor, but family expectations pushed her toward marriage instead.</span></li>
            <li><strong>How does Flora know Violet Westing?</strong><span>Flora made Violet&apos;s wedding dress, giving her a past connection to the Westing family.</span></li>
            <li><strong>Where is the second explosion, and who is hurt?</strong><span>It happens in the kitchen of Shin Hoo&apos;s restaurant. Sydelle is injured, and Angela goes with her to the hospital.</span></li>
            <li><strong>Why do the heirs worry despite the police explanation?</strong><span>The police consider a gas explosion, but the heirs have now witnessed two suspicious incidents and fear someone is setting bombs.</span></li>
          </ol>
          <h3>Part B · Quiz Key &amp; Explanations</h3>
          <ol className="chapter12-homework-pairs">{chapter13Quiz.map((item) => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}. {item.note}</span></li>)}</ol>
        </section>
      </div>}
    </section>
  );
}

const chapter14Vocabulary = [
  ["battered", "damaged by repeated hits or hard use", "낡고 망가진, 두들겨 맞은"],
  ["commission", "a fee paid for arranging a sale or investment", "수수료"],
  ["nerves of steel", "the ability to stay calm in a difficult situation", "강한 담력, 침착함"],
  ["middleweight", "a boxer in a middle weight class", "미들급 선수"],
  ["proposal", "a plan or suggestion offered for consideration", "제안"],
  ["shrewd", "good at judging situations and making smart decisions", "영리한, 판단이 빠른"],
  ["obsequious", "too eager to please or obey someone", "지나치게 비위를 맞추는"],
  ["trousseau", "clothes and personal items prepared for a bride", "신부 혼수품"],
  ["deception", "an act that makes someone believe something untrue", "속임수"],
  ["remission", "a period when signs of an illness become weaker or disappear", "병세의 완화"],
] as const;

const chapter14Quiz = [
  { q: "Where do Turtle and Flora go after the snow clears?", a: ["The Westing mansion", "The hospital", "The stockbroker's office", "Judge Ford's courtroom", "Shin Hoo's kitchen"], answer: "C", note: "They visit the stockbroker's office to follow their investments and discover that their stocks have fallen." },
  { q: "Why does Sandy refuse Judge Ford's tip?", a: ["He is angry with her", "She already gave him her $10,000 game check", "He has decided to quit", "He lost the money", "He wants clues instead"], answer: "B", note: "Sandy feels that Judge Ford has already been very generous by giving him her share of the first game check." },
  { q: "What problem does Judge Ford see in Sandy's interpretation of their clues?", a: ["He has not read the clues", "His ideas point to several people instead of one", "He wants to destroy the clues", "He copied another team's answer", "He refuses to discuss Westing"], answer: "B", note: "Sandy connects the clue words to several possible suspects, but Judge Ford believes the clues should lead to one name." },
  { q: "Why does Chris refuse to sign the $10,000 check?", a: ["He cannot hold a pen", "He wants to donate the money", "He wants Denton to keep returning and play the game", "He thinks the check is false", "He has lost the check"], answer: "C", note: "Chris uses the unsigned check as leverage because Denton wants his half of the money." },
  { q: "What does Angela find in her bag at the hospital?", a: ["Sydelle's notebook", "A stock report", "A letter asking forgiveness with the clues THY BEAUTIFUL", "A photograph of Sam Westing", "Crow's cleaning list"], answer: "C", note: "The mysterious letter and two clue words connect the missing clues to Angela's bag and deepen the mystery." },
] as const;

function Chapter14Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch14 ", "");
  return (
    <section className={`full-material ${section === "Class Material" ? "chapter12-class-material" : ""} ${section === "Homework" ? "chapter10-homework-material" : ""}`} id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 14 · PAIRS REPAIRED</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Class Material" && <>
        <section className="chapter11-class-sheet">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <p className="instructions">Use only Chapter 14. Discuss the evidence with a partner, then write your own answers.</p>
        <ChapterSummary chapter={14} />
          <h3>1. Pair Focus · Different Goals, Shared Game</h3>
          <p>Complete each box with a short detail from the chapter.</p>
          <div className="chapter-focus-grid">
            <p><strong>Turtle &amp; Flora</strong><br />How do they work together at the stockbroker&apos;s office?<br />____________________________________________</p>
            <p><strong>Judge Ford &amp; Sandy</strong><br />What do they learn by comparing clues and personal history?<br />____________________________________________</p>
            <p><strong>Chris &amp; Denton</strong><br />How does Chris persuade Denton to keep playing?<br />____________________________________________</p>
            <p><strong>Angela &amp; Sydelle</strong><br />How does Angela protect Sydelle&apos;s feelings?<br />____________________________________________</p>
          </div>
          <h3>2. Evidence or Theory?</h3>
          <p className="chapter11-focus"><strong>Known fact:</strong> Sandy links the clue words to several names.<br /><strong>Theory:</strong> One of those people may be the person Westing wants the heirs to identify.</p>
          <p><strong>Why should Judge Ford keep these two ideas separate?</strong></p><div className="writing-lines" />
          <h3>3. Questions</h3>
          <ol className="question-list short-list">
            <li>What does Turtle learn about her team&apos;s stocks, and how does she respond?<div className="writing-lines" /></li>
            <li>What does Theo discover about the words “May God thy gold refine”?<div className="writing-lines" /></li>
            <li>What new mystery appears when Angela looks inside her bag?<div className="writing-lines" /></li>
          </ol>
          <h3>4. Social Critical Thinking</h3>
          <p><strong>Angela does not tell Sydelle that she knows the earlier illness was made up. Is this kindness, dishonesty, or both?</strong> Explain with one chapter detail.</p>
          <p className="sentence-frame">Angela&apos;s choice is ___ because ___. One detail that supports my view is ___.</p><div className="writing-lines long" />
        </section>
        <section className="chapter11-answer-sheet teacher-key aligned-teacher-page"><span>TEACHER’S RESOURCE · THE WESTING GAME · CHAPTER 14</span><h2>Class Material · Questions &amp; Answers</h2>

          <p className="instructions">Use only Chapter 14. Discuss the evidence with a partner, then write your own answers.</p>
          <h3>1. Pair Focus · Different Goals, Shared Game</h3>
          <p>Complete each box with a short detail from the chapter.</p>
          <div className="chapter-focus-grid">
            <p><strong>Turtle &amp; Flora</strong><br />How do they work together at the stockbroker&apos;s office?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Turtle teaches Flora how to follow the ticker tape. Their losses test Turtle&apos;s confidence, but she keeps thinking like an investor.</span></p>
            <p><strong>Judge Ford &amp; Sandy</strong><br />What do they learn by comparing clues and personal history?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Sandy proposes several names hidden in their clue words. Judge Ford questions the theory and learns more about Sandy&apos;s work and boxing history.</span></p>
            <p><strong>Chris &amp; Denton</strong><br />How does Chris persuade Denton to keep playing?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Chris refuses to sign the check, knowing Denton wants his share. This pressure makes Denton keep returning to him.</span></p>
            <p><strong>Angela &amp; Sydelle</strong><br />How does Angela protect Sydelle&apos;s feelings?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Angela does not expose Sydelle&apos;s invented illness. She allows Sydelle to believe it may be in remission, which lifts Sydelle&apos;s spirits.</span></p>
          </div>
          <h3>2. Evidence or Theory?</h3>
          <p className="chapter11-focus"><strong>Known fact:</strong> Sandy links the clue words to several names.<br /><strong>Theory:</strong> One of those people may be the person Westing wants the heirs to identify.</p>
          <p><strong>Why should Judge Ford keep these two ideas separate?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> The clue connections are observations, but they do not prove that any named person is guilty. Judge Ford needs more evidence before reaching a conclusion.</p>
          <h3>3. Questions</h3>
          <ol className="question-list short-list">
            <li>What does Turtle learn about her team&apos;s stocks, and how does she respond?<p className="teacher-inline-answer"><strong>Sample answer:</strong> The stocks have gone down. Turtle is disappointed, but she believes an investor needs “nerves of steel” and does not give up.</p></li>
            <li>What does Theo discover about the words “May God thy gold refine”?<p className="teacher-inline-answer"><strong>Sample answer:</strong> The words come from a later stanza of “America, the Beautiful.” This gives the heirs a new way to examine language connected to the game.</p></li>
            <li>What new mystery appears when Angela looks inside her bag?<p className="teacher-inline-answer"><strong>Sample answer:</strong> Angela finds a letter asking forgiveness, addressed to “my daughter,” with the clue words THY BEAUTIFUL attached.</p></li>
          </ol>
          <h3>4. Social Critical Thinking</h3>
          <p><strong>Angela does not tell Sydelle that she knows the earlier illness was made up. Is this kindness, dishonesty, or both?</strong> Explain with one chapter detail.</p>
          <p className="sentence-frame">Angela&apos;s choice is ___ because ___. One detail that supports my view is ___.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Angela&apos;s choice can be seen as both. She hides the full truth, but she does so to protect Sydelle from humiliation while Sydelle is injured and lonely. Students may disagree if they support their view with evidence.</p>
        <h3>Additional Teacher Notes</h3><p className="teacher-inline-answer">After the snow clears, the partners return to the game in different ways: tracking stocks, studying clues, bargaining with partners, and following new evidence.</p><p className="teacher-inline-answer">The title “Pairs Repaired” fits because several teams begin functioning again, even when trust and goals remain uneven.</p></section>
      </>}
      {section === "Homework" && <div className="chapter10-combined-pack">
        <section className="chapter10-student-page">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <h3>Part A · Plot Check</h3><p className="instructions">Answer in complete sentences. Use details from Chapter 14.</p>
          <ol className="question-list short-list chapter10-homework">
            <li><h3><span className="question-number">1.</span>Why does Sandy refuse Judge Ford&apos;s tip, and what does she learn about his past?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">2.</span>Why is Judge Ford not satisfied with Sandy&apos;s six possible suspects?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">3.</span>How does Chris use the unsigned check to influence Denton?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">4.</span>Why does Angela avoid telling Sydelle the full truth about her earlier illness?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">5.</span>What does the letter in Angela&apos;s bag add to the mystery?</h3><div className="writing-lines" /></li>
          </ol>
          <h3 className="chapter10-quiz-heading">Part B · Quick Quiz</h3><p className="instructions">Choose the best answer.</p>
          <ol className="question-list chapter10-quiz-list">{chapter14Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol>
        </section>
        <section className="chapter10-answer-page teacher-key chapter12-homework-answers">
          <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 14</span><h2>Homework &amp; Quiz Answers</h2>
          <h3>Part A · Sample Answers</h3>
          <ol className="chapter12-homework-pairs">
            <li><strong>Why does Sandy refuse the tip?</strong><span>Judge Ford already gave him her $10,000 check. She also learns that he was fired after trying to organize workers and later earned money as a boxer.</span></li>
            <li><strong>Why are six suspects not enough?</strong><span>The clues are supposed to help identify one answer. Sandy&apos;s wordplay creates possibilities, but it does not prove which person, if any, is correct.</span></li>
            <li><strong>How does Chris influence Denton?</strong><span>Chris will not sign their shared check. Because Denton wants his half, he must keep visiting Chris and taking part in the game.</span></li>
            <li><strong>Why does Angela protect Sydelle?</strong><span>Angela understands that Sydelle invented the illness because she wanted attention. She avoids humiliating her injured partner and gives her hope.</span></li>
            <li><strong>What does the letter add?</strong><span>It places two new clue words in Angela&apos;s bag and raises questions about who wrote the letter, who “my daughter” is, and why forgiveness is requested.</span></li>
          </ol>
          <h3>Part B · Quiz Key &amp; Explanations</h3>
          <ol className="chapter12-homework-pairs">{chapter14Quiz.map((item) => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}. {item.note}</span></li>)}</ol>
        </section>
      </div>}
    </section>
  );
}

const chapter15Vocabulary = [
  ["soothsayer", "a person who claims to predict the future", "예언자"],
  ["profound", "showing deep meaning or serious thought", "심오한"],
  ["rigid", "stiff or not easily changed", "딱딱한, 융통성 없는"],
  ["obsequious", "too eager to please or obey someone", "지나치게 비위를 맞추는"],
  ["gossip", "information about people that may not be true", "소문, 험담"],
  ["clipping", "an article or picture cut from a newspaper", "신문 스크랩"],
  ["resemblance", "the quality of looking similar", "닮음, 유사함"],
  ["bribery", "the crime of offering or taking money for unfair influence", "뇌물 수수"],
  ["speculate", "to form an idea without complete evidence", "추측하다"],
  ["verify", "to check that information is true", "확인하다"],
] as const;

const chapter15Quiz = [
  { q: "What does Turtle say about Sam Westing's body?", a: ["It looked too peaceful for a murder victim", "It was missing from the coffin", "It looked exactly like Sandy", "It had a note in one hand", "It was covered with snow"], answer: "A", note: "Turtle remembers that Westing looked peaceful, so the group questions whether he was really murdered." },
  { q: "Who does Sandy remember leaving Sunset Towers on Halloween night?", a: ["Grace and Jake", "Theo and Doug", "Otis and Crow", "Flora and Turtle", "Angela and Denton"], answer: "C", note: "Sandy says that Otis and Crow were the only people he remembers going out that evening." },
  { q: "What do Judge Ford and Sandy study during their investigation?", a: ["Restaurant bills", "School records", "Stock certificates", "Newspaper clippings", "Medical charts"], answer: "D", note: "They use old newspaper clippings to investigate the Westing family and the heirs' past connections." },
  { q: "What does a photograph show about Violet Westing?", a: ["She owned Sunset Towers", "She danced with George Theodorakis", "She worked with Judge Ford", "She played chess with Turtle", "She opened a restaurant"], answer: "B", note: "The photograph shows Violet dancing with George and also makes Judge Ford notice Violet's resemblance to Angela." },
  { q: "Why does Judge Ford become worried about Angela and Theo?", a: ["They lost all their clues", "They plan to leave the building", "Their situation may resemble Violet and George's unhappy story", "They refuse to attend school", "They are accused of bribery"], answer: "C", note: "The possible parallel makes Judge Ford fear that a painful part of the past could repeat, though it remains an inference." },
] as const;

function Chapter15Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch15 ", "");
  return (
    <section className={`full-material ${section === "Class Material" ? "chapter12-class-material" : ""} ${section === "Homework" ? "chapter10-homework-material" : ""}`} id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 15 · FACT AND GOSSIP</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Class Material" && <>
        <section className="chapter11-class-sheet">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <p className="instructions">Use only Chapter 15. Separate what is known from what people remember, repeat, or infer.</p>
        <ChapterSummary chapter={15} />
          <h3>1. Evidence Check · What Kind of Information Is It?</h3>
          <p>Label each item <strong>fact, observation, gossip,</strong> or <strong>inference</strong>. Then explain which item needs the most checking.</p>
          <div className="chapter-focus-grid">
            <p><strong>Newspaper record</strong><br />A clipping reports Violet&apos;s engagement to a state senator.<br />Type: ____________________</p>
            <p><strong>Photo detail</strong><br />A photograph shows Violet dancing with George Theodorakis.<br />Type: ____________________</p>
            <p><strong>Story people repeat</strong><br />Violet loved George and did not want to marry the politician.<br />Type: ____________________</p>
            <p><strong>Judge Ford&apos;s worry</strong><br />Angela and Theo&apos;s story may repeat the past.<br />Type: ____________________</p>
          </div>
          <p><strong>Which item needs the most verification, and why?</strong></p><div className="writing-lines" />
          <h3>2. Plot Questions</h3>
          <ol className="question-list short-list">
            <li>How does Turtle react to her team&apos;s stock loss?<div className="writing-lines" /></li>
            <li>Why does Westing&apos;s peaceful appearance make the group question the murder story?<div className="writing-lines" /></li>
            <li>Why do the different descriptions of Mrs. Westing matter to Judge Ford&apos;s investigation?<div className="writing-lines" /></li>
          </ol>
          <h3>3. Social Critical Thinking</h3>
          <p><strong>Can gossip ever help an investigation?</strong> Explain one possible benefit and one danger. Use Chapter 15.</p>
          <p className="sentence-frame">Gossip may help by ___. However, it can harm people when ___. In this chapter, ___.</p><div className="writing-lines long" />
          <h3>Simpler Wording</h3><p>Which information is proven? Which information is only a story or guess? Why should we check before accusing someone?</p><div className="writing-lines" />
        </section>
        <section className="chapter11-answer-sheet teacher-key aligned-teacher-page"><span>TEACHER’S RESOURCE · THE WESTING GAME · CHAPTER 15</span><h2>Class Material · Questions &amp; Answers</h2>

          <p className="instructions">Use only Chapter 15. Separate what is known from what people remember, repeat, or infer.</p>
          <h3>1. Evidence Check · What Kind of Information Is It?</h3>
          <p>Label each item <strong>fact, observation, gossip,</strong> or <strong>inference</strong>. Then explain which item needs the most checking.</p>
          <div className="chapter-focus-grid">
            <p><strong>Newspaper record</strong><br />A clipping reports Violet&apos;s engagement to a state senator.<br />Type: <br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Fact within the chapter: the clipping reports Violet&apos;s engagement. A newspaper can still be incomplete, but the report is documented.</span></p>
            <p><strong>Photo detail</strong><br />A photograph shows Violet dancing with George Theodorakis.<br />Type: <br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Observation: the picture visibly shows Violet dancing with George. What the dance means is not proven by the image alone.</span></p>
            <p><strong>Story people repeat</strong><br />Violet loved George and did not want to marry the politician.<br />Type: <br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Gossip: it may point investigators toward useful questions, but the chapter does not present it as verified proof.</span></p>
            <p><strong>Judge Ford&apos;s worry</strong><br />Angela and Theo&apos;s story may repeat the past.<br />Type: <br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Inference: she notices similarities and predicts a possible danger. Her concern is reasonable, but it is not yet a fact.</span></p>
          </div>
          <p><strong>Which item needs the most verification, and why?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> The story about Violet’s feelings needs checking because it is repeated as gossip. Judge Ford’s prediction also needs evidence; a similarity does not prove that events will repeat.</p>
          <h3>2. Plot Questions</h3>
          <ol className="question-list short-list">
            <li>How does Turtle react to her team&apos;s stock loss?<p className="teacher-inline-answer"><strong>Sample answer:</strong> Turtle treats the loss as temporary and says it is only a paper loss. She stays confident instead of selling in panic.</p></li>
            <li>Why does Westing&apos;s peaceful appearance make the group question the murder story?<p className="teacher-inline-answer"><strong>Sample answer:</strong> Turtle remembers that he looked too peaceful. This observation conflicts with the claim of a violent death, so the group asks whether murder really occurred.</p></li>
            <li>Why do the different descriptions of Mrs. Westing matter to Judge Ford&apos;s investigation?<p className="teacher-inline-answer"><strong>Sample answer:</strong> Sandy and Judge Ford remember different features. The conflict shows that memory can be unreliable and that they need stronger evidence about her identity.</p></li>
          </ol>
          <h3>3. Social Critical Thinking</h3>
          <p><strong>Can gossip ever help an investigation?</strong> Explain one possible benefit and one danger. Use Chapter 15.</p>
          <p className="sentence-frame">Gossip may help by ___. However, it can harm people when ___. In this chapter, ___.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Gossip can suggest people, motives, or events to investigate. However, repeating it as fact can damage a person&apos;s reputation or lead to a false accusation. Investigators should use gossip to form questions, then verify those questions with reliable evidence.</p>
          <h3>Simpler Wording</h3><p>Which information is proven? Which information is only a story or guess? Why should we check before accusing someone?</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> The clipping documents an engagement, and the photograph shows a dance. Stories about feelings and predictions about Angela and Theo need verification. Checking evidence helps avoid unfair accusations.</p>
        <h3>Additional Teacher Notes</h3><p className="teacher-inline-answer">Daily life starts again after the storm, but the heirs keep investigating. Judge Ford and Sandy compare memories, newspaper records, photographs, and stories about Violet Westing.</p><p className="teacher-inline-answer">A clue is not automatically proof. Students should name the source of information and decide how reliable it is before drawing a conclusion.</p></section>
      </>}
      {section === "Homework" && <div className="chapter10-combined-pack">
        <section className="chapter10-student-page">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <h3>Part A · Plot Check</h3><p className="instructions">Answer in complete sentences. Use details from Chapter 15.</p>
          <ol className="question-list short-list chapter10-homework">
            <li><h3><span className="question-number">1.</span>How does Turtle respond when she learns that her team has lost $3,000 in the stock market?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">2.</span>Why does the driveway conversation make the heirs question whether Westing was murdered?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">3.</span>What does Sandy remember about who left Sunset Towers on Halloween, and why is memory not final proof?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">4.</span>What do Judge Ford and Sandy learn from the newspaper clipping and photograph?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">5.</span>Why should the story about Violet and George be verified before it is treated as fact?</h3><div className="writing-lines" /></li>
          </ol>
          <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3><p className="instructions">Choose the best answer.</p>
          <ol className="question-list chapter10-quiz-list">{chapter15Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol>
        </section>
        <section className="chapter10-answer-page teacher-key chapter12-homework-answers">
          <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 15</span><h2>Homework &amp; Quiz Answers</h2>
          <h3>Part A · Sample Answers</h3>
          <ol className="chapter12-homework-pairs">
            <li><strong>How does Turtle respond to the loss?</strong><span>She does not panic. Turtle calls it a paper loss and believes the stocks may rise again, showing confidence and patience.</span></li>
            <li><strong>Why do the heirs question the murder?</strong><span>Turtle says Westing looked too peaceful for someone who had been murdered. The discussion shows that the will&apos;s claim and the heirs&apos; observations do not fit neatly together.</span></li>
            <li><strong>What does Sandy remember, and why is it not proof?</strong><span>He remembers only Otis and Crow leaving that evening. Memory can be incomplete or mistaken, so his statement is useful testimony but does not prove guilt.</span></li>
            <li><strong>What do the clipping and photograph show?</strong><span>The clipping reports Violet&apos;s engagement to a state senator. The photograph shows Violet dancing with George Theodorakis and reveals that Violet resembles Angela.</span></li>
            <li><strong>Why verify the story?</strong><span>The story about Violet loving George could explain a motive or connection, but it is presented as gossip. Treating it as fact without evidence could create a false conclusion.</span></li>
          </ol>
          <h3>Part B · Quiz Key &amp; Explanations</h3>
          <ol className="chapter12-homework-pairs">{chapter15Quiz.map((item) => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}. {item.note}</span></li>)}</ol>
        </section>
      </div>}
    </section>
  );
}

const chapter16Vocabulary = [
  ["vaguely", "without a clear or exact idea", "막연하게, 희미하게"],
  ["jitters", "nervous feelings that make it hard to stay calm", "초조함, 불안감"],
  ["fragments", "small pieces broken from a larger object", "조각, 파편"],
  ["scorched", "burned on the surface by strong heat", "그을린, 표면이 탄"],
  ["sneering", "showing disrespect with a mocking expression or voice", "비웃는, 조롱하는"],
  ["traumatic", "causing severe shock or emotional distress", "충격적인, 정신적 상처를 주는"],
  ["amnesia", "a condition in which memories are partly or completely lost", "기억 상실"],
  ["despondently", "in a deeply sad and discouraged way", "낙담하여, 풀이 죽어"],
  ["incriminating", "suggesting that someone is responsible for wrongdoing", "혐의를 드러내는, 유죄를 시사하는"],
  ["scarring", "the formation of lasting marks after an injury heals", "흉터가 남는 것"],
] as const;

const chapter16Homework = [
  { q: "Why does Angela feel uncomfortable at her own wedding shower?", answer: "The guests mainly belong to Grace's social circle. Angela thinks about the careers her college friends are pursuing, suggesting that the celebration does not reflect her own wishes." },
  { q: "What does Angela do when Turtle reaches toward the gift, and what happens next?", answer: "Angela pulls the package away from Turtle and toward herself. It explodes, burning her hands and cutting her cheek. Her action helps protect her sister." },
  { q: "How does the police captain describe the explosions? Why might the heirs disagree?", answer: "He treats them as childish pranks involving fireworks. The heirs have experienced real injury and fear, so the label seems to underestimate the harm." },
  { q: "How does Turtle's visit reveal both loyalty and a problem with her choices?", answer: "Turtle supports Angela but also removes evidence from her bag. Protecting her sister this way can obstruct accountability and leave others at risk." },
  { q: "What does Sydelle learn by listening in the hospital, and how does this change the reader's view of Angela?", answer: "Sydelle realizes that Angela is the bomber. Angela's quiet, innocent appearance can no longer be treated as reliable evidence about her actions." },
] as const;

const chapter16Quiz = [
  { q: "Where does the third explosion occur?", a: ["In Judge Ford's kitchen", "At Angela's wedding shower", "Inside the elevator", "In the coffee shop", "At the Westing mansion"], answer: "B", note: "A gift explodes during the shower in the Wexler apartment." },
  { q: "Which action helps keep Turtle from being injured?", a: ["She runs to the lobby", "Grace hides the presents", "The captain opens the box", "Angela moves the gift away from her", "Sydelle warns the guests"], answer: "D", note: "Angela draws the package toward herself when Turtle tries to look inside." },
  { q: "Why is the captain's description of the explosions troubling?", a: ["Calling them pranks can minimize real harm", "He says nobody lives in the building", "He accuses every heir", "He denies fireworks exist", "He identifies the bomber immediately"], answer: "A", note: "Angela's injuries show that the consequences are serious." },
  { q: "What does Turtle say she removed from Angela's bag?", a: ["Wedding invitations", "A stock certificate", "Sydelle's crutches", "Judge Ford's photographs", "Incriminating evidence"], answer: "E", note: "Her admission links Angela to the explosions." },
  { q: "Which conclusion does Sydelle reach at the end?", a: ["Turtle has won the game", "The gifts came from Westing", "Angela is the bomber", "Denton stole the notebook", "No one was injured"], answer: "C", note: "She overhears the sisters while pretending to sleep." },
] as const;

const chapter16ClassQuestions = [
  { q: "What makes the final hospital conversation a turning point in the mystery?", answer: "The conversation exposes Angela's involvement. The reader must reconsider an apparently harmless character rather than judge guilt by appearance." },
  { q: "How can Angela's movement of the gift show concern for Turtle while the explosion still makes Angela responsible for harm?", answer: "She acts to protect Turtle at that moment. A caring action does not erase responsibility for setting a dangerous event in motion." },
  { q: "Why does knowing the bomber's identity not solve the whole Westing game?", answer: "The revelation answers a question about the explosions. It does not establish the solution to Westing's challenge or prove who caused his death." },
] as const;

function Chapter16PrintButtons() {
  return <div className="chapter16-print-buttons"><button onClick={() => printCurrentPage({ key: "printChapter16", value: "student" })}>Print Student Page</button><button onClick={() => printCurrentPage({ key: "printChapter16", value: "answers" })}>Print Answer Page</button></div>;
}

function Chapter16Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch16 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 16 · THE THIRD BOMB</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 16 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 16. Give a detail from the chapter to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={16} />
        <h3>1. Turning Point · What Changes?</h3>
        <p>How do the following moments change our understanding of Angela?</p>
        <div className="chapter-focus-grid"><p><strong>During the shower</strong><br />What does she do when Turtle reaches for the gift?<br />_______________________________</p><p><strong>At the hospital</strong><br />What does Sydelle learn from the sisters?<br />_______________________________</p></div>
        <p>Which moment changes the mystery most? Explain why.</p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter16ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Loyalty & Responsibility</h3>
        <p>When someone you love causes harm, what should loyalty require? Evaluate Turtle's decision and propose a responsible alternative.</p>
        <p className="sentence-frame">Turtle shows loyalty by ___. This creates a problem because ___. A better response would be ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Can you care about someone and still ask them to tell the truth? Explain.</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter16Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter16Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>ANSWER PAGE · THE WESTING GAME · CHAPTER 16</span><h2>{isClass ? "Class Material Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>1. Turning Point · What Changes?</h3>
        <p>How do the following moments change our understanding of Angela?</p>
        <div className="chapter-focus-grid"><p><strong>During the shower</strong><br />What does she do when Turtle reaches for the gift?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Angela pulls the package away from Turtle and toward herself, protecting Turtle from the explosion.</span></p><p><strong>At the hospital</strong><br />What does Sydelle learn from the sisters?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Sydelle learns that Angela is the bomber by overhearing the sisters.</span></p></div>
        <p>Which moment changes the mystery most? Explain why.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> The hospital conversation changes the mystery most because it reveals Angela’s involvement. Her protective action does not erase her responsibility.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter16ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Loyalty & Responsibility</h3>
        <p>When someone you love causes harm, what should loyalty require? Evaluate Turtle's decision and propose a responsible alternative.</p>
        <p className="sentence-frame">Turtle shows loyalty by ___. This creates a problem because ___. A better response would be ___.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Turtle shows loyalty by protecting Angela, but removing evidence hides the truth. She could support her sister while urging her to tell a trusted adult and the investigators what happened.</p>
        <h3>Simpler Question</h3><p>Can you care about someone and still ask them to tell the truth? Explain.</p>
      <p className="teacher-inline-answer"><strong>Sample answer:</strong> Yes. Caring about someone can include asking them to tell the truth, take responsibility, and prevent further harm.</p></> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter16Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key & Explanations</h3><ol className="chapter12-homework-pairs">{chapter16Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter17Vocabulary = [
  ["jittery", "nervous and unable to relax", "초조한, 불안한"],
  ["parcel", "a package wrapped for delivery", "소포"],
  ["incinerator", "a device or furnace used to burn waste", "소각로"],
  ["bullish", "expecting prices to rise", "가격 상승을 예상하는"],
  ["bearish", "expecting prices to fall", "가격 하락을 예상하는"],
  ["painstakingly", "with great care and attention to detail", "공들여, 꼼꼼하게"],
  ["cull", "to select useful information from a larger amount", "골라내다, 추려내다"],
  ["lawsuit", "a legal disagreement decided in court", "소송"],
  ["elude", "to escape or remain difficult to understand", "피하다, 이해되지 않다"],
  ["deliverance", "rescue or freedom from danger or suffering", "구원, 구조"],
] as const;

const chapter17Homework = [
  { q: "Why does the bomb squad inspect packages delivered to Sunset Towers?", answer: "After three explosions, the residents fear that another package may be dangerous. Even ordinary gifts now seem suspicious." },
  { q: "How does Turtle's call for Mrs. Baumbach show the effect of fear on the residents?", answer: "People hear “BAUM-bach” as “bomb.” Their fear makes them interpret a harmless sound as a warning." },
  { q: "How do Jake, Grace, and Mr. Hoo turn PURPLE FRUITED into a possible answer?", answer: "Jake uses wordplay to connect purple and fruited with a plum. This leads them to suspect the lawyer E. J. Plum, but it is only one interpretation." },
  { q: "What past conflict between Mr. Hoo and Sam Westing does Sandy report?", answer: "Mr. Hoo sued Westing because he believed Westing had taken his disposable-paper-diaper idea. The case ended in a cash settlement, but Hoo still felt cheated." },
  { q: "What solution does Theo find in his clues, and why should he be cautious?", answer: "Theo rearranges parts of the clues into NH4NO3, the formula for ammonium nitrate, and the remaining letters spell OTIS. The pattern is interesting, but wordplay alone does not prove that Otis is guilty." },
] as const;

const chapter17Quiz = [
  { q: "Why are packages at Sunset Towers being inspected?", a: ["The mail carrier is on strike", "The heirs expect new clues", "People fear another explosive package", "Grace has lost a gift", "The packages have no addresses"], answer: "C", note: "The third explosion makes even normal deliveries seem dangerous." },
  { q: "Who is helping Madame Hoo learn more English?", a: ["Jake Wexler", "Judge Ford", "Theo Theodorakis", "Sandy McSouthers", "E. J. Plum"], answer: "A", note: "Jake eats at the restaurant and helps Madame Hoo practice English." },
  { q: "Who do Grace and Mr. Hoo connect with the words PURPLE FRUITED?", a: ["Otis Amber", "Crow", "Flora Baumbach", "E. J. Plum", "Denton Deere"], answer: "D", note: "Jake's wordplay links the clues to a plum and therefore to the lawyer E. J. Plum." },
  { q: "What is Mr. Hoo's past connection to Sam Westing?", a: ["He taught Westing chemistry", "He sued Westing over a disposable-diaper invention", "He managed the Westing mansion", "He delivered Westing's mail", "He was Westing's doctor"], answer: "B", note: "Hoo believed Westing had taken his invention and later settled the lawsuit for money." },
  { q: "What name remains after Theo forms NH4NO3 from the clue letters?", a: ["Sandy", "Plum", "Crow", "Hoo", "Otis"], answer: "E", note: "The unused letters spell OTIS, causing Theo to suspect Otis Amber." },
] as const;

const chapter17ClassQuestions = [
  { q: "Why can Jake's Plum solution and Theo's Otis solution both seem convincing?", answer: "Each uses a recognizable pattern in the clue words. Jake uses meaning and wordplay, while Theo rearranges letters into a chemical formula and a name." },
  { q: "What evidence is missing from both solutions?", answer: "Neither solution includes direct proof that the named person caused Westing's death or the explosions. A clever match is still only a theory." },
  { q: "How does fear change the way the residents interpret ordinary events?", answer: "Harmless packages and Turtle's call of “Baumbach” sound dangerous after the explosions. Fear makes people notice threats first and check facts later." },
] as const;

function Chapter17Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch17 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 17 · SOME SOLUTIONS</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 17 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 17. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={17} />
        <h3>1. Clue Paths · Same Evidence, Different Solutions</h3>
        <p>Complete the two possible paths. Then decide whether either path proves guilt.</p>
        <div className="chapter-focus-grid">
          <p><strong>Jake's wordplay</strong><br />PURPLE + FRUITED → a kind of fruit → __________<br />Possible person: __________</p>
          <p><strong>Theo's letter pattern</strong><br />Clue letters → NH4NO3 + __________<br />Possible person: __________</p>
        </div>
        <p><strong>Which solution seems stronger? What additional evidence would you need?</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter17ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · A Pattern Is Not Proof</h3>
        <p>People often notice information that supports what they already suspect. How can a fair investigator test a strong-looking pattern before accusing someone?</p>
        <p className="sentence-frame">The pattern suggests ___. It does not prove ___. A fair next step would be ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>A clue points to a name. Is that enough to say the person is guilty? Why or why not?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter17Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter17Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 17</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>1. Clue Paths · Same Evidence, Different Solutions</h3>
        <p>Complete the two possible paths. Then decide whether either path proves guilt.</p>
        <div className="chapter-focus-grid">
          <p><strong>Jake's wordplay</strong><br />PURPLE + FRUITED → a kind of fruit → <br />Possible person: <br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> PURPLE + FRUITED → plum. Possible person: E. J. Plum.</span></p>
          <p><strong>Theo's letter pattern</strong><br />Clue letters → NH4NO3 + <br />Possible person: <br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> Clue letters → NH4NO3 + OTIS. Possible person: Otis Amber.</span></p>
        </div>
        <p><strong>Which solution seems stronger? What additional evidence would you need?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Either may look convincing, but neither proves guilt. Students may favour one with reasons. Verified actions, opportunity, physical evidence, or reliable testimony are needed.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter17ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · A Pattern Is Not Proof</h3>
        <p>People often notice information that supports what they already suspect. How can a fair investigator test a strong-looking pattern before accusing someone?</p>
        <p className="sentence-frame">The pattern suggests ___. It does not prove ___. A fair next step would be ___.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> A fair investigator should consider other explanations, look for evidence that could disprove the pattern, and verify the person’s actions before accusing anyone.</p>
        <h3>Simpler Question</h3><p>A clue points to a name. Is that enough to say the person is guilty? Why or why not?</p>
      <p className="teacher-inline-answer"><strong>Sample answer:</strong> No. A name in a clue is a lead, not proof. Check the person’s actions and seek independent supporting evidence.</p></> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter17Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key & Explanations</h3><ol className="chapter12-homework-pairs">{chapter17Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter18Vocabulary = [
  ["conferring", "talking together to exchange ideas or make a decision", "의논하는"],
  ["propellant", "a substance that pushes or drives something forward", "추진제"],
  ["ailment", "an illness or health problem", "질병, 병"],
  ["malady", "a disease or physical disorder", "질환, 병"],
  ["coyly", "in a shy or secretive way", "수줍게, 내숭스럽게"],
  ["swatch", "a small sample of cloth or material", "천 조각, 견본"],
  ["neurologist", "a doctor who treats the brain and nervous system", "신경과 의사"],
  ["pneumonia", "a serious infection of the lungs", "폐렴"],
  ["blistered", "having painful bubbles on the skin from rubbing or heat", "물집이 생긴"],
  ["postpone", "to move an event to a later time", "연기하다"],
] as const;

const chapter18Homework = [
  { q: "What new names do Flora and Turtle use for each other, and what do the names show?", answer: "Flora calls Turtle Alice, and Turtle calls Flora Baba. The names show that their partnership has become warm and family-like." },
  { q: "Why does Theo ask Doug to follow Otis Amber?", answer: "Theo's clue solution leaves the name OTIS after he forms the explosive formula NH4NO3. He treats the name as a lead and wants Doug to learn what Otis does." },
  { q: "Why is Doug reluctant to track Otis at first?", answer: "Doug wants to prepare for Saturday's track meet. Winning may help him earn an athletic scholarship, so the game is not his first priority." },
  { q: "What happens after Doug follows Otis around town?", answer: "Doug becomes exhausted and gets sore, blistered feet. Otis surprises him and delivers E. J. Plum's message that every heir must meet at the Westing house on Saturday night." },
  { q: "How does Denton's news change Chris's view of his partner?", answer: "Denton finds a neurologist who may help Chris with new medicine. Chris realizes that Denton truly cares about helping him, not only about winning money." },
] as const;

const chapter18Quiz = [
  { q: "Who now braids Turtle's hair each morning?", a: ["Grace Wexler", "Angela Wexler", "Flora Baumbach", "Judge Ford", "Madame Hoo"], answer: "C", note: "Flora's daily care shows the growing affection between the two partners." },
  { q: "What does Turtle begin to call Flora?", a: ["Baba", "Mama", "Aunt Grace", "Rosalie", "Mrs. Westing"], answer: "A", note: "Baba is Turtle's affectionate name for Flora." },
  { q: "Why is Saturday's track meet important to Doug?", a: ["It is part of the will", "It may help him win a scholarship", "Otis will race him", "His father will give him the clues", "Judge Ford ordered him to compete"], answer: "B", note: "Doug hopes success in the meet will lead to an athletic scholarship." },
  { q: "Whom does Doug follow around town?", a: ["E. J. Plum", "Sandy McSouthers", "Denton Deere", "Otis Amber", "James Hoo"], answer: "D", note: "Theo asks Doug to track Otis because the clue letters seem to point to his name." },
  { q: "What message does Otis deliver after catching Doug?", a: ["The game is canceled", "The heirs must leave Sunset Towers", "All heirs must meet at the Westing house Saturday night", "Doug has won the inheritance", "Angela must return home"], answer: "C", note: "The message comes from E. J. Plum and calls all the heirs to another meeting." },
] as const;

const chapter18ClassQuestions = [
  { q: "What does Flora's care for Turtle reveal about their relationship?", answer: "Flora braids Turtle's hair, praises her intelligence, and calls her Alice. Turtle answers with the affectionate name Baba, showing trust and a family-like bond." },
  { q: "What does Doug actually learn by following Otis?", answer: "He sees Otis making ordinary trips and deliveries. He receives Plum's meeting notice, but he does not find proof that Otis made a bomb or murdered Westing." },
  { q: "How does Denton's help for Chris challenge an earlier impression of Denton?", answer: "Denton once seemed proud and focused on his own expertise. By finding a neurologist and possible medicine, he shows real concern for Chris." },
] as const;

function Chapter18Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch18 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 18 · THE TRACKERS</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 18 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 18. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={18} />
        <h3>1. Tracking Map · Observation Is Not Proof</h3>
        <p>Complete the path. Separate what Theo suspects from what Doug actually observes.</p>
        <div className="chapter-focus-grid">
          <p><strong>Theory</strong><br />Clue letters → NH4NO3 + __________<br />Theo suspects: __________</p>
          <p><strong>Observation</strong><br />Doug follows: __________<br />The message comes from: __________</p>
        </div>
        <p><strong>Does Doug find proof that Otis is guilty? Explain.</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter18ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Privacy & Fairness</h3>
        <p>Is it fair to follow someone secretly because a clue seems to point to that person&apos;s name? Balance safety, privacy, and the risk of a false accusation.</p>
        <p className="sentence-frame">Following Otis may help because ___. It may be unfair because ___. A more responsible next step would be ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Theo suspects Otis. Does that mean Otis is guilty? What should Theo check?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter18Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter18Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 18</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>Flora and Turtle&apos;s partnership grows more loving as Flora braids Turtle&apos;s hair and they call each other Alice and Baba. Theo&apos;s clue theory leads Doug to track Otis, but Doug finds ordinary activity rather than proof of guilt. Otis delivers Plum&apos;s order for all heirs to return to the Westing house. Denton&apos;s effort to find a neurologist also reveals genuine care for Chris.</p>
        <h3>1. Tracking Map · Observation Is Not Proof</h3>
        <div className="chapter-focus-grid">
          <p><strong>Theory</strong><br />Clue letters → NH4NO3 + <strong>OTIS</strong><br />Theo suspects: <strong>Otis Amber</strong></p>
          <p><strong>Observation</strong><br />Doug follows: <strong>Otis</strong><br />The message comes from: <strong>E. J. Plum</strong></p>
        </div>
        <p><strong>Does Doug find proof that Otis is guilty?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> No. Doug sees Otis travel around town and deliver a meeting notice, but he does not observe a crime. The trip creates information, not proof of guilt.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter18ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Privacy & Fairness</h3>
        <p className="teacher-inline-answer"><strong>Sample answer:</strong> The heirs have a safety reason to investigate, but a name hidden in wordplay is weak evidence. Secretly following Otis invades his privacy and could strengthen a false belief. They should verify the clue, record only relevant facts, and avoid accusing him without independent evidence.</p>
        <h3>Simpler Question</h3><p className="teacher-inline-answer"><strong>Sample answer:</strong> No. Theo has a clue, not proof. He should check Otis&apos;s actions and look for other evidence.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter18Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key & Explanations</h3><ol className="chapter12-homework-pairs">{chapter18Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter19Vocabulary = [["relative", "a person in your family", "친척"], ["maiden name", "a family name used before marriage", "결혼 전 성"], ["identity", "who someone is", "신원, 정체"], ["mistaken", "based on an error", "잘못된"], ["suspect", "to think someone may be responsible", "의심하다"], ["evidence", "facts that help establish what is true", "증거"], ["connection", "a link between people or things", "관계, 연결"], ["reputation", "what other people generally think of someone", "평판"], ["investigate", "to examine facts to learn what happened", "조사하다"], ["assumption", "an idea accepted without enough proof", "추정, 가정"]] as const;
const chapter19Homework = [{"q": "What is happening to Westing Paper Products stock?", "answer": "Its price is rising, exciting Turtle and Flora."}, {"q": "How does Turtle try to follow the stock market at school?", "answer": "She listens to her radio and makes excuses about her health to leave class."}, {"q": "Which surname connects Grace’s background with Crow’s past?", "answer": "Windkloppel: Grace’s maiden name matches the surname of Crow’s former husband."}, {"q": "What two similar names lead Ford to question the choice of an heir?", "answer": "Sybil Pulaski and Sydelle Pulaski. Ford concludes that the wrong person was selected."}, {"q": "Why should the investigators distinguish a family-name connection from a complete explanation?", "answer": "A shared name is a lead. They still need evidence explaining the relationship and its relevance to the game."}] as const;
const chapter19ClassQuestions = [{"q": "Character Focus: How does Turtle’s behavior show a conflict between the game and school?", "answer": "Her attention stays on the stock market. Her excuses show how winning distracts her from school responsibilities."}, {"q": "Clues: Why does the name Windkloppel matter?", "answer": "It links Grace’s family background with Crow’s past, giving Ford and Sandy a new connection to investigate."}, {"q": "Turning Point: Why does the Pulaski discovery change the investigation?", "answer": "It suggests the selection of heirs included a mistake, so the investigators must reconsider assumptions about why everyone was chosen."}] as const;
const chapter19Quiz = [{"q": "Who watches stock prices at the broker’s office?", "a": ["Flora", "Angela", "Crow", "Doug", "Grace"], "answer": "A", "note": "Flora follows the market while Turtle is at school."}, {"q": "What distracts Turtle during school?", "a": ["A track meet", "Stock reports", "A wedding rehearsal", "Chess lessons", "A restaurant menu"], "answer": "B", "note": "Turtle is trying to follow WPP prices."}, {"q": "What is Grace’s maiden name?", "a": ["Pulaski", "Baumbach", "Theodorakis", "Windkloppel", "Amber"], "answer": "D", "note": "The surname becomes a new investigative lead."}, {"q": "Which name is important to the mistaken-identity discovery?", "a": ["Rosalie Baumbach", "Violet Wexler", "Sybil Pulaski", "Alice Hoo", "Josie Amber"], "answer": "C", "note": "Sybil and Sydelle have similar names but are different people."}, {"q": "Which conclusion is best supported at this point?", "a": ["Every question has been solved", "A surname proves guilt", "Sydelle knows every answer", "The game has ended", "Earlier assumptions need checking"], "answer": "E", "note": "New information challenges the investigators’ earlier picture."}] as const;

function Chapter19Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch19 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 19 · ODD RELATIVES</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 19 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 19. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={19} />
        <h3>1. Clue Map · Names and Connections</h3>
        <p>Complete each link using Chapter 19: Grace’s maiden name → ______; Crow’s former husband’s surname → ______; the intended Pulaski → ______.</p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter19ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Critical Thinking · Labels and Fairness</h3>
        <p>Can a person’s reputation or family name tell us whether that person is trustworthy? Explain with one chapter detail.</p>
        <p className="sentence-frame">People may assume ___. However, the chapter shows ___. We should check ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Does having a similar name mean two people are the same person? Explain.</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter19Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter19Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 19</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>The rising market absorbs Turtle and Flora. Ford and Sandy discover a surname link involving Grace and Crow, then recognize a possible mix-up between Sybil and Sydelle Pulaski.</p>
        <h3>1. Clue Map · Answers</h3><p>Windkloppel; Windkloppel; Sybil Pulaski. These are investigative leads, not proof of a crime.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter19ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Critical Thinking · Sample Answer</h3><p>A reputation gives an incomplete picture. Ford resists reducing Jake to the label “bookie.” Students should distinguish a label from evidence of someone’s actions.</p>
        <h3>Simpler Question · Answer</h3><p>No. Sybil and Sydelle are different people despite their similar names.</p>
        <p className="instructions">Teacher note: Stop at Chapter 19; do not explain later revelations. Vocabulary is a chapter study bank, not a verified list of words quoted from the text.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter19Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key & Explanations</h3><ol className="chapter12-homework-pairs">{chapter19Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter20Vocabulary = [
  ["legitimate", "reasonable, acceptable, or justified", "타당한, 정당한"],
  ["sprinted", "ran very fast for a short distance", "전력 질주했다"],
  ["wincing", "pulling back because of pain or discomfort", "고통으로 움찔하는"],
  ["faltered", "hesitated or lost confidence while speaking", "말을 더듬거나 주저했다"],
  ["hack", "a dishonest or unimportant person, especially in politics", "부정직한 정치꾼"],
  ["eloped", "ran away secretly to get married", "도망가서 결혼했다"],
  ["plotted", "planned something secretly in advance", "몰래 계획했다"],
  ["loathed", "hated very strongly", "몹시 싫어했다"],
  ["miscalculation", "a mistake in calculation or judgment", "계산 착오, 판단 실수"],
  ["alibi", "evidence that a person was elsewhere when an event happened", "알리바이"],
] as const;

const chapter20Homework = [
  { q: "What decision do Turtle and Flora make about their Westing Paper Products stock?", answer: "When WPP reaches fifty-two dollars, its highest price in fifteen years, Turtle tells Flora to sell. Their patient investment produces a profit." },
  { q: "Why are Doug's feet no longer hurting while he follows Otis?", answer: "Doug is using Mr. Hoo's paper innersoles. They protect his feet while he continues tracking Otis." },
  { q: "Why is Theo in the hospital, and what do investigators learn about him?", answer: "Theo makes a miscalculation while experimenting with chemical fertilizers, causing an explosion that sends glass into his skin. The bomb squad questions him, but he has alibis for the earlier bombings." },
  { q: "What does George Theodorakis reveal about Violet Westing?", answer: "George and Violet were childhood sweethearts who planned to marry. Violet's mother separated them and arranged for Violet to marry a politician, but Violet died by suicide instead." },
  { q: "Whom do Judge Ford and Sandy decide may be in danger, and why?", answer: "They believe Mrs. Westing is one of the heirs and may be Westing's target because he could blame her for Violet's death. They decide that she must be protected." },
] as const;

const chapter20ClassQuestions = [
  { q: "Which parts of George's story are direct information, and which part is Judge Ford's inference?", answer: "George directly explains his relationship with Violet and how her mother stopped their marriage. Ford infers that Westing wants to punish Mrs. Westing and that she is hidden among the heirs." },
  { q: "Why does George falter while telling Violet's story?", answer: "The memory is painful and personal. He lost the person he loved, so speaking about her death is emotionally difficult." },
  { q: "How does Theo's accident show the danger of acting on an untested theory?", answer: "Theo experiments with a formula before fully checking it and gets hurt. The event shows that a clever idea can be dangerous when it is treated as certain." },
] as const;

const chapter20Quiz = [
  { q: "At what price does Turtle tell Flora to sell WPP?", a: ["Twenty-five dollars", "Forty dollars", "Fifty-two dollars", "One hundred dollars", "Two hundred dollars"], answer: "C", note: "WPP reaches fifty-two dollars, its highest price in fifteen years." },
  { q: "What helps Doug's feet while he follows Otis?", a: ["A new bicycle", "Paper innersoles", "A doctor's medicine", "Heavy boots", "A taxi"], answer: "B", note: "Mr. Hoo's paper innersoles reduce the pain from Doug's long walks." },
  { q: "Why is Theo taken to the hospital?", a: ["He loses the track meet", "Otis attacks him", "He falls at the mansion", "A science experiment explodes", "He becomes ill from food"], answer: "D", note: "Theo's fertilizer experiment explodes after a miscalculation." },
  { q: "Who prevented George and Violet from marrying?", a: ["Mrs. Westing", "Sam Westing", "Judge Ford", "E. J. Plum", "Sandy McSouthers"], answer: "A", note: "Violet's mother wanted her to marry a more important man." },
  { q: "What conclusion do Judge Ford and Sandy reach?", a: ["George caused the bombs", "Theo has solved the game", "Mrs. Westing may be an heir who needs protection", "The Westing game is finished", "Sydelle is Violet Westing"], answer: "C", note: "They think Westing may want to punish his former wife for Violet's death." },
] as const;

function Chapter20Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch20 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 20 · CONFESSIONS</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 20 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 20. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={20} />
        <h3>1. Cause &amp; Inference Map · Violet&apos;s Story</h3>
        <p>Complete the sequence. Mark each step <strong>F</strong> for fact from George or <strong>I</strong> for Judge Ford&apos;s inference.</p>
        <div className="chapter-focus-grid">
          <p><strong>Past events</strong><br />George + Violet planned to ______.<br />Mrs. Westing arranged a marriage to a ______.</p>
          <p><strong>Investigation</strong><br />Violet felt trapped and ______.<br />Ford thinks Mrs. Westing is one of the ______.</p>
        </div>
        <p><strong>Why is it important to separate George&apos;s information from Ford&apos;s theory?</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter20ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Protect Before Proof?</h3>
        <p>Judge Ford believes a hidden heir may be in danger. Is it responsible to protect someone before knowing that person&apos;s identity or guilt? Balance safety and fairness.</p>
        <p className="sentence-frame">Protection may be necessary because ___. We should not assume guilt because ___. A fair action would be ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Judge Ford has a theory, not complete proof. What should she do next?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter20Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter20Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 20</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>Turtle and Flora sell WPP at a profit. Doug continues tracking Otis with help from Mr. Hoo&apos;s innersoles. Theo is hurt when his fertilizer experiment explodes, but his alibis clear him of the earlier bombings. George tells Ford and Sandy that he and Violet planned to marry until Violet&apos;s mother separated them. Ford then infers that Westing may be targeting his former wife.</p>
        <h3>1. Cause &amp; Inference Map · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>Past events</strong><br />marry <strong>(F)</strong><br />politician <strong>(F)</strong></p>
          <p><strong>Investigation</strong><br />died by suicide <strong>(F)</strong><br />heirs <strong>(I)</strong></p>
        </div>
        <p><strong>Why separate information from theory?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> George witnessed part of the past, but Ford is interpreting Westing&apos;s purpose. Separating the two prevents a reasonable theory from being treated as proven fact.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter20ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">Protecting a person from possible harm can be responsible even before every fact is known. However, protection should not become an accusation. Ford should reduce danger, keep investigating, and avoid naming someone guilty without evidence.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">She should protect the possible target, verify the person&apos;s identity, and look for more evidence.</p>
        <p className="instructions">Teacher note: Stop at Chapter 20. Do not reveal Mrs. Westing&apos;s identity or later solutions.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter20Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter20Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter21Vocabulary = [
  ["fuming", "very angry", "몹시 화가 난"],
  ["blackmail", "the act of using threats to force someone to do something", "협박, 공갈"],
  ["seamy", "unpleasant or morally questionable", "불쾌한, 추악한"],
  ["ragtag", "untidy and made up of very different people or things", "오합지졸의, 누더기의"],
  ["lurched", "moved suddenly and unsteadily", "갑자기 비틀거렸다"],
  ["wretched", "very unhappy or in very poor condition", "비참한, 몹시 불행한"],
  ["derelict", "abandoned or badly neglected", "버려진, 심하게 방치된"],
  ["meticulous", "extremely careful about small details", "매우 꼼꼼한"],
  ["appellate", "having the power to review a lower court's decision", "항소심의"],
  ["singed", "burned slightly on the surface", "겉이 살짝 그을린"],
] as const;

const chapter21Homework = [
  { q: "What does Theo discover after following Otis and Crow?", answer: "Theo follows them to the Good Salvation Soup Kitchen and sees them serving people in need. He feels ashamed because his suspicion was unfair." },
  { q: "How are Sandy and Judge Ford connected to Sam Westing?", answer: "Westing fired Sandy after Sandy tried to organize a union, and Sandy lost his pension. Judge Ford grew up in the Westing house, played chess with Westing, and received an education that Westing paid for." },
  { q: "Why do the police suspect Turtle after the fourth bomb, and what does Judge Ford infer?", answer: "The warning note is written on the back of Turtle's school composition. Judge Ford believes Turtle set off this bomb to protect the person responsible for the earlier bombs, probably Angela." },
  { q: "What new detail does Turtle share about the body in the Westing house?", answer: "Turtle says the body looked like a wax dummy rather than a real murdered person. This detail makes Judge Ford question the original story of Westing's death." },
  { q: "What pattern do Angela and Sydelle find in the clues?", answer: "With the added clue PLAIN, they form the phrase PURPLE MOUNTAIN MAJESTIES and connect the clues to the song “America the Beautiful.”" },
] as const;

const chapter21ClassQuestions = [
  { q: "Why does Theo feel ashamed after spying on Otis and Crow?", answer: "He expected suspicious behavior but sees them helping people at a soup kitchen. He realizes that following someone can produce an unfair judgment when suspicion comes before evidence." },
  { q: "What makes the note evidence against Turtle but not complete proof?", answer: "The note is on the back of Turtle's schoolwork, so it connects her to the fourth bomb. However, another person could have used her paper, and the note does not prove who caused the earlier explosions." },
  { q: "Why is Turtle's description of a wax dummy important?", answer: "It challenges the assumption that the body in the coffin was truly Sam Westing. The observation gives Judge Ford a new direction for her investigation." },
] as const;

const chapter21Quiz = [
  { q: "What does Theo borrow from Turtle?", a: ["Her newspaper", "Her bicycle", "Her school paper", "Her candle", "Her clue envelope"], answer: "B", note: "Theo borrows Turtle's bicycle so he can follow Otis and Crow." },
  { q: "Where does Theo see Otis and Crow?", a: ["At the Westing house", "At the police station", "At the Good Salvation Soup Kitchen", "At Judge Ford's apartment", "At the hospital"], answer: "C", note: "They are serving people at the Good Salvation Soup Kitchen, which changes Theo's opinion of them." },
  { q: "What did Sam Westing pay for in Judge Ford's life?", a: ["Her apartment", "Her law office", "Her entire education", "Her parents' house", "Her first car"], answer: "C", note: "Westing financed Judge Ford's education, leaving her with a complicated sense of debt." },
  { q: "Where does the fourth bomb explode?", a: ["In the coffee shop", "In Hoo's restaurant", "In the hospital", "In the elevator", "In Flora's apartment"], answer: "D", note: "Fireworks shoot from the elevator, and Turtle's braid is singed." },
  { q: "What is written on the back of the bomber's warning note?", a: ["A stock-market order", "Turtle's school composition", "A copy of the will", "Angela's hospital form", "Sydelle's shorthand notes"], answer: "B", note: "The reverse side is Turtle's composition, “How I Spent My Summer Vacation.”" },
] as const;

function Chapter21Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch21 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 21 · THE FOURTH BOMB</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 21 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 21. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={21} />
        <h3>1. Evidence → Inference → Action</h3>
        <p>Complete both investigations. Keep an observation separate from a conclusion.</p>
        <div className="chapter-focus-grid">
          <p><strong>Theo follows Otis</strong><br />Observation: Otis and Crow serve at a ______.<br />Old inference: Otis is ______.<br />New judgment: Theo may have been ______.</p>
          <p><strong>The fourth bomb</strong><br />Evidence: The note is on Turtle&apos;s ______.<br />Police inference: Turtle is the ______.<br />Ford&apos;s inference: Turtle is protecting ______.</p>
        </div>
        <p><strong>Which conclusion is better supported? What evidence is still missing?</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter21ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Loyalty or Responsibility?</h3>
        <p>Turtle accepts blame to protect her sister. Is protecting a family member fair when other people may be frightened or wrongly suspected? Explain both sides.</p>
        <p className="sentence-frame">Turtle is loyal because ___. Her choice may be unfair because ___. A more responsible action would be ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Turtle wants to help Angela. What honest and safe choice could she make?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter21Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter21Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 21</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>Theo follows Otis and Crow to the Good Salvation Soup Kitchen and regrets judging them too quickly. Sandy and Judge Ford add their own Westing connections to the files. Fireworks explode from the elevator; the warning note is written on Turtle&apos;s schoolwork, and her braid is singed. Ford realizes Turtle is protecting someone, while Turtle&apos;s memory of a wax-like body gives the investigation a new direction. In the hospital, Angela and Sydelle connect the clues to “America the Beautiful.”</p>
        <h3>1. Evidence → Inference → Action · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>Theo follows Otis</strong><br />soup kitchen<br />suspicious<br />wrong / unfair</p>
          <p><strong>The fourth bomb</strong><br />school composition<br />bomber<br />Angela</p>
        </div>
        <p><strong>Which conclusion is better supported?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Theo directly sees Otis and Crow helping others, so his revised judgment has strong evidence. Ford&apos;s idea that Turtle protects Angela fits Turtle&apos;s behavior, but it remains an inference until Angela admits it or more evidence appears.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter21ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">Turtle&apos;s choice shows love and loyalty, but a false confession can hide danger and mislead investigators. It may also allow innocent people to remain under suspicion. A more responsible choice would protect Angela from immediate harm while telling a trusted adult enough truth to keep everyone safe.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">Turtle could speak privately with Judge Ford and ask her to help Angela safely tell the truth.</p>
        <p className="instructions">Teacher note: Stop at Chapter 21. Treat Ford&apos;s ideas as inferences and do not reveal later identities or solutions.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter21Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter21Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}


const chapter22Vocabulary = [
  ["scrimp", "to spend as little money as possible", "돈을 매우 아껴 쓰다"],
  ["tousled", "untidy or messy, especially hair", "헝클어진"],
  ["wreak", "to cause serious damage or harm", "큰 피해를 일으키다"],
  ["pompous", "acting as if one is more important than others", "거만한, 잘난 체하는"],
  ["notched", "marked with a small cut or V-shaped space", "홈이 파인"],
  ["confession", "a statement admitting that one did something wrong", "자백, 고백"],
  ["disowned", "rejected by one's family and no longer accepted as a member", "가족에게 버림받은"],
  ["reconstructed", "rebuilt or repaired after serious damage", "재건된, 복원된"],
  ["deduction", "a conclusion reached by using facts and reasoning", "추론, 연역"],
  ["disguise", "a changed appearance used to hide identity", "변장"],
] as const;

const chapter22Homework = [
  { q: "What does Turtle write in the elevator, and why does she do it?", answer: "Turtle posts a confession and apology for the bombings. She accepts public blame to keep Angela from being identified as the person responsible for the earlier bombs." },
  { q: "What does the argument between Grace and Jake reveal about their past?", answer: "Grace's family rejected her for marrying Jake, and Jake feels that he has not provided enough for the family. Their honest conversation reveals old pain but also brings them closer." },
  { q: "Why is Doug a winner in more than one way at the track meet?", answer: "Doug wins the race and moves closer to an athletic scholarship. When he thanks his father, both of his parents feel proud, so the event also strengthens their family relationship." },
  { q: "Whom does Judge Ford think Crow may be, and why does this put Crow in danger?", answer: "Ford thinks Crow may be Sam Westing's former wife. If Westing blames his former wife for Violet's death, Crow may be the person he wants to punish." },
  { q: "Why might Sam Westing be difficult to recognize now?", answer: "Newspaper reports say that his face was badly injured and reconstructed after a car accident. Ford therefore reasons that he could have a different face and may be using another identity." },
] as const;

const chapter22ClassQuestions = [
  { q: "Why is Turtle's public confession not complete proof about all four bombs?", answer: "A confession is evidence, but Turtle has already shown that she wants to protect Angela. Her words may explain the fourth bomb while hiding the truth about the earlier explosions." },
  { q: "How does Doug's victory change the way his parents see him and one another?", answer: "Doug's athletic success makes both parents proud. His thanks to his father shows that family support matters, not only the medal or scholarship." },
  { q: "Which part of Ford's identity theory is documented, and which part is still an inference?", answer: "The reports document Westing's facial injuries and reconstruction. The ideas that he is still alive or disguised as Barney Northrup or Otis Amber remain unproven inferences." },
] as const;

const chapter22Quiz = [
  { q: "Who posts a confession in the elevator?", a: ["Angela Wexler", "Turtle Wexler", "Sydelle Pulaski", "Judge Ford", "Crow"], answer: "B", note: "Turtle publicly accepts blame for the bombings in order to protect Angela." },
  { q: "Who wins the track meet?", a: ["Theo Theodorakis", "Chris Theodorakis", "Denton Deere", "Doug Hoo", "Otis Amber"], answer: "D", note: "Doug wins and thanks his father, making both of his parents proud." },
  { q: "Who communicates more clearly after receiving new medicine?", a: ["Chris Theodorakis", "Sandy McSouthers", "Turtle Wexler", "Madame Hoo", "E. J. Plum"], answer: "A", note: "Denton brings Chris to Judge Ford, and the medicine has helped Chris communicate." },
  { q: "Whom does Judge Ford suspect is Sam Westing's former wife?", a: ["Grace Wexler", "Flora Baumbach", "Sydelle Pulaski", "Madame Hoo", "Crow"], answer: "E", note: "Ford concludes that Crow is the strongest possibility and may need protection." },
  { q: "Why could Sam Westing look different now?", a: ["He grew a beard", "He wears a costume", "His face was reconstructed after an accident", "He lost his glasses", "He changed his hair color"], answer: "C", note: "Reports state that Westing suffered serious facial injuries, so reconstruction could have changed his appearance." },
] as const;

function Chapter22Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch22 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 22 · LOSERS, WINNERS</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 22 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 22. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={22} />
        <h3>1. Who Is a “Winner”?</h3>
        <p>Complete the chart. Separate the visible result from the deeper change.</p>
        <div className="chapter-focus-grid">
          <p><strong>Doug</strong><br />Visible result: wins the ______.<br />Deeper change: his parents feel ______.</p>
          <p><strong>Angela</strong><br />Visible situation: returns from the ______.<br />Deeper change: feels less family ______.</p>
          <p><strong>Turtle</strong><br />Visible label: confessed ______.<br />Deeper motive: protects ______.</p>
          <p><strong>Judge Ford</strong><br />Known fact: Westing&apos;s face was ______.<br />Unproven theory: he may use a ______.</p>
        </div>
        <p><strong>Choose one character. Is that person a loser, a winner, or both? Explain.</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter22ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Results or Choices?</h3>
        <p>Should success be judged mainly by winning, money, and appearance—or by honesty, courage, and relationships? Use one character from Chapter 22.</p>
        <p className="sentence-frame">At first, ___ seems successful / unsuccessful because ___. A deeper result is ___. Therefore, I think success means ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Doug wins a race. Name one other character who gains something important in this chapter.</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter22Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter22Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 22</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>Turtle posts a public confession to protect Angela. Grace and Jake confront old family pain, while Angela feels relief when attention moves away from her. Doug wins his track meet and thanks his father. Chris communicates more clearly with help from new medicine. Judge Ford concludes that Crow may be Westing&apos;s former wife and studies reports saying Westing&apos;s face was reconstructed after an accident. Ford and Sandy consider possible disguises but decide that protecting Crow is more important than giving an uncertain answer.</p>
        <h3>1. Who Is a “Winner”? · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>Doug</strong><br />track meet<br />proud</p>
          <p><strong>Angela</strong><br />hospital<br />pressure</p>
          <p><strong>Turtle</strong><br />to the bombings<br />Angela</p>
          <p><strong>Judge Ford</strong><br />reconstructed<br />disguise</p>
        </div>
        <p><strong>Sample response:</strong></p><p className="teacher-inline-answer">Doug is a visible winner because he wins the race. He also gains his parents&apos; pride and shows appreciation for his father, so his deeper success is strengthening a relationship.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter22ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">A public result can matter, but it does not show the whole person. Doug&apos;s medal is important, yet thanking his father shows gratitude and improves their relationship. Chapter 22 suggests that a winner may be someone who grows, connects with others, or acts responsibly—not only someone who finishes first.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">Angela gains freedom from some family pressure, and Grace and Jake regain closeness by speaking honestly.</p>
        <p className="instructions">Teacher note: Stop at Chapter 22. Barney Northrup and Otis Amber are theories only; do not reveal later identities or solutions.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter22Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter22Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter23Vocabulary = [
  ["fumbled", "handled something in a clumsy or uncertain way", "서투르게 만지작거렸다"],
  ["lolled", "sat or lay in a loose, relaxed way", "느슨하게 기대어 있었다"],
  ["regally", "in a proud and dignified way, like royalty", "위엄 있게"],
  ["swathed", "wrapped in layers of cloth", "천으로 감싼"],
  ["turban", "a head covering made from cloth wrapped around the head", "터번"],
  ["ethnic", "connected with a particular cultural or national group", "민족의, 종족의"],
  ["gilt", "covered with a thin layer of gold or gold-colored material", "금박을 입힌"],
  ["bleary", "tired-looking and unable to see clearly", "피곤하고 흐릿한 눈의"],
  ["ornithologist", "a scientist who studies birds", "조류학자"],
  ["derisive", "showing that one thinks someone or something is foolish", "조롱하는"],
] as const;

const chapter23Homework = [
  { q: "What does Otis mean when he says that ‘the turtle has lost its tail’?", answer: "Otis is joking about Turtle's new short haircut. Her long braid—the ‘tail’—has been cut off." },
  { q: "What does Turtle convince Angela not to do, and why?", answer: "Turtle convinces Angela not to confess to the bombings. Turtle argues that Angela could receive a criminal record, hurt their mother, and still not be believed." },
  { q: "What does each pair receive in its envelope?", answer: "Each pair receives another check for $10,000 before giving an answer to the game." },
  { q: "Why do Judge Ford and Sandy give no answer?", answer: "They do not have enough proof and have already decided that protecting Crow is more important than making an uncertain accusation." },
  { q: "Why does Theo decide not to name Otis Amber?", answer: "Theo remembers seeing Otis help people at the soup kitchen. That evidence makes Theo doubt his suspicion, so he refuses to accuse Otis without stronger proof." },
] as const;

const chapter23ClassQuestions = [
  { q: "Why are the teams' answers so different from one another?", answer: "Each team interprets its clues through its own experiences and goals. Some give a person, some give a number or idea, and others admit that they do not know." },
  { q: "How does Denton Deere's note change Judge Ford's theory about Otis?", answer: "Denton reports that Otis has not had plastic surgery. If Ford's theory requires Westing to have a changed face, Otis becomes a weaker candidate." },
  { q: "What does Theo's change of mind show about responsible judgment?", answer: "Theo allows new evidence about Otis's kindness to challenge his suspicion. He shows that a person should reconsider an accusation when the evidence is incomplete or contradictory." },
] as const;

const chapter23Quiz = [
  { q: "Who sings before naming Otis Amber as an answer?", a: ["Grace Wexler", "Judge Ford", "Sydelle Pulaski", "Madame Hoo", "Flora Baumbach"], answer: "C", note: "Sydelle sings ‘America, the Beautiful’ and then gives Otis Amber as her team's answer." },
  { q: "What answer do Flora and Turtle give?", a: ["Boom", "$11,587.50", "Mother", "Ed Plum", "Otis Amber"], answer: "B", note: "They give the amount their team earned through its stock-market work." },
  { q: "What does Denton Deere's note say about Otis?", a: ["Otis is a lawyer", "Otis worked for Westing", "Otis has all the clues", "Otis has not had plastic surgery", "Otis is leaving town"], answer: "D", note: "The medical information weakens Ford's theory that Otis could be Westing with a reconstructed face." },
  { q: "Why does Theo give no answer?", a: ["He forgot the clues", "He wants to leave the game", "He remembers Otis helping at the soup kitchen", "He believes Ed Plum is guilty", "He is waiting for Doug"], answer: "C", note: "Theo reconsiders his suspicion because his direct observation of Otis's service does not fit a careless accusation." },
  { q: "Where does the final instruction send the heirs?", a: ["The kitchen", "Sunset Towers", "The library", "Judge Ford's apartment", "The coffee shop"], answer: "C", note: "Plum opens the next envelope, and its instruction directs everyone to the library." },
] as const;

function Chapter23Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch23 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 23 · STRANGE ANSWERS</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 23 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 23. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={23} />
        <h3>1. Compare the Teams&apos; Answers</h3>
        <p>Complete the chart. Identify what kind of answer each team gives.</p>
        <div className="chapter-focus-grid">
          <p><strong>Jake + Madame Hoo</strong><br />Answer: ______<br />Type: event / sound</p>
          <p><strong>Flora + Turtle</strong><br />Answer: ______<br />Type: number / result</p>
          <p><strong>Chris + Denton</strong><br />Answer: Westing was a ______ man.<br />Type: judgment</p>
          <p><strong>Ford + Sandy</strong><br />Answer: ______ answer<br />Type: uncertainty / choice</p>
        </div>
        <p><strong>Which answer is supported by the clearest evidence? Explain.</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter23ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Guess or Wait?</h3>
        <p>Is giving no answer more responsible than naming a person without enough evidence? Use one team from Chapter 23.</p>
        <p className="sentence-frame">I think giving no answer is / is not more responsible because ___. The team ___ shows this when ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>If you are not sure, should you guess a person&apos;s name? Why or why not?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter23Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter23Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 23</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>The heirs return to the Westing game room with their partners. Turtle has a short haircut, and she has persuaded Angela not to confess. Each pair finds another $10,000 check and must give one answer. The answers range from “Boom” and a stock-market total to a judgment about Westing, a person&apos;s name, or no answer at all. Denton tells Ford that Otis has not had plastic surgery. Theo remembers Otis helping at the soup kitchen and refuses to accuse him. After Sydelle names Otis for her team, the next instruction sends everyone to the library.</p>
        <h3>1. Compare the Teams&apos; Answers · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>Jake + Madame Hoo</strong><br />Boom<br />event / sound</p>
          <p><strong>Flora + Turtle</strong><br />$11,587.50<br />number / result</p>
          <p><strong>Chris + Denton</strong><br />good<br />judgment</p>
          <p><strong>Ford + Sandy</strong><br />no<br />uncertainty / choice</p>
        </div>
        <p><strong>Sample response:</strong></p><p className="teacher-inline-answer">Flora and Turtle give the most clearly documented answer because they can calculate the exact amount from their stock-market records. However, a well-supported number may still not be the answer Westing wants.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter23ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">Giving no answer can be more responsible when a guess may unfairly accuse someone. Theo first considers Otis, but he remembers evidence of Otis helping others and chooses not to name him. Waiting for stronger proof protects fairness, although the team may lose a chance to win.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">It is better to wait and collect evidence because a careless guess can harm an innocent person.</p>
        <p className="instructions">Teacher note: Stop at Chapter 23. Do not reveal whether any answer is correct or what happens after the heirs enter the library.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter23Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter23Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter24Vocabulary = [
  ["paranoia", "an unreasonable fear that other people want to harm you", "편집증적인 의심, 과도한 불안"],
  ["ravings", "wild or confused statements that do not make sense", "횡설수설, 정신없는 말"],
  ["paled", "became lighter in color, often because of fear or shock", "두려움이나 충격으로 창백해졌다"],
  ["condemn", "to declare someone guilty or deserving punishment", "유죄라고 하다, 비난하다"],
  ["vicious", "violent, cruel, or dangerously harmful", "사납고 잔인한"],
  ["null", "having no legal force or value", "법적 효력이 없는, 무효의"],
  ["immigrant", "a person who moves to another country to live there", "이민자"],
  ["fanatic", "a person with extreme and unreasonable enthusiasm", "광신자, 지나친 열성가"],
  ["writhing", "twisting the body because of pain or distress", "고통으로 몸부림치는"],
  ["rasping", "sounding harsh, rough, or difficult", "거칠고 쉰 소리의"],
] as const;

const chapter24Homework = [
  { q: "What does the new document say about the teams' answers and partnerships?", answer: "It declares that every answer is wrong and ends the partnerships. Each heir is told to continue alone." },
  { q: "What does Theo suggest after Plum locks the heirs in the library?", answer: "Theo suggests that everyone work together, share all the clues, and share the inheritance instead of competing separately." },
  { q: "How does Sydelle use the instruction that ‘what you don't have counts’?", answer: "She compares the collected clues with ‘America, the Beautiful.’ The missing parts of the song combine to form the name Berthe Erica Crow." },
  { q: "Why does Judge Ford warn the heirs not to condemn Crow?", answer: "A hidden name is a clue, not proof of murder. Ford reminds them that they do not even have firm proof that Westing was murdered." },
  { q: "What happens to Sandy, and what answer does Crow give at the end?", answer: "Sandy suddenly collapses and is pronounced dead. Later, when time is nearly over, Crow gives her own name as the answer and says she will share the inheritance with Angela and the soup kitchen." },
] as const;

const chapter24ClassQuestions = [
  { q: "Why do the heirs make more progress after their partnerships are canceled?", answer: "They stop protecting separate clue sets and combine their information. Cooperation lets them see the missing parts that no single team could identify alone." },
  { q: "What is the difference between the clue ‘Berthe Erica Crow’ and proof that Crow is guilty?", answer: "The missing words clearly point to Crow's name, but they do not show what she did. A name in a puzzle is not direct evidence of murder or poisoning." },
  { q: "How does Sandy's collapse affect the heirs' judgment?", answer: "His sudden death makes the threat feel real and increases fear. However, the timing can pressure people into accusing Crow before they have checked all the evidence." },
] as const;

const chapter24Quiz = [
  { q: "Who suggests that all the heirs share their clues?", a: ["Theo Theodorakis", "E. J. Plum", "Judge Ford", "Turtle Wexler", "Mr. Hoo"], answer: "A", note: "Theo proposes cooperation even after the will officially ends the partnerships." },
  { q: "What name is formed by the missing parts of the song?", a: ["Violet Westing", "Sandy McSouthers", "Berthe Erica Crow", "Grace Windsor Wexler", "Sam Windkloppel"], answer: "C", note: "Sydelle arranges the clues and identifies the missing parts as Berthe Erica Crow." },
  { q: "What does Denton Deere call the fear that the tea is poisoned?", a: ["Amnesia", "Paranoia", "Pneumonia", "Revenge", "Evidence"], answer: "B", note: "Denton diagnoses the fear as paranoia because the claim is based on suspicion rather than medical evidence." },
  { q: "Who pronounces Sandy dead?", a: ["Denton Deere", "Judge Ford", "E. J. Plum", "Dr. Sikes", "The sheriff"], answer: "D", note: "Dr. Sikes enters with Plum and the sheriff and states that Sandy is dead." },
  { q: "Who gives her own name as the answer near the end?", a: ["Angela Wexler", "Sydelle Pulaski", "Madame Hoo", "Judge Ford", "Crow"], answer: "E", note: "Crow names herself when the five-minute limit is almost over." },
] as const;

function Chapter24Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch24 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 24 · WRONG ALL WRONG</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 24 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 24. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={24} />
        <h3>1. What They Have—and What They Do Not Have</h3>
        <p>Complete the evidence chart before deciding what the clues prove.</p>
        <div className="chapter-focus-grid">
          <p><strong>What they have</strong><br />All teams&apos; word ______</p>
          <p><strong>What is missing</strong><br />Parts of the song: BER / THE / ERICA / ______</p>
          <p><strong>What they can infer</strong><br />The missing parts form a person&apos;s ______.</p>
          <p><strong>What they still do not have</strong><br />Direct ______ that Crow killed anyone</p>
        </div>
        <p><strong>Why is it dangerous to treat a strong clue as complete proof?</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter24ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Pattern or Proof?</h3>
        <p>If several clues point to one person but there is no direct proof, should the group name that person? Explain the risks of acting and waiting.</p>
        <p className="sentence-frame">The pattern points to ___ because ___. However, the group still lacks ___. I think they should ___ because ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>The clues show Crow&apos;s name. Does that prove she committed a crime? Why or why not?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter24Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter24Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 24</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>In the library, Plum reads that all answers are wrong and the partnerships are canceled. He leaves and locks the heirs inside. Theo proposes sharing every clue, and Sydelle compares the collected words with “America, the Beautiful.” The missing parts form Berthe Erica Crow. Judge Ford warns that a name is not proof of murder. Ford also concludes that Sandy may be Westing in disguise, but Sandy suddenly collapses and Dr. Sikes pronounces him dead. Back in the game room, the heirs receive five final minutes. Crow gives her own name as the answer and offers to divide her inheritance between Angela and the soup kitchen.</p>
        <h3>1. Evidence Chart · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>What they have</strong><br />clues</p>
          <p><strong>What is missing</strong><br />CROW</p>
          <p><strong>What they can infer</strong><br />name</p>
          <p><strong>What they still do not have</strong><br />proof / evidence</p>
        </div>
        <p><strong>Sample response:</strong></p><p className="teacher-inline-answer">A clue can support a theory without proving every part of it. Crow&apos;s name appears in the missing words, but the heirs still need evidence connecting her to a crime.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter24ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">The group should not publicly condemn Crow only because the pattern gives her name. Waiting may seem risky after Sandy collapses, but a rushed accusation can punish an innocent person. The heirs should protect everyone, preserve the clues, and ask the authorities to investigate the evidence.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">No. The clues identify Crow, but they do not show that she committed a crime.</p>
        <p className="instructions">Teacher note: Stop at Chapter 24. Treat Ford&apos;s identity conclusion and Crow&apos;s statement as chapter evidence, not as final proof of the novel&apos;s solution.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter24Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter24Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter25Vocabulary = [
  ["wake", "a gathering held after a person's death", "장례 전후의 추모 모임"],
  ["stoolie", "a person who secretly gives information to the police", "경찰의 밀고자"],
  ["conscience", "the inner feeling that tells you what is right or wrong", "양심"],
  ["checkmate", "the final winning position in a game of chess", "체스의 외통수, 승부가 끝난 상태"],
  ["bolted", "ran away or moved very suddenly", "갑자기 달려갔다"],
  ["poring", "reading or studying something with close attention", "주의 깊게 읽는, 몰두하는"],
  ["sole", "only; being the one and no other", "유일한"],
  ["culprit", "a person responsible for a crime or problem", "범인, 문제를 일으킨 사람"],
  ["dastardly", "cruel, wicked, and cowardly", "비겁하고 사악한"],
  ["lunacy", "very foolish or unreasonable behavior", "어리석고 비이성적인 행동"],
] as const;

const chapter25Homework = [
  { q: "How do the heirs react differently to Crow's arrest and Sandy's death?", answer: "Some believe Crow's answer was a confession, while others feel sorry for her. Turtle is especially upset about Sandy because she considered him a true friend." },
  { q: "Why is the bruise on Sandy's shin an important clue to Turtle?", answer: "Turtle did not kick Sandy that day; she kicked Barney Northrup. Sandy's fresh bruise suggests that Sandy and Barney may be connected or may be the same person." },
  { q: "What does Theo reveal about the chess game, and what does Judge Ford recognize?", answer: "Theo says Sandy was his unknown chess opponent and that Theo took his queen. Ford recognizes the queen's sacrifice as Sam Westing's famous trap." },
  { q: "What does the name Windkloppel help the heirs understand about Crow?", answer: "Windkloppel was Sam Westing's original family name. The name helps Judge Ford explain that Crow was once married to Westing and was Violet's mother." },
  { q: "What does Turtle decide to do at the end of the chapter?", answer: "Turtle realizes that the game is still active and that Crow may have been used as a sacrificed queen. She decides to test her theory by calling her first witness." },
] as const;

const chapter25ClassQuestions = [
  { q: "How do the bruise, the chess game, and Sandy's wink work together as clues?", answer: "Each detail connects Sandy to another identity or to Westing's behavior. Together they give Turtle a stronger theory than any one clue could give alone." },
  { q: "Why does Judge Ford change her understanding of Crow's role in the game?", answer: "Ford connects Theo's chess story with Westing's queen-sacrifice trap. She begins to see Crow as a person Westing may have sacrificed to distract the heirs, not simply as the final answer." },
  { q: "Why is Turtle's decision to call witnesses a responsible way to investigate?", answer: "Calling witnesses lets Turtle compare memories and test her theory in front of others. She seeks evidence instead of making a secret accusation based only on intuition." },
] as const;

const chapter25Quiz = [
  { q: "Who does Turtle say she kicked that day?", a: ["Sandy McSouthers", "Barney Northrup", "Otis Amber", "Theo Theodorakis", "E. J. Plum"], answer: "B", note: "Turtle insists that she did not kick Sandy; the only person she kicked that day was Barney Northrup." },
  { q: "Who was Theo's unknown chess opponent?", a: ["Mr. Hoo", "Judge Ford", "Doug Hoo", "Sandy McSouthers", "Sam Westing's lawyer"], answer: "D", note: "Doug's observation helps Theo identify Sandy as the person who had been playing chess with him." },
  { q: "What is Sam Westing's famous chess trap?", a: ["Hiding the king", "Repeating the same move", "Sacrificing the queen", "Refusing to finish", "Moving two pieces at once"], answer: "C", note: "Westing would allow his queen to be taken and then use the apparent loss to win on the next move." },
  { q: "What past relationship does Judge Ford explain?", a: ["Crow was Westing's former wife", "Crow was Westing's lawyer", "Crow was Sandy's sister", "Crow owned Sunset Towers", "Crow taught Westing chess"], answer: "A", note: "The name Windkloppel helps Ford identify Crow as the former Mrs. Westing and Violet's mother." },
  { q: "What does Turtle ask to do at the end of Chapter 25?", a: ["Leave Sunset Towers", "Question Crow in jail", "Call her first witness", "Destroy the will", "Divide the inheritance"], answer: "C", note: "Turtle begins a more organized investigation by asking Judge Ford for permission to call a witness." },
] as const;

function Chapter25Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch25 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 25 · WESTING&apos;S WAKE</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 25 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 25. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={25} />
        <h3>1. Connect the Identity Clues</h3>
        <p>Complete the chart before deciding what Turtle can reasonably infer.</p>
        <div className="chapter-focus-grid">
          <p><strong>Shin clue</strong><br />Turtle kicked ______, but ______ had the bruise.</p>
          <p><strong>Chess clue</strong><br />Theo played ______, who used Westing&apos;s queen-sacrifice trap.</p>
          <p><strong>Behavior clue</strong><br />Before dying, Sandy gave Turtle a familiar ______.</p>
          <p><strong>Careful conclusion</strong><br />The clues suggest linked ______, but Turtle should still test the theory.</p>
        </div>
        <p><strong>Why is a group of connected clues stronger than one surprising detail?</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter25ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Announce or Test?</h3>
        <p>If several clues suggest that a trusted person used another identity, should you announce the idea immediately or test it first? Explain the risks of both choices.</p>
        <p className="sentence-frame">The clues suggest ___ because ___. Announcing the idea could ___. Testing it first could ___. I think Turtle should ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Why does Turtle ask for a witness instead of immediately accusing someone?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter25Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter25Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 25</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>After Crow is arrested and Sandy dies, the remaining heirs gather in Judge Ford&apos;s apartment. Turtle insists that she never kicked Sandy that day; she kicked Barney Northrup, although Sandy had the fresh bruise. Theo reveals that Sandy was his unknown chess opponent. When Theo says he captured Sandy&apos;s queen, Ford recognizes Sam Westing&apos;s famous queen-sacrifice trap. Turtle remembers Sandy&apos;s wink and studies the will. The name Windkloppel helps Ford explain that Crow was once Westing&apos;s wife and Violet&apos;s mother. Otis&apos;s comment about Crow being sacrificed helps Ford see another queen sacrifice. Turtle decides the game is not over and asks to call her first witness.</p>
        <h3>1. Identity Clues · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>Shin clue</strong><br />Barney Northrup / Sandy McSouthers</p>
          <p><strong>Chess clue</strong><br />Sandy McSouthers</p>
          <p><strong>Behavior clue</strong><br />wink</p>
          <p><strong>Careful conclusion</strong><br />identities</p>
        </div>
        <p><strong>Sample response:</strong></p><p className="teacher-inline-answer">One clue may be a coincidence or may have another explanation. When several independent details point in the same direction, the theory becomes stronger, but it still needs to be tested.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter25ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">Turtle should test the idea first. Announcing an untested theory could damage a person&apos;s reputation or cause panic. Waiting too long could also hide useful evidence, so she should quickly ask witnesses clear questions and share only what the evidence supports.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">A witness can confirm or correct Turtle&apos;s memory. This helps her test the idea before making an accusation.</p>
        <p className="instructions">Teacher note: Stop at Chapter 25. Let students build a theory from the chapter clues, but do not reveal the results of Turtle&apos;s trial or the final solution.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter25Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter25Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter26Vocabulary = [
  ["gavel", "a small hammer used by a judge to call a court to order", "법정에서 쓰는 의사봉"],
  ["stenographer", "a person who records spoken words quickly", "속기사"],
  ["flaw", "a weakness, mistake, or imperfection", "결점, 오류"],
  ["accomplice", "a person who helps another person commit a crime or secret act", "공범, 협력자"],
  ["interceded", "acted or spoke to help someone in a difficult situation", "중재했다, 대신 나섰다"],
  ["bristled", "reacted with anger or strong annoyance", "화가 나서 발끈했다"],
  ["baffled", "completely confused or unable to understand", "몹시 당황한, 이해하지 못한"],
  ["booty", "valuable things that have been stolen", "훔친 물건, 전리품"],
  ["fib", "a small lie that is usually not very serious", "작은 거짓말"],
  ["benefactor", "a person who gives money or help to another person", "후원자, 은인"],
] as const;

const chapter26Homework = [
  { q: "What roles do Judge Ford, Turtle, and Sydelle take in the mock trial?", answer: "Judge Ford presides as the judge, thirteen-year-old Turtle acts as the lawyer, and Sydelle records the testimony as the court stenographer." },
  { q: "What does Chris say about the limping person at the Westing house?", answer: "Chris identifies the limping person as Dr. Sikes, Westing's friend. This connects Sikes to the events at the mansion." },
  { q: "What surprising truth does Otis Amber reveal about himself and his work?", answer: "Otis is a licensed private investigator. Sam Westing hired him to watch Crow, Barney Northrup hired him to investigate six possible tenants, and Judge Ford hired him to investigate the heirs." },
  { q: "What medical evidence does Denton Deere give about Westing and Sandy?", answer: "Denton says the body in the coffin could have been a wax dummy. He believes Sandy had a heart attack, confirms the bruise on Sandy's shin, and agrees that lemon juice could not have killed him." },
  { q: "How does Turtle understand the unfinished sentence in the will?", answer: "She joins the end of one section to the heading of the next: the winner must find the FOURTH. Turtle realizes that Windy Windkloppel used four identities, but she does not reveal the fourth one." },
] as const;

const chapter26ClassQuestions = [
  { q: "Why is witness testimony more useful than another quick guess?", answer: "Each witness adds a fact that can be checked against other facts. The trial lets Turtle build a connected explanation instead of depending on one person's suspicion." },
  { q: "How does Turtle use Denton Deere's testimony to defend Crow?", answer: "Denton cannot prove Westing's body was real, and he says Sandy probably died from a heart attack. He also shows that lemon juice was not a deadly poison, so Crow's actions do not prove murder." },
  { q: "Why might Turtle keep the fourth identity secret at the end?", answer: "She may want to confirm her answer and protect her chance to win. She also understands that revealing an identity without a plan could confuse the group or warn the person involved." },
] as const;

const chapter26Quiz = [
  { q: "Who acts as the young lawyer in the mock trial?", a: ["Angela Wexler", "Turtle Wexler", "Sydelle Pulaski", "Judge Ford", "Grace Wexler"], answer: "B", note: "Turtle organizes the evidence and questions the witnesses while Judge Ford presides." },
  { q: "Who does Chris identify as the limping person?", a: ["Dr. Sikes", "Denton Deere", "Otis Amber", "Barney Northrup", "E. J. Plum"], answer: "A", note: "Chris recognizes Dr. Sikes as the person he saw entering the Westing house." },
  { q: "What is Otis Amber's real profession?", a: ["Police officer", "Lawyer", "Private investigator", "Doctor", "Newspaper reporter"], answer: "C", note: "Otis reveals that he is a licensed private investigator who worked for several clients." },
  { q: "What does Madame Hoo return to the group?", a: ["The missing will", "The heirs' clues", "Sandy's flask", "The stolen possessions", "Westing's money"], answer: "D", note: "Madame Hoo returns the items she stole, and the group responds with sympathy and forgiveness." },
  { q: "Which word completes Turtle's reading of the will?", a: ["Murderer", "Partner", "Fourth", "Heir", "Winner"], answer: "C", note: "Turtle reads the unfinished sentence together with the next section heading: the winner will be the one who finds the FOURTH." },
] as const;

function Chapter26Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch26 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 26 · TURTLE&apos;S TRIAL</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 26 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 26. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={26} />
        <h3>1. Witness, Evidence, Meaning</h3>
        <p>Complete the chart to show how Turtle builds her case.</p>
        <div className="chapter-focus-grid">
          <p><strong>Chris</strong><br />Saw ______ enter the Westing house.</p>
          <p><strong>Otis</strong><br />Reveals that he is a private ______.</p>
          <p><strong>Denton</strong><br />Says Sandy probably had a ______ attack.</p>
          <p><strong>Sydelle&apos;s notes</strong><br />The will says the winner finds the ______.</p>
        </div>
        <p><strong>How does one witness help confirm or question another witness&apos;s information?</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter26ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Forgiveness and Responsibility</h3>
        <p>Madame Hoo returns the things she stole because she wanted money to return to China. Should the group forgive her completely, require her to repair the harm, or do both? Explain.</p>
        <p className="sentence-frame">Madame Hoo&apos;s reason helps us understand ___. However, stealing caused ___. The group should ___ because ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Why does the group forgive Madame Hoo after she returns the stolen things?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter26Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter26Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 26</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>Judge Ford turns her apartment into a mock court. Turtle acts as the lawyer and tries to prove that Crow did not murder Westing or Sandy. Chris identifies Dr. Sikes as the limping person at the mansion. Otis reveals that he is a private investigator who worked for Westing, Barney Northrup, and Judge Ford. Denton says Westing&apos;s body could have been a wax dummy and Sandy probably died from a heart attack; lemon juice could not have poisoned him. Sydelle&apos;s notes show that the will&apos;s sentence ends with “finds the,” and the next section begins “FOURTH.” Madame Hoo returns the stolen items and is forgiven. Turtle argues that Westing was alive as Sandy when the will was read and that no murder occurred. She privately realizes that Windy Windkloppel used four identities, but she keeps the fourth one secret.</p>
        <h3>1. Evidence Chart · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>Chris</strong><br />Dr. Sikes</p>
          <p><strong>Otis</strong><br />investigator</p>
          <p><strong>Denton</strong><br />heart</p>
          <p><strong>Sydelle&apos;s notes</strong><br />fourth</p>
        </div>
        <p><strong>Sample response:</strong></p><p className="teacher-inline-answer">Chris connects Dr. Sikes to the mansion, while Otis explains that Sikes was Westing&apos;s friend. Together, the two statements make Sikes&apos;s presence more meaningful than either statement alone.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter26ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">The group can forgive Madame Hoo while still recognizing that stealing caused harm. Returning the items is an important first step. A fair response combines empathy for her situation with responsibility for repairing the damage.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">She returns the things and explains that she wanted to go home to China. The group understands her loneliness and sees that she is trying to correct her mistake.</p>
        <p className="instructions">Teacher note: Stop at Chapter 26. Let students identify that Turtle is searching for a fourth identity, but do not reveal the identity or the final outcome of the game.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter26Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter26Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter27Vocabulary = [
  ["arrogance", "the belief that you are better or more important than others", "오만, 거만함"],
  ["bequeath", "to leave money or property to someone in a will", "유언으로 물려주다"],
  ["deed", "a legal document that shows ownership of property", "소유권 증서"],
  ["forfeited", "lost or gave up something as a penalty", "벌로 빼앗긴, 포기한"],
  ["vengeful", "wanting to punish someone for a past wrong", "복수심에 찬"],
  ["smoldering", "burning slowly with smoke but little or no flame", "연기를 내며 서서히 타는"],
  ["charred", "burned until the surface became black", "검게 탄"],
  ["turret", "a small tower on the top or corner of a building", "작은 탑, 포탑"],
  ["mimicked", "copied another person's words, voice, or actions", "흉내 냈다"],
  ["inlaid", "decorated with pieces of another material set into a surface", "상감 장식한"],
] as const;

const chapter27Homework = [
  { q: "Why is Crow allowed to return to Sunset Towers?", answer: "The coroner reports that Sandy died from a heart attack, not poison. Crow is therefore declared innocent and released." },
  { q: "What does the final page of the will give to the heirs and to Crow?", answer: "The heirs receive equal shares of the deed to Sunset Towers. Crow receives three ten-thousand-dollar checks, for a total of thirty thousand dollars." },
  { q: "Why do the heirs not receive the two hundred million dollars?", answer: "Judge Ford explains that they lost the Westing game because they did not name the correct answer. The will does not award them the promised fortune." },
  { q: "What happens to the Westing mansion during the fireworks?", answer: "Fireworks rise from the mansion and create a large display. By the end, the mansion has burned to the ground." },
  { q: "How does Turtle find and recognize the fourth identity?", answer: "She connects Westing, Northrup, and McSouthers with west, north, and south. She finds Julian Eastman on Sunrise Lane, notices his limp and crooked smile, and greets him as Sandy." },
] as const;

const chapter27ClassQuestions = [
  { q: "Why does Flora remind the heirs to think about what they have gained?", answer: "The heirs focus on the money they did not win. Flora helps them notice the relationships, knowledge, and shared ownership they gained during the game." },
  { q: "What might the burning Westing mansion symbolize?", answer: "It can represent the end of Sam Westing's old life and the end of the game. The fire clears away the past while Turtle moves toward a new identity and a new beginning." },
  { q: "Why does Turtle continue searching after Judge Ford says the heirs lost?", answer: "Turtle understands that the word FOURTH is still an unsolved clue. She values solving the puzzle and finding Sandy more than simply accepting the group's conclusion." },
] as const;

const chapter27Quiz = [
  { q: "Why is Crow declared innocent?", a: ["The clues disappear", "Sandy died from a heart attack", "Turtle confesses", "Plum changes the will", "Otis pays the sheriff"], answer: "B", note: "The coroner determines that Sandy died of a heart attack rather than poison, so there was no murder to charge Crow with." },
  { q: "What property do all the heirs receive together?", a: ["The Westing mansion", "The paper mill", "Sunset Towers", "Judge Ford's apartment", "The Hoo restaurant"], answer: "C", note: "The final will gives the heirs equal shares of the deed to Sunset Towers." },
  { q: "How much money does Crow receive?", a: ["Ten thousand dollars", "Twenty thousand dollars", "Thirty thousand dollars", "One million dollars", "Two hundred million dollars"], answer: "C", note: "Crow receives three ten-thousand-dollar checks, totaling thirty thousand dollars." },
  { q: "What happens after the fireworks display?", a: ["Sunset Towers closes", "The Westing house burns down", "Turtle leaves town", "The paper mill explodes", "Crow returns to jail"], answer: "B", note: "The fireworks come from the Westing mansion, which is burned to the ground by the end of the display." },
  { q: "Who is the fourth identity Turtle discovers?", a: ["Dr. Sikes", "E. J. Plum", "Julian Eastman", "Denton Deere", "Otis Amber"], answer: "C", note: "Eastman supplies the missing east direction after Westing, Northrup, and McSouthers supply west, north, and south." },
] as const;

function Chapter27Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch27 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 27 · A HAPPY FOURTH</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 27 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 27. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={27} />
        <h3>1. Final Will · Result and Meaning</h3>
        <p>Complete the chart with information from the final page of the will.</p>
        <div className="chapter-focus-grid">
          <p><strong>All heirs</strong><br />Equal shares of the deed to ______.</p>
          <p><strong>Crow</strong><br />Receives $______ in game checks.</p>
          <p><strong>Large fortune</strong><br />The heirs do not receive it because they ______.</p>
          <p><strong>Final wish</strong><br />Happy birthday to Crow and happy ______ to everyone.</p>
        </div>
        <p><strong>How is the final will both a reward and a disappointment?</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter27ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Fairness and Trust</h3>
        <p>Westing promised a large prize, but the heirs receive a different kind of reward. Is a game fair if the game-maker hides the real goal? Explain how rules, trust, and learning should be balanced.</p>
        <p className="sentence-frame">The game is fair / unfair because ___. The heirs expected ___. However, they gained ___. A fair game-maker should ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>How does Turtle know that Julian Eastman is also Sandy?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter27Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter27Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 27</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>Crow returns after the coroner decides that Sandy died from a heart attack, not poison. Ed Plum gives Judge Ford the final page of Westing&apos;s will. The heirs receive equal shares of Sunset Towers, and Crow receives thirty thousand dollars. Judge Ford says the heirs lost the game, so they do not receive the two hundred million dollars. Fireworks rise from the Westing mansion, which burns to the ground. The next morning, Turtle follows the four-direction pattern in Westing&apos;s identities. She visits Julian Eastman, recognizes Sandy&apos;s limp and smile, and announces that she won.</p>
        <h3>1. Final Will · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>All heirs</strong><br />Sunset Towers</p>
          <p><strong>Crow</strong><br />$30,000</p>
          <p><strong>Large fortune</strong><br />lost the game</p>
          <p><strong>Final wish</strong><br />Fourth of July</p>
        </div>
        <p><strong>Sample response:</strong></p><p className="teacher-inline-answer">The will rewards the heirs with shared property and gives Crow money, but it disappoints them because no one receives the promised fortune. It changes the meaning of winning from getting rich to understanding the game and one another.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter27ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">The hidden goal makes the game exciting, but it also weakens trust because the heirs expected a clear chance to win money. A fair game-maker may include surprises, but the basic rules and rewards should not mislead the players. Learning and new relationships are valuable, yet they do not completely replace honest expectations.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">Turtle connects the four directions in the names: Westing, Northrup, McSouthers, and Eastman. Eastman also has Sandy&apos;s limp and crooked smile, so Turtle recognizes him.</p>
        <p className="instructions">Teacher note: Stop at Chapter 27. Discuss Turtle&apos;s discovery, but do not reveal the characters&apos; later lives or the final chapters.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter27Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter27Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter28Vocabulary = [
  ["draped", "covered or arranged with cloth in loose folds", "천을 늘어뜨려 덮은"],
  ["heirloom", "an object kept in a family and passed to later generations", "가보"],
  ["sobered", "became more serious, calm, or thoughtful", "정신을 차렸다, 진지해졌다"],
  ["debt", "money owed or a duty to repay help", "빚, 갚아야 할 의무"],
  ["tutor", "a private teacher who helps one student or a small group", "개인 교사"],
  ["toting", "carrying something from one place to another", "들고 나르는"],
  ["abacus", "a counting tool with beads that slide on rods", "주판"],
  ["patent", "a legal right to be the only maker or seller of an invention", "특허"],
  ["restaurateur", "a person who owns or manages a restaurant", "식당 경영자"],
  ["renovated", "repaired and improved so that something is in good condition", "보수하고 새롭게 꾸민"],
] as const;

const chapter28Homework = [
  { q: "How does Turtle continue her relationship with Julian Eastman?", answer: "She keeps his identity secret and visits his library every Saturday to play chess. She tells her family that she is simply going to the library." },
  { q: "Who gets married, and how do the other heirs take part in the wedding?", answer: "Crow marries Otis Amber at Shin Hoo's restaurant. Jake gives away the bride, James Hoo is best man, Angela and Sydelle are bridesmaids, and Flora alters Angela's dress for Crow." },
  { q: "How does Judge Ford plan to repay her debt to Sam Westing?", answer: "She plans to use money from her share of Sunset Towers to support Chris's education, just as Westing once paid for hers." },
  { q: "What changes in Angela's life show that she is choosing her own future?", answer: "Angela returns Denton's engagement ring, goes back to college, and prepares for medical school. She chooses education and independence instead of a wedding she does not want." },
  { q: "How do the Hoo family and their restaurant change?", answer: "Mr. Hoo's patented paper innersoles become successful, Madame Hoo helps with business, and Grace runs the restaurant as Hoo's on First, attracting customers with famous athletes." },
] as const;

const chapter28ClassQuestions = [
  { q: "Why might Turtle keep Eastman's identity secret even after winning?", answer: "Keeping the secret protects Eastman's new life and allows Turtle to continue a private friendship with him. It also shows that solving the mystery matters more to her than public praise." },
  { q: "How does Crow and Otis's wedding show that the heirs have become a community?", answer: "Many heirs take useful roles in the ceremony and celebrate together. People from the soup kitchen also attend, so the event joins different parts of their lives." },
  { q: "Why is Angela's decision important to the theme of personal identity?", answer: "Angela stops living mainly through other people's plans for her. Returning the ring and preparing for medical school show that she is building an identity based on her own goals." },
] as const;

const chapter28Quiz = [
  { q: "What does Turtle do every Saturday?", a: ["Works at the soup kitchen", "Plays chess with Julian Eastman", "Studies with Chris", "Helps at Hoo's restaurant", "Visits Judge Ford"], answer: "B", note: "Turtle secretly visits Eastman's library each Saturday and plays chess with him." },
  { q: "Who gets married at Shin Hoo's restaurant?", a: ["Angela and Denton", "Sydelle and her boss", "Crow and Otis", "Grace and Jake", "Flora and James Hoo"], answer: "C", note: "The heirs gather at the restaurant to celebrate the wedding of Crow and Otis Amber." },
  { q: "Whose education does Judge Ford decide to support?", a: ["Doug Hoo's", "Turtle Wexler's", "Theo Theodorakis's", "Chris Theodorakis's", "Angela Wexler's"], answer: "D", note: "Judge Ford pays forward Westing's help by using her money to support Chris's education." },
  { q: "What does Angela do with Denton's engagement ring?", a: ["She sells it", "She gives it to Crow", "She returns it", "She hides it", "She gives it to Turtle"], answer: "C", note: "Angela returns the ring and chooses college and medical school instead of marriage." },
  { q: "What is the new name of Grace's restaurant?", a: ["Sunset Café", "Hoo's on First", "The Westing House", "The Good Salvation Grill", "Crow's Kitchen"], answer: "B", note: "Grace takes over the restaurant and builds a successful sports-themed business called Hoo's on First." },
] as const;

function Chapter28Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch28 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 28 · AND THEN...</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 28 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 28. Give a chapter detail to support each answer.</p>
      {isClass ? <>
        <ChapterSummary chapter={28} />
        <h3>1. New Paths · Choice and Change</h3>
        <p>Complete the chart to show how four characters move forward.</p>
        <div className="chapter-focus-grid">
          <p><strong>Turtle</strong><br />Visits ______ each Saturday and keeps his identity secret.</p>
          <p><strong>Judge Ford</strong><br />Plans to support ______'s education.</p>
          <p><strong>Angela</strong><br />Returns her ring and prepares for ______ school.</p>
          <p><strong>Grace</strong><br />Runs the restaurant called ______.</p>
        </div>
        <p><strong>Which change shows the greatest personal growth? Explain with one chapter detail.</strong></p><div className="writing-lines" />
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter28ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Paying Help Forward</h3>
        <p>Westing paid for Judge Ford's education. Judge Ford later chooses to help Chris. When someone receives important help, should that person feel responsible for helping another person in the future? Explain.</p>
        <p className="sentence-frame">Receiving help can ___. A person should / should not feel responsible because ___. Judge Ford shows ___. A fair way to pay help forward is ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>Why does Angela return Denton's ring and go back to school?</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter28Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter28Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 28</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>Turtle keeps Julian Eastman's identity secret and plays chess with him every Saturday. Crow and Otis marry at Shin Hoo's restaurant, with the heirs helping in the ceremony. Judge Ford accepts that she may never solve the game, but she plans to support Chris's education as Westing once supported hers. Mr. Hoo's patented innersoles succeed, Madame Hoo becomes more active in business, and Grace runs Hoo's on First. Angela returns Denton's ring, goes back to college, and prepares for medical school. Crow and Otis live above their renovated soup kitchen, which serves better food to people in need.</p>
        <h3>1. New Paths · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>Turtle</strong><br />Julian Eastman</p>
          <p><strong>Judge Ford</strong><br />Chris</p>
          <p><strong>Angela</strong><br />medical</p>
          <p><strong>Grace</strong><br />Hoo's on First</p>
        </div>
        <p><strong>Sample response:</strong></p><p className="teacher-inline-answer">Angela's change shows strong personal growth. She returns an engagement ring connected to other people's expectations and chooses the difficult path toward medical school because it is her own goal.</p>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter28ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">Help should not create a forced debt, but it can inspire responsibility. Judge Ford honors Westing's support by giving Chris a similar opportunity instead of trying to repay Westing directly. Paying help forward is fair when it is voluntary and respects what the next person actually needs.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">Angela understands that she does not want the planned marriage. She returns the ring so she can choose her own future and work toward becoming a doctor.</p>
        <p className="instructions">Teacher note: Stop at Chapter 28. Discuss the characters' new directions, but do not reveal the five-year time jump or the novel's final outcomes.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter28Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter28Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}>{String.fromCharCode(65 + j)}. {choice}</li>)}</ol><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

const chapter29Vocabulary = [
  ["lakefront", "the land directly beside a lake", "호숫가"],
  ["victory", "success in a game or competition", "승리"],
  ["record", "the best result achieved so far in an activity", "최고 기록"],
  ["cub reporter", "a reporter who is new to the job", "신참 기자"],
  ["fiancé", "a man who is engaged to be married", "약혼자"],
  ["federal", "connected with the national government", "연방의"],
  ["birdwatching", "watching wild birds as a hobby", "탐조, 야생 조류 관찰"],
  ["chain", "a group of stores or restaurants run by the same business", "체인점, 연쇄점"],
  ["cater", "provide and often serve food at an event", "행사 음식을 준비해 제공하다"],
  ["radiant", "looking very happy and bright", "환하게 빛나는"],
] as const;

const chapter29Homework = [
  { q: "Where do the heirs meet again, and what are they celebrating?", answer: "They gather at the Hoos' new home by the lake to celebrate Doug's Olympic victory." },
  { q: "How is Theo's new job connected to Doug's success?", answer: "Theo is a beginning reporter. He helps with a newspaper story about Doug's Olympic achievement." },
  { q: "What has changed in Chris's life? Give two details.", answer: "Chris now speaks clearly and introduces his girlfriend to Judge Ford. The two of them plan a birdwatching trip. Accept any two supported details." },
  { q: "How has Grace's restaurant business grown?", answer: "Grace now owns a chain of five restaurants rather than running only one." },
  { q: "What did Turtle achieve earlier that day? Who knows about it at the party?", answer: "Turtle beat her chess teacher for the first time. The other guests do not know about her win." },
] as const;

const chapter29ClassQuestions = [
  { q: "Doug and Turtle both win at something. How do other people find out about each win?", answer: "Doug's Olympic win is reported in the news and celebrated at the party. The other guests do not know about Turtle's first chess win against her teacher." },
  { q: "Theo once wanted to write. How does his work in this chapter show progress toward that goal?", answer: "He is a new reporter who helps tell the story of Doug's victory. He is starting to write for real readers, even though he is still learning the job." },
  { q: "The story jumps ahead five years. What does the party let us learn quickly about the heirs?", answer: "The gathering lets readers see many changes in one scene. For example, Grace now owns five restaurants, and Theo is working as a reporter." },
] as const;

const chapter29Quiz = [
  { q: "Why do the Hoos give a party?", a: ["To open Grace's first restaurant", "To announce a new Westing game", "To celebrate Doug's Olympic victory", "To welcome Theo home from college", "To celebrate Turtle's chess win"], answer: "C", note: "Doug's Olympic achievement brings the heirs together at the Hoos' home." },
  { q: "What work does Theo do five years later?", a: ["He works as a reporter.", "He runs a restaurant.", "He coaches runners.", "He teaches chess.", "He works as a judge."], answer: "A", note: "Theo is a cub reporter, or a journalist who is new to the job." },
  { q: "What do Chris and his girlfriend plan to do?", a: ["Open a café", "Watch Doug run another race", "Interview Judge Ford", "Enter a chess tournament", "Go on a birdwatching trip"], answer: "E", note: "They tell Judge Ford about a trip focused on watching birds." },
  { q: "Who is the young woman Theo does not recognize?", a: ["Sunny Hoo", "Turtle Wexler", "Sydelle Pulaski", "Angela Wexler", "Flora Baumbach"], answer: "B", note: "The woman talking to Flora is Turtle, now eighteen and known as T.R. Wexler." },
  { q: "Which achievement is private at the party?", a: ["Doug's Olympic victory", "Theo's work on the sports story", "Grace's restaurant expansion", "Turtle's first chess win against her teacher", "Judge Ford's new court position"], answer: "D", note: "The reader learns about the chess win, but the other guests do not." },
] as const;

function Chapter29Material({ kind }: { kind: string }) {
  const isClass = kind === "Ch29 Class Material";
  return <section className={`full-material chapter16-material ${isClass ? "chapter12-class-material" : "chapter10-homework-material"}`} id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 29 · FIVE YEARS PASS</span><h2>{isClass ? "Class Material" : "Homework & Quiz"}</h2></div><button onClick={() => printCurrentPage()}>Print Both Pages</button></div>
    <Chapter16PrintButtons />
    <section className={`chapter16-student ${isClass ? "chapter11-class-sheet" : "chapter10-student-page"}`}>
      <h3 className="chapter16-page-label">Chapter 29 · {isClass ? "Class Material" : "Homework & Quiz"}</h3>
      <div className="student-info"><span>Name: ________________________</span><span>Date: ________________</span></div>
      <p className="instructions">Use only Chapter 29. Support your written answers with a detail from the chapter.</p>
      {isClass ? <>
        <ChapterSummary chapter={29} />
        <h3>1. Five Years Later · What Changed?</h3>
        <p>Complete the chart in a few words.</p>
        <div className="chapter-focus-grid">
          <p><strong>Doug</strong><br />Wins a medal at ______.</p>
          <p><strong>Theo</strong><br />Works as a ______.</p>
          <p><strong>Grace</strong><br />Owns ______ restaurants.</p>
          <p><strong>Turtle</strong><br />Beats her teacher at ______.</p>
        </div>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter29ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><div className="writing-lines" /></li>)}</ol>
        <h3>3. Social Critical Thinking · Who Gets Noticed?</h3>
        <p>Doug's win makes the news, but Turtle's win stays private. What is one way a school could recognize quiet progress without putting students on the spot? Explain your idea in 3–5 sentences and connect it to one of the two wins.</p>
        <p className="sentence-frame">People notice Doug's win because ___. Turtle's win matters even though ___. A school could recognize quiet progress by ___.</p><div className="writing-lines long" />
        <h3>Simpler Question</h3><p>What did Doug win? What game did Turtle win? Write one sentence about each person.</p>
      </> : <>
        <h3>Part A · Short Answers</h3>
        <ol className="question-list short-list chapter10-homework">{chapter29Homework.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><div className="writing-lines" /></li>)}</ol>
        <h3 className="chapter10-quiz-heading">Part B · Five-Choice Quiz</h3>
        <ol className="question-list chapter10-quiz-list">{chapter29Quiz.map((item, i) => <li key={item.q}><h3><span className="question-number">{i + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, j) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + j)}.</span>{choice}</li>)}</ol></li>)}</ol>
      </>}
    </section>
    <section className={`chapter16-answers teacher-key ${isClass ? "chapter11-answer-sheet" : "chapter10-answer-page chapter12-homework-answers"}`}>
      <span>TEACHER / ANSWER PAGE · THE WESTING GAME · CHAPTER 29</span><h2>{isClass ? "Class Material · Plot Support & Answers" : "Homework & Quiz Answers"}</h2>
      {isClass ? <>
        <h3>Quick Plot Support</h3>
        <p>Five years after the game, the heirs reunite at the Hoos' lakefront home to celebrate Doug's Olympic victory. Theo helps cover the win as a new reporter. Chris speaks clearly and is planning a birdwatching trip with his girlfriend. Judge Ford serves on a federal appeals court, and Grace runs five restaurants. Theo does not recognize eighteen-year-old Turtle, now called T.R. Earlier that day, she beat her chess teacher for the first time. Her victory, unlike Doug's, is not announced at the party.</p>
        <h3>1. Five Years Later · Answers</h3>
        <div className="chapter-focus-grid">
          <p><strong>Doug</strong><br />the Olympics</p>
          <p><strong>Theo</strong><br />reporter</p>
          <p><strong>Grace</strong><br />five</p>
          <p><strong>Turtle</strong><br />chess</p>
        </div>
        <h3>2. Read, Infer, Explain</h3>
        <ol className="question-list short-list">{chapter29ClassQuestions.map((item, i) => <li key={item.q}><strong>{i + 1}. {item.q}</strong><p className="teacher-inline-answer"><strong>Sample answer:</strong> {item.answer}</p></li>)}</ol>
        <h3>3. Social Critical Thinking · Sample Answer</h3>
        <p className="teacher-inline-answer">A teacher could give a student a short private note that names a skill they have improved. Turtle's first win shows how much she has learned, even though the party guests do not know about it. Private encouragement can recognize that kind of progress without making someone share it.</p>
        <h3>Simpler Question · Answer</h3><p className="teacher-inline-answer">Doug won an Olympic medal. Turtle won a game of chess against her teacher.</p>
        <p className="instructions">Teacher note: A time jump skips ahead in the story. Ask students what the party lets them learn without narrating all five years. Stop before Chapter 30.</p>
      </> : <>
        <h3>Part A · Sample Answers</h3><ol className="chapter12-homework-pairs">{chapter29Homework.map(item => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}</span></li>)}</ol>
        <h3>Part B · Key &amp; Explanations</h3><ol className="chapter12-homework-pairs">{chapter29Quiz.map(item => <li key={item.q}><strong>{item.q}</strong><strong>Answer: {item.answer}. {item.a[item.answer.charCodeAt(0) - 65]}</strong><span>{item.note}</span></li>)}</ol>
      </>}
    </section>
  </section>;
}

function Chapter12Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch12 ", "");
  return (
    <section className={`full-material ${section === "Class Material" ? "chapter12-class-material" : ""} ${section === "Homework" ? "chapter10-homework-material" : ""} ${section === "Vocabulary Test" ? "one-page-vocab-test-material" : ""}`} id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 12 · THE FIRST BOMB</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Class Material" && <><div className="chapter11-class-sheet">
        <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
        <p className="instructions">Use details from Chapter 12. Discuss your ideas with a partner, then write your own answers.</p>
        <ChapterSummary chapter={12} />
        <h3>1. Important Event · The First Explosion</h3>
        <p>Trace how this event changes what the heirs think and do.</p>
        <div className="chapter-event-process"><p><strong>Event:</strong> What happens in the coffee shop?<br />________________________________________________________________</p><p><strong>First impression:</strong> What do people think happened to Mrs. Theodorakis?<br />________________________________________________________________</p><p><strong>Known fact:</strong> What do they learn about the red substance?<br />________________________________________________________________</p></div>
        <p><strong>Why does this sequence make the chapter suspenseful even after one fear is corrected?</strong></p><div className="writing-lines" />
        <h3>2. Questions</h3>
        <ol className="question-list short-list"><li>How does the explosion change the heirs&apos; meeting?<div className="writing-lines" /></li><li>Why might the explosion help Mr. Hoo&apos;s restaurant? Does this prove he caused it?<div className="writing-lines" /></li><li>What connection does Judge Ford discover between George Theodorakis and the Westing family?<div className="writing-lines" /></li></ol>
        <h3>3. Critical Thinking</h3>
        <p><strong>Is it fair to suspect someone because they might benefit from another person&apos;s misfortune?</strong> Use Mr. Hoo as an example.</p>
        <p className="sentence-frame">I think ___ because ___. In Chapter 12, ___. For example, ___.</p><div className="writing-lines long" />
        <h3>Exit Question</h3><p>What does Chapter 12 teach us about first impressions and evidence?</p><div className="writing-lines" />
      </div>
      <div className="chapter11-answer-sheet teacher-key aligned-teacher-page"><span>TEACHER’S RESOURCE · THE WESTING GAME · CHAPTER 12</span><h2>Class Material · Questions &amp; Answers</h2>

        <p className="instructions">Use details from Chapter 12. Discuss your ideas with a partner, then write your own answers.</p>
        <h3>1. Important Event · The First Explosion</h3>
        <p>Trace how this event changes what the heirs think and do.</p>
        <div className="chapter-event-process"><p><strong>Event:</strong> What happens in the coffee shop?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> An explosion interrupts the meeting in the coffee shop.</span></p><p><strong>First impression:</strong> What do people think happened to Mrs. Theodorakis?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> They fear that Mrs. Theodorakis is bleeding.</span></p><p><strong>Known fact:</strong> What do they learn about the red substance?<br /><br /><span className="teacher-inline-answer"><strong>Sample answer:</strong> The red substance is tomato sauce.</span></p></div>
        <p><strong>Why does this sequence make the chapter suspenseful even after one fear is corrected?</strong></p><p className="teacher-inline-answer"><strong>Sample answer:</strong> The mistaken impression is corrected, but the blast remains unexplained to the heirs. A frightening event has interrupted their attempt to work together.</p>
        <h3>2. Questions</h3>
        <ol className="question-list short-list"><li>How does the explosion change the heirs&apos; meeting?<p className="teacher-inline-answer"><strong>Sample answer:</strong> It abruptly stops the heirs&apos; discussion about clues and turns their attention to the kitchen and Mrs. Theodorakis.</p></li><li>Why might the explosion help Mr. Hoo&apos;s restaurant? Does this prove he caused it?<p className="teacher-inline-answer"><strong>Sample answer:</strong> Customers may go to his restaurant while the coffee shop is closed. This possible benefit is not evidence that he caused the explosion.</p></li><li>What connection does Judge Ford discover between George Theodorakis and the Westing family?<p className="teacher-inline-answer"><strong>Sample answer:</strong> George Theodorakis once escorted Violet Westing to a party, adding another past link between an heir and the Westing family.</p></li></ol>
        <h3>3. Critical Thinking</h3>
        <p><strong>Is it fair to suspect someone because they might benefit from another person&apos;s misfortune?</strong> Use Mr. Hoo as an example.</p>
        <p className="sentence-frame">I think ___ because ___. In Chapter 12, ___. For example, ___.</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> A possible benefit is worth examining, but it is unfair to accuse someone without evidence. Mr. Hoo might gain customers after the explosion, yet that fact alone does not show he caused it.</p>
        <h3>Exit Question</h3><p>What does Chapter 12 teach us about first impressions and evidence?</p><p className="teacher-inline-answer"><strong>Sample answer:</strong> Mrs. Theodorakis appears covered in blood, but the red substance is tomato sauce. The heirs should check the facts before drawing conclusions about the explosion or a suspect.</p>
      </div></>}
      {section === "Homework" && <div className="chapter10-combined-pack">
        <section className="chapter10-student-page">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <h3>Part A · Plot Check</h3>
          <p className="instructions">Answer in complete sentences. Use details from Chapter 12.</p>
          <ol className="question-list short-list chapter10-homework">
            <li><h3><span className="question-number">1.</span>What interrupts the heirs&apos; meeting in the coffee shop?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">2.</span>Why does Mrs. Theodorakis appear badly hurt at first, and what is really on her?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">3.</span>Why might the temporary closing of the coffee shop benefit Mr. Hoo?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">4.</span>What is Sydelle doing when Angela visits her apartment?</h3><div className="writing-lines" /></li>
            <li><h3><span className="question-number">5.</span>What does Judge Ford learn about George Theodorakis, and why does it matter to her investigation?</h3><div className="writing-lines" /></li>
          </ol>
          <h3 className="chapter10-quiz-heading">Part B · Quick Quiz</h3>
          <p className="instructions">Choose the best answer.</p>
          <ol className="question-list chapter10-quiz-list">{chapter12Quiz.slice(0, 5).map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol>
        </section>
        <section className="chapter10-answer-page teacher-key chapter12-homework-answers">
          <span>TEACHER ANSWER PAGE · THE WESTING GAME · CHAPTER 12</span>
          <h2>Homework &amp; Quiz Answers</h2>
          <h3>Part A · Questions &amp; Sample Answers</h3>
          <ol className="chapter12-homework-pairs">
            <li><strong>What interrupts the meeting?</strong><span>An explosion in the coffee-shop kitchen interrupts the heirs&apos; meeting.</span></li>
            <li><strong>Why does Mrs. Theodorakis appear hurt?</strong><span>She is covered in red liquid that looks like blood, but it is tomato sauce.</span></li>
            <li><strong>Why might Mr. Hoo benefit?</strong><span>With the coffee shop closed, some residents may eat at his restaurant instead. This possible benefit does not prove that he caused the explosion.</span></li>
            <li><strong>What is Sydelle doing?</strong><span>She is transcribing her shorthand notes of Westing&apos;s will into a readable copy.</span></li>
            <li><strong>What does Judge Ford discover about George?</strong><span>George once escorted Violet Westing to a party. This past link suggests that Westing may have selected the heirs deliberately.</span></li>
          </ol>
          <h3>Part B · Quiz Key &amp; Explanations</h3>
          <ol className="chapter12-homework-pairs">{chapter12Quiz.slice(0, 5).map((item) => <li key={item.q}><strong>{item.q}</strong><span>{item.answer}. {item.note}</span></li>)}</ol>
        </section>
      </div>}
      {section === "Vocabulary List" && <>
        <p className="instructions">Study the ten words and their meanings before reading or discussing Chapter 12.</p>
        <div className="vocab-table" role="table" aria-label="Chapter 12 vocabulary">
          <div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>
          {chapter12Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}
        </div>
      </>}
      {section === "Vocabulary Test" && <div className="chapter12-vocabulary-test-pack">
        <section className="vocabulary-test chapter12-vocabulary-student-page">
          <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
          <section className="test-part"><span>PART A</span><h3>Write the English Definition</h3><p>Write the English definition of each word.</p>{chapter12Vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}</section>
          <section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>{chapter12Vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}</section>
          <section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>Why might a strange <strong>coincidence</strong> seem <strong>suspicious</strong> during an investigation? Explain in 2–3 sentences.</p><div className="writing-lines long-answer" /></section>
        </section>
        <section className="chapter10-answer-page teacher-key chapter12-vocabulary-answer-page">
          <span>TEACHER'S PAGE · THE WESTING GAME · CHAPTER 12</span>
          <h2>Vocabulary Test Answer Sheet</h2>
          <h3>Part A · English Definitions</h3>
          <ol className="chapter12-vocabulary-answer-list">{chapter12Vocabulary.slice(0, 5).map((word, index) => <li key={word[0]}><strong>{index + 1}. {word[0]}</strong> — {word[1]} ({word[2]})</li>)}</ol>
          <h3>Part B · Sample Sentences</h3>
          <ol start={6} className="chapter12-vocabulary-answer-list">
            <li>It may be only a <strong>coincidence</strong>, so they need more evidence.</li>
            <li>The detective decided to <strong>investigate</strong> the unusual noise.</li>
            <li>A police officer will <strong>escort</strong> the witness home.</li>
            <li>Judge Ford discovered a surprising <strong>connection</strong> between George and the Westing family.</li>
            <li>The timing of the explosion seemed <strong>suspicious</strong> to the heirs.</li>
          </ol>
          <h3>Part C · Sample Answer</h3>
          <p>A strange coincidence may seem suspicious because two unusual events appear to be connected. However, investigators should collect evidence before deciding that someone caused them.</p>
        </section>
      </div>}

    </section>
  );
}

const chapter9Quiz = [
  { q: "Where do the tenants begin posting messages to one another?", a: ["On the elevator wall", "Inside the game room", "At the coffee-shop counter", "On Judge Ford’s door", "In the newspaper"] },
  { q: "What missing item does Sydelle ask to have returned?", a: ["Her crutch", "Her shorthand notebook", "Her purple dress", "Her clue envelope", "Her apartment key"] },
  { q: "Who invites the heirs to a party?", a: ["Judge Ford", "Grace Wexler", "Flora Baumbach", "Sydelle Pulaski", "Turtle Wexler"] },
  { q: "What have Turtle and Flora just finished arranging?", a: ["A meeting with the lawyer", "A search of the mansion", "Their stock-market order", "A new chess game", "A dinner at Hoo’s restaurant"] },
  { q: "How does Grace behave toward Turtle when she wants information?", a: ["She treats Turtle with unusual kindness.", "She threatens to take away Turtle’s money.", "She asks Judge Ford to question Turtle.", "She ignores Turtle completely.", "She offers Turtle a new bicycle."] },
  { q: "Why is Grace suddenly interested in Turtle?", a: ["She wants Turtle to attend the party.", "She wants Turtle to reveal her team’s clues.", "She wants Turtle to apologize to Angela.", "She wants help finding Sydelle’s notebook.", "She wants advice about the stock market."] },
  { q: "How does Turtle respond to Grace’s attempt?", a: ["She gives Grace one clue.", "She invents a false clue.", "She refuses to share her clues.", "She asks Flora for permission.", "She leaves the game."] },
  { q: "What do Angela and Sydelle plan to do at Judge Ford’s party?", a: ["Question every guest separately", "Hide their clues in the kitchen", "Watch the chessboard all evening", "Dress alike", "Pretend that the notebook has returned"] },
  { q: "Why do Angela and Sydelle plan to look alike?", a: ["To embarrass Grace", "To test their theory about twins", "To confuse the newspaperman", "To imitate Violet Westing", "To avoid answering questions"] },
  { q: "What past conflict does Judge Ford learn about Mr. Hoo and Sam Westing?", a: ["They competed in a chess tournament.", "Westing fired Hoo from the paper mill.", "Hoo accused Westing of stealing a restaurant recipe.", "They argued about Sunset Towers.", "Hoo sued Westing over a disposable-diaper invention."] },
];

function Chapter9Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch9 ", "");
  return (
    <section className={`full-material ${section === "Vocabulary Test" ? "one-page-vocab-test-material" : ""}`} id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 9 · LOST AND FOUND</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Vocabulary List" && <><p className="instructions">Study the ten higher-level words and their meanings.</p><div className="vocab-table" role="table" aria-label="Chapter 9 vocabulary"><div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>{chapter9Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}</div></>}
      {section === "Vocabulary Test" && <div className="vocabulary-test"><section className="test-part"><span>PART A</span><h3>Write the English Definition</h3><p>Write the English definition of each word.</p>{chapter9Vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>{chapter9Vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How does Grace try to <strong>manipulate</strong> Turtle, and why does Turtle refuse to <strong>relinquish</strong> her clues?</p><div className="writing-lines long-answer" /></section></div>}
      {section === "Quiz" && <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{chapter9Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>}
      {section === "Short Answer" && <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 9.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>How does the elevator wall change communication among the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>Why does Grace’s sudden kindness fail to persuade Turtle?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>What does the lawsuit between Mr. Hoo and Westing reveal about Hoo’s possible motive?</h3><div className="writing-lines" /></li></ol></>}
      {section === "Essay" && <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does the elevator wall become a symbol of both communication and secrecy?</li><li>Analyze Grace’s attempt to obtain Turtle’s clues.</li><li>How does Turtle show independence and strategic thinking?</li><li>Why does the chapter reveal Mr. Hoo’s lawsuit at this point in the story?</li><li>How does the twins theory build suspense before Judge Ford’s party?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Is it ever acceptable to use kindness mainly to get information?</li><li>Would sharing clues make the game fairer or more dangerous?</li></ol></div></div><div className="writing-lines long" /></>}
    </section>
  );
}

const westingVocabularyPacks = {
  7: {
    label: "CHAPTER 7",
    words: chapter7Vocabulary,
    question: <>How might an <strong>ambiguous</strong> clue <strong>implicate</strong> an innocent heir? Explain in 2–3 sentences.</>,
  },
  8: {
    label: "CHAPTER 8",
    words: vocabulary,
    question: <>How might a <strong>clandestine</strong> act or a deliberate <strong>subterfuge</strong> incriminate one of the heirs? Explain in 2–3 sentences.</>,
  },
  9: {
    label: "CHAPTER 9 · LOST AND FOUND",
    words: chapter9Vocabulary,
    question: <>How does Grace try to <strong>manipulate</strong> Turtle, and why does Turtle refuse to <strong>relinquish</strong> her clues?</>,
  },
  10: {
    label: "CHAPTER 10 · THE LONG PARTY",
    words: chapter10Vocabulary,
    question: <>Why might an heir <strong>eavesdrop</strong> on another team and then <strong>conceal</strong> what was discovered? Explain in 2–3 sentences.</>,
  },
  11: {
    label: "CHAPTER 11 · THE MEETING",
    words: chapter11Vocabulary,
    question: <>Why might the heirs need to <strong>collaborate</strong> while still feeling <strong>suspicion</strong> toward one another? Explain in 2–3 sentences.</>,
  },
  12: {
    label: "CHAPTER 12 · THE FIRST BOMB",
    words: chapter12Vocabulary,
    question: <>Why might a strange <strong>coincidence</strong> seem <strong>suspicious</strong> during an investigation? Explain in 2–3 sentences.</>,
  },
  13: {
    label: "CHAPTER 13 · THE SECOND BOMB",
    words: chapter13Vocabulary,
    question: <>How might someone feel <strong>distraught</strong> after the second explosion, and why should the heirs avoid jumping to conclusions about a person who seems to <strong>lurk</strong> nearby?</>,
  },
  14: {
    label: "CHAPTER 14 · PAIRS REPAIRED",
    words: chapter14Vocabulary,
    question: <>Why might an investor need <strong>nerves of steel</strong>, and how can a <strong>shrewd</strong> decision help during a loss? Explain in 2–3 sentences.</>,
  },
  15: {
    label: "CHAPTER 15 · FACT AND GOSSIP",
    words: chapter15Vocabulary,
    question: <>Why should an investigator <strong>verify</strong> gossip before using it to <strong>speculate</strong> about a person? Explain in 2–3 sentences.</>,
  },
  16: {
    label: "CHAPTER 16 · THE THIRD BOMB",
    words: chapter16Vocabulary,
    question: <>Why might removing <strong>incriminating</strong> evidence after a <strong>traumatic</strong> event create another problem? Use Chapter 16 and explain in 2–3 sentences.</>,
  },
  17: {
    label: "CHAPTER 17 · SOME SOLUTIONS",
    words: chapter17Vocabulary,
    question: <>Why should a <strong>jittery</strong> investigator <strong>cull</strong> facts carefully before accusing someone? Use Chapter 17 and explain in 2–3 sentences.</>,
  },
  18: {
    label: "CHAPTER 18 · THE TRACKERS",
    words: chapter18Vocabulary,
    question: <>Why should people <strong>confer</strong> and verify evidence before asking someone to <strong>postpone</strong> an important plan? Use Chapter 18 and explain in 2–3 sentences.</>,
  },
  19: { label: "CHAPTER 19 · ODD RELATIVES · STUDY VOCABULARY", words: chapter19Vocabulary, question: <>How can an <strong>assumption</strong> about someone’s <strong>identity</strong> mislead an investigation? Use Chapter 19 and explain in 2–3 sentences.</> },
  20: { label: "CHAPTER 20 · CONFESSIONS", words: chapter20Vocabulary, question: <>Why should an investigator check an <strong>alibi</strong> before deciding that a suspicion is <strong>legitimate</strong>? Use Chapter 20 and explain in 2–3 sentences.</> },
  21: { label: "CHAPTER 21 · THE FOURTH BOMB", words: chapter21Vocabulary, question: <>Why should a <strong>meticulous</strong> investigator check evidence before deciding who left a <strong>singed</strong> clue? Use Chapter 21 and explain in 2–3 sentences.</> },
  22: { label: "CHAPTER 22 · LOSERS, WINNERS", words: chapter22Vocabulary, question: <>How can a careful <strong>deduction</strong> be useful without proving that someone is wearing a <strong>disguise</strong>? Use Chapter 22 and explain in 2–3 sentences.</> },
  23: { label: "CHAPTER 23 · STRANGE ANSWERS", words: chapter23Vocabulary, question: <>Why might a <strong>derisive</strong> reaction be unfair when another team gives an unexpected answer? Use Chapter 23 and explain in 2–3 sentences.</> },
  24: { label: "CHAPTER 24 · WRONG ALL WRONG", words: chapter24Vocabulary, question: <>Why should the heirs avoid using a clue to <strong>condemn</strong> Crow when they still lack proof? Use Chapter 24 and explain in 2–3 sentences.</> },
  25: { label: "CHAPTER 25 · WESTING'S WAKE", words: chapter25Vocabulary, question: <>Why should Turtle listen to her <strong>conscience</strong> and test her theory before naming a <strong>culprit</strong>? Use Chapter 25 and explain in 2–3 sentences.</> },
  26: { label: "CHAPTER 26 · TURTLE'S TRIAL", words: chapter26Vocabulary, question: <>How can a careful <strong>stenographer</strong> help a lawyer notice a <strong>flaw</strong> in an argument? Use Chapter 26 and explain in 2–3 sentences.</> },
  27: { label: "CHAPTER 27 · A HAPPY FOURTH", words: chapter27Vocabulary, question: <>Why might a <strong>deed</strong> be a meaningful gift even when the heirs expected Westing to <strong>bequeath</strong> a larger fortune? Use Chapter 27 and explain in 2–3 sentences.</> },
  28: { label: "CHAPTER 28 · AND THEN...", words: chapter28Vocabulary, question: <>How does Judge Ford turn a <strong>debt</strong> of gratitude into support from a <strong>tutor</strong> and a new educational opportunity? Use Chapter 28 and explain in 2–3 sentences.</> },
  29: { label: "CHAPTER 29 · FIVE YEARS PASS", words: chapter29Vocabulary, question: <>How does the <strong>cub reporter</strong> help others learn about Doug's <strong>victory</strong>? Use both terms in 2–3 sentences.</> },
} as const;

type WestingVocabularyChapter = keyof typeof westingVocabularyPacks;

function WestingVocabularyMaterial({ chapter }: { chapter: WestingVocabularyChapter }) {
  const material = westingVocabularyPacks[chapter];
  return (
    <section className={`full-material literature-vocabulary-pack ${chapter >= 16 ? "chapter16-vocab" : ""}`} id="selected-material">
      <div className="material-title-row literature-vocab-pack-title">
        <div><span>THE WESTING GAME · {material.label}</span><h2>Vocabulary &amp; Vocabulary Test</h2></div>
      </div>

      <section className="literature-vocab-section vocab-list-sheet">
        <div className="literature-vocab-section-heading">
          <div><span>THE WESTING GAME · {material.label}</span><h3>Vocabulary List</h3></div>
          <button onClick={() => printLiteratureVocabulary("list")}>Print Vocabulary List</button>
        </div>
        <p className="instructions">Study the ten words, their English definitions, and Korean meanings.</p>
        <div className="vocab-table" role="table" aria-label={`Chapter ${chapter} vocabulary`}>
          <div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>
          {material.words.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}
        </div>
      </section>

      <LiteratureVocabularyTest
        label={`THE WESTING GAME · ${material.label}`}
        words={material.words.map(([word]) => word)}
        question={material.question}
        onPrint={() => printLiteratureVocabulary("test")}
      />
    </section>
  );
}

type SiteFocus = "literature" | "vocabulary" | "speaking" | "writing";

const SITE_FOCUS: SiteFocus = "literature";

const siteConfigs = {
  literature: {
    title: "Literature Learning Studio",
    mark: "L",
    eyebrow: "Literature teaching materials",
    heading: "Read deeply,\nteach clearly.",
    intro: "The Westing Game vocabulary, quizzes, short-answer practice, essays, and teacher materials—organized by chapter.",
    footer: "Vocabulary · Quiz · Short Answer · Essay · Teacher Materials",
    catalog: "Literature" as Catalog,
    types: ["All", "Vocabulary", "Quiz", "Short Answer", "Essay", "Teacher Materials"],
    matches: (resource: Resource) => resource.catalog === "Literature",
  },
  vocabulary: {
    title: "TOEFL Vocabulary Studio",
    mark: "V",
    eyebrow: "TOEFL vocabulary materials",
    heading: "Learn words,\nprint with ease.",
    intro: "Vocabulary lists, two-part student tests, cumulative review sets, and teacher answer keys from the original studio.",
    footer: "Vocabulary Lists · Student Tests · Review Tests · Answer Keys",
    catalog: "TOEFL" as Catalog,
    types: ["All"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && resource.subcategory === "Vocabulary",
  },
  speaking: {
    title: "TOEFL Speaking Studio",
    mark: "S",
    eyebrow: "TOEFL speaking materials",
    heading: "Plan clearly,\nspeak confidently.",
    intro: "Interview, preference, and abstract-question lessons with separate printable student sheets and teacher resources.",
    footer: "Student Sheets · Teacher Resources · Model Answers · Useful Clues",
    catalog: "TOEFL" as Catalog,
    types: ["All"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && resource.subcategory === "Speaking",
  },
  writing: {
    title: "TOEFL Writing Studio",
    mark: "W",
    eyebrow: "TOEFL writing materials",
    heading: "Build ideas,\nwrite effectively.",
    intro: "Academic Discussion and Email Writing lessons with copy-friendly student pages, models, clues, and teacher materials.",
    footer: "Discussion Writing · Email Writing · Student Pages · Teacher Pages",
    catalog: "TOEFL" as Catalog,
    types: ["All", "Discussion Writing", "Email Writing"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && (resource.subcategory === "Discussion Writing" || resource.subcategory === "Email Writing"),
  },
} as const;

export default function Home() {
  const config = siteConfigs[SITE_FOCUS];
  const siteResources = useMemo(() => resources.filter(config.matches), [config]);
  const hasAutoPrintedRef = useRef(false);
  const [subcategory, setSubcategory] = useState("All");
  const [level, setLevel] = useState("All levels");
  const [literatureBook, setLiteratureBook] = useState<LiteratureBook>("The Westing Game");
  const [query, setQuery] = useState("");
  const [selectedResource, setSelectedResource] = useState<Resource>(siteResources[0]);

  const storyIndex = config.catalog === "Literature" && literatureBook === "Short Stories";
  const inShortStories = storyIndex || shortStories.some((title) => title === literatureBook);
  const visibleStories = shortStories.filter((title) => !storyIndex || title.toLowerCase().includes(query.trim().toLowerCase()));
  const visibleResources = useMemo(() => siteResources.filter((resource) => {
    const matchesBook = config.catalog !== "Literature" || resource.title.startsWith(literatureBook);
    const matchesType = subcategory === "All" || resource.subcategory === subcategory;
    const matchesLevel = level === "All levels" || resource.level === level;
    const text = `${resource.title} ${resource.detail} ${resource.subcategory}`.toLowerCase();
    return matchesBook && matchesType && matchesLevel && text.includes(query.toLowerCase());
  }), [siteResources, config.catalog, literatureBook, subcategory, level, query]);

  const previewResource = visibleResources.includes(selectedResource) ? selectedResource : visibleResources[0] ?? selectedResource;
  const lemonadeResource = previewResource.contentKey?.match(/^Lemonade Ch(\d+) (Class Material|Homework|Teacher Materials|Teacher Plan)$/);
  const lemonadeChapter = lemonadeResource && lemonadeChapters[lemonadeResource[1] as keyof typeof lemonadeChapters];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedResource = params.get("resource");
    if (requestedResource) {
      const requestedLesson = siteResources.find((resource) => (resource.contentKey ?? resource.title) === requestedResource);
      if (requestedLesson) {
        const book = literatureTitles.find((title) => requestedLesson.title.startsWith(title));
        if (book) setLiteratureBook(book);
        setSubcategory(book && book !== "Seventh Grade" && shortStories.some((title) => title === book) ? "All" : requestedLesson.subcategory);
        setLevel(requestedLesson.level ?? "All levels");
        setQuery("");
        setSelectedResource(requestedLesson);
        const section = window.location.hash === "#library" ? "library" : "selected-material";
        window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ block: "start" }), 0);
        return;
      }
    }

    if (config.catalog === "Literature" && params.get("collection") === "short-stories") {
      setLiteratureBook("Short Stories");
      return;
    }

    const material = params.get("material");
    if (material !== "agreement-1" && material !== "incorporating" && material !== "incorporating-lesson-1" && material !== "incorporating-lesson-2" && material !== "incorporating-lesson-3" && material !== "university-spending" && material !== "animals-in-zoos" && material !== "email-writing-lesson-1" && material !== "recommendation-lesson-1" && material !== "recommendation-lesson-2") return;
    const contentKey = material === "agreement-1" ? "TOEFL Writing Agreement 1" : material === "incorporating" ? "TOEFL Writing Incorporating" : material === "incorporating-lesson-1" ? "TOEFL Writing Incorporating Lesson 1" : material === "incorporating-lesson-2" ? "TOEFL Writing Incorporating Lesson 2" : material === "incorporating-lesson-3" ? "TOEFL Writing Incorporating Lesson 3" : material === "university-spending" ? "TOEFL Writing University Spending" : material === "animals-in-zoos" ? "TOEFL Writing Animals in Zoos" : material === "email-writing-lesson-1" ? "TOEFL Email Writing Lesson 1" : material === "recommendation-lesson-1" ? "TOEFL Recommendation Lesson 1" : "TOEFL Recommendation Lesson 2";
    const lesson = siteResources.find((resource) => resource.contentKey === contentKey);
    if (!lesson) return;
    setSubcategory(lesson.subcategory);
    setLevel(lesson.level ?? "All levels");
    setQuery("");
    setSelectedResource(lesson);
    window.setTimeout(() => document.getElementById("selected-material")?.scrollIntoView({ block: "start" }), 0);
  }, [siteResources, config.catalog]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("print") !== "1" || window.self !== window.top || hasAutoPrintedRef.current) return;

    const printKey = params.get("printKey");
    const printValue = params.get("printValue");
    const setting = printKey && printValue && printDataKeys.includes(printKey as PrintDataKey)
      ? { key: printKey as PrintDataKey, value: printValue }
      : undefined;
    hasAutoPrintedRef.current = true;
    applyPrintSetting(document.body, setting);
    const timer = window.setTimeout(() => {
      window.focus();
      window.print();
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  const chooseBook = (book: LiteratureBook) => {
    setLiteratureBook(book);
    setSubcategory("All");
    setLevel("All levels");
    setQuery("");
    const first = siteResources.find((resource) => resource.title.startsWith(book));
    if (first) setSelectedResource(first);
    const url = new URL(window.location.href);
    for (const param of ["sheet", "material", "resource", "collection"]) url.searchParams.delete(param);
    if (book === "Short Stories") url.searchParams.set("collection", "short-stories");
    else if (first?.contentKey) url.searchParams.set("resource", first.contentKey);
    url.hash = "library";
    window.history.replaceState(null, "", url.href);
  };

  const chooseSubcategory = (nextSubcategory: string) => {
    setSubcategory(nextSubcategory);
    setLevel("All levels");
  };

  const openResource = (resource: Resource) => {
    setSelectedResource(resource);
    if (resource.contentKey && (resource.contentKey.startsWith("Seventh Grade ") || resource.contentKey.startsWith("Lemonade Ch") || resource.shortStoryMaterial)) {
      const url = new URL(window.location.href);
      if (url.searchParams.get("resource") !== resource.contentKey || !resource.contentKey.startsWith("Lemonade Ch")) url.searchParams.delete("sheet");
      url.searchParams.set("resource", resource.contentKey);
      url.searchParams.delete("material");
      url.hash = "selected-material";
      window.history.replaceState(null, "", url.href);
    } else if (resource.contentKey === "TOEFL Writing Incorporating") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Agreement 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=agreement-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 2") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-2#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 3") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-3#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing University Spending") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=university-spending#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Animals in Zoos") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=animals-in-zoos#selected-material`);
    } else if (resource.contentKey === "TOEFL Email Writing Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=email-writing-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Recommendation Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=recommendation-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Recommendation Lesson 2") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=recommendation-lesson-2#selected-material`);
    }
    window.setTimeout(() => document.getElementById("selected-material")?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  };

  return (
    <main id="top" data-selected-resource={previewResource.contentKey ?? previewResource.title}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${config.title} home`}><span className="brand-mark">{config.mark}</span><span>{config.title}</span></a>
        <nav aria-label="Main navigation"><a href="#library">Materials</a></nav>
        <a className="header-action" href="https://toefl-writing-test-2026.toefl-lab.chatgpt.site/lab.html" aria-label="Return to S/T Lab home">← S/T Lab Home</a>
      </header>

      <section className="library-section" id="library">
        <div className="library-heading"><h1>Choose a Book</h1><label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search materials" aria-label="Search materials" /></label></div>
        {config.catalog === "Literature" && (
          <>
            <div className="level-row book-row" role="group" aria-label="Choose a literature collection">
              <span>BOOK</span>
              {([...novels, "Short Stories"] as const).map((book) => {
                const active = book === "Short Stories" ? inShortStories : literatureBook === book;
                return <button key={book} className={active ? "active" : ""} aria-pressed={active} onClick={() => chooseBook(book)}>{book}</button>;
              })}
            </div>
            {inShortStories && (
              <div className="level-row" role="group" aria-label="Choose a short story">
                <span>SHORT STORIES</span>
                {visibleStories.map((story) => <button key={story} className={literatureBook === story ? "active" : ""} aria-pressed={literatureBook === story} onClick={() => chooseBook(story)}>{story}</button>)}
                {visibleStories.length === 0 && <p>No stories match your search.</p>}
              </div>
            )}
          </>
        )}
        {(!inShortStories || literatureBook === "Seventh Grade") && (
        <div className="level-row" role="group" aria-label="Choose material type">
          <span>MATERIAL TYPE</span>
          {(config.catalog === "Literature" && literatureBook === "Seventh Grade" ? ["All", ...seventhGradeKinds] : config.types.filter((item) => !(config.catalog === "Literature" && literatureBook === "The Lemonade War" && item === "Quiz"))).map((item) => <button key={item} className={subcategory === item ? "active" : ""} onClick={() => chooseSubcategory(item)}>{item}</button>)}
        </div>
        )}
        {config.catalog === "TOEFL" && (
          <div className="level-row student-level-row" role="group" aria-label="Choose TOEFL student level">
            <span>LEVEL</span>
            {["All levels", "Basic", "Intermediate", "Upper Intermediate", "Advanced"].map((item) => <button key={item} className={level === item ? "active" : ""} onClick={() => setLevel(item)}>{item}</button>)}
          </div>
        )}
        {!storyIndex && <div className="resource-grid">
          {visibleResources.map((resource) => (
            <button className={`resource-card ${resource.accent}`} key={resource.title} onClick={() => openResource(resource)} aria-label={`Open ${resource.title}`}>
              <div className="resource-top"><span>{resource.subcategory}</span>{resource.level && <span className="level-badge">{resource.level}</span>}<span className="round-arrow">↗</span></div>
              <div><h3>{resource.title}</h3></div>
            </button>
          ))}
          {visibleResources.length === 0 && <p className="empty-state">No materials match your search.</p>}
        </div>}
        {visibleResources.length > 0 && previewResource.shortStoryMaterial === "honest-mistake" && <HonestMistakeReading />}
        {visibleResources.length > 0 && previewResource.shortStoryMaterial === "red-chief" && <RansomReading onPrint={() => printCurrentPage()} />}
        {visibleResources.length > 0 && previewResource.shortStoryMaterial === "after-twenty" && <AfterTwentyYearsReading onPrint={() => printCurrentPage()} />}
        {visibleResources.length > 0 && previewResource.shortStoryMaterial === "cop-anthem" && <CopAndAnthemReading onPrint={() => printCurrentPage()} />}
        {visibleResources.length > 0 && (previewResource.shortStoryMaterial === "cop-anthem-class" || previewResource.shortStoryMaterial === "cop-anthem-summary" || previewResource.shortStoryMaterial === "cop-anthem-symbolism") && <CopAndAnthemClassMaterial
          key={previewResource.contentKey}
          lesson={previewResource.shortStoryMaterial === "cop-anthem-summary" ? "Summary Writing" : previewResource.shortStoryMaterial === "cop-anthem-symbolism" ? "Symbolism" : "Class Material"}
          onPrint={(value) => printCurrentPage({ key: "printSeventhGrade", value })} />}
        {visibleResources.length > 0 && (previewResource.shortStoryMaterial === "cop-anthem-vocabulary" || previewResource.shortStoryMaterial === "cop-anthem-vocabulary-test") && <CopAndAnthemVocabulary
          kind={previewResource.shortStoryMaterial === "cop-anthem-vocabulary-test" ? "Vocabulary Test" : "Vocabulary"}
          onPrint={(value) => value === "test" ? printLiteratureVocabulary("test") : printCurrentPage({ key: "printSeventhGrade", value })}
          onOpen={(part) => {
            const resource = siteResources.find((item) => item.contentKey === `The Cop and the Anthem ${part}`);
            if (resource) { setSubcategory("All"); setQuery(""); openResource(resource); }
          }}
        />}
        {visibleResources.length > 0 && (previewResource.shortStoryMaterial === "after-twenty-class" || previewResource.shortStoryMaterial === "after-twenty-foreshadowing" || previewResource.shortStoryMaterial === "after-twenty-irony") && <AfterTwentyYearsClassMaterial
          key={previewResource.contentKey}
          lesson={previewResource.shortStoryMaterial === "after-twenty-foreshadowing" ? "Foreshadowing" : previewResource.shortStoryMaterial === "after-twenty-irony" ? "Situational Irony" : "Class Material"}
          onPrint={(value) => printCurrentPage({ key: "printSeventhGrade", value })} />}
        {visibleResources.length > 0 && (previewResource.shortStoryMaterial === "after-twenty-vocabulary" || previewResource.shortStoryMaterial === "after-twenty-vocabulary-test") && <AfterTwentyYearsVocabulary
          kind={previewResource.shortStoryMaterial === "after-twenty-vocabulary-test" ? "Vocabulary Test" : "Vocabulary"}
          onPrint={(value) => value === "test" ? printLiteratureVocabulary("test") : printCurrentPage({ key: "printSeventhGrade", value })}
          onOpen={(part) => {
            const resource = siteResources.find((item) => item.contentKey === `After Twenty Years ${part}`);
            if (resource) { setSubcategory("All"); setQuery(""); openResource(resource); }
          }}
        />}
        {visibleResources.length > 0 && previewResource.shortStoryMaterial === "gift-magi" && <GiftOfTheMagiReading onPrint={() => printCurrentPage()} />}
        {visibleResources.length > 0 && (previewResource.shortStoryMaterial === "gift-magi-class" || previewResource.shortStoryMaterial === "gift-magi-irony") && <GiftOfTheMagiClassMaterial
          key={previewResource.contentKey}
          lesson={previewResource.shortStoryMaterial === "gift-magi-irony" ? "Situational Irony" : "Class Material"}
          onPrint={(value) => printCurrentPage({ key: "printSeventhGrade", value })} />}
        {visibleResources.length > 0 && (previewResource.shortStoryMaterial === "gift-magi-vocabulary" || previewResource.shortStoryMaterial === "gift-magi-vocabulary-test") && <GiftOfTheMagiVocabulary
          kind={previewResource.shortStoryMaterial === "gift-magi-vocabulary-test" ? "Vocabulary Test" : "Vocabulary"}
          onPrint={(value) => value === "test" ? printLiteratureVocabulary("test") : printCurrentPage({ key: "printSeventhGrade", value })}
          onOpen={(part) => {
            const resource = siteResources.find((item) => item.contentKey === `The Gift of the Magi ${part}`);
            if (resource) { setSubcategory("All"); setQuery(""); openResource(resource); }
          }}
        />}
        {visibleResources.length > 0 && (previewResource.shortStoryMaterial === "red-chief-class" || previewResource.shortStoryMaterial === "red-chief-irony") && <RansomClassMaterial
          key={previewResource.contentKey}
          lesson={previewResource.shortStoryMaterial === "red-chief-irony" ? "Situational & Dramatic Irony" : "Class Material"}
          onPrint={(value) => printCurrentPage({ key: "printSeventhGrade", value })} />}
        {visibleResources.length > 0 && (previewResource.shortStoryMaterial === "red-chief-vocabulary" || previewResource.shortStoryMaterial === "red-chief-vocabulary-test") && <RansomVocabulary
          kind={previewResource.shortStoryMaterial === "red-chief-vocabulary-test" ? "Vocabulary Test" : "Vocabulary"}
          onPrint={(value) => value === "test" ? printLiteratureVocabulary("test") : printCurrentPage({ key: "printSeventhGrade", value })}
          onOpen={(part) => {
            const resource = siteResources.find((item) => item.contentKey === `The Ransom of Red Chief ${part}`);
            if (resource) { setSubcategory("All"); setQuery(""); openResource(resource); }
          }}
        />}
        {visibleResources.length > 0 && previewResource.catalog === "Literature" && !previewResource.shortStoryMaterial && (previewResource.contentKey?.startsWith("Seventh Grade ") ? <SeventhGradeMaterial
          key={previewResource.contentKey}
          kind={previewResource.contentKey.replace("Seventh Grade ", "") as SeventhGradeKind}
          onPrint={(value) => value === "test" ? printLiteratureVocabulary("test") : printCurrentPage({ key: "printSeventhGrade", value })}
          onOpen={(kind) => {
            const resource = siteResources.find((item) => item.contentKey === `Seventh Grade ${kind}`);
            if (resource) { setSubcategory("All"); setQuery(""); openResource(resource); }
          }}
        /> : previewResource.contentKey?.match(/^Ch(7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29) Vocabulary Pack$/) ? <WestingVocabularyMaterial chapter={Number(previewResource.contentKey.match(/^Ch(7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29)/)?.[1]) as WestingVocabularyChapter} /> : lemonadeChapter && lemonadeResource ? <LemonadeWorksheet key={previewResource.contentKey} material={lemonadeChapter}
          kind={lemonadeResource[2] as WorksheetKind} onPrint={value => printCurrentPage({ key: "printSeventhGrade", value })} /> : previewResource.contentKey?.startsWith("Ch7 ") ? <Chapter7Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch9 ") ? <Chapter9Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch10 ") ? <Chapter10Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch11 ") ? <Chapter11Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch12 ") ? <Chapter12Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch13 ") ? <Chapter13Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch14 ") ? <Chapter14Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch29 ") ? <Chapter29Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch28 ") ? <Chapter28Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch27 ") ? <Chapter27Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch26 ") ? <Chapter26Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch25 ") ? <Chapter25Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch24 ") ? <Chapter24Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch23 ") ? <Chapter23Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch22 ") ? <Chapter22Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch21 ") ? <Chapter21Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch20 ") ? <Chapter20Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch19 ") ? <Chapter19Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch18 ") ? <Chapter18Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch17 ") ? <Chapter17Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch16 ") ? <Chapter16Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch15 ") ? <Chapter15Material kind={previewResource.contentKey} /> : <LiteratureMaterial kind={previewResource.contentKey ?? previewResource.subcategory} />)}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 1" && <><ToeflDay1Material /><ToeflDay1Test /><ToeflDay1Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 2" && <><AdvancedDayMaterial day={2} /><AdvancedDayTest day={2} /><AdvancedDayAnswers day={2} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 3" && <><AdvancedDayMaterial day={3} /><AdvancedDayTest day={3} /><AdvancedDayAnswers day={3} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 4" && <><AdvancedDayMaterial day={4} /><AdvancedDayTest day={4} /><AdvancedDayAnswers day={4} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 5" && <><ToeflDay5Material /><ToeflDay5Test /><ToeflDay5Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 6" && <><ToeflDay6Material /><ToeflDay6Test /><ToeflDay6Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 7" && <><ToeflDay7Material /><ToeflDay7Test /><ToeflDay7Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 8" && <><ToeflDay8Material /><ToeflDay8Test /><ToeflDay8Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 9" && <><ToeflDay9Material /><ToeflDay9Test /><ToeflDay9Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 10" && <><ToeflDay10Material /><ToeflDay10Test /><ToeflDay10Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 11" && <><ToeflDay11Material /><ToeflDay11Test /><ToeflDay11Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 1-3" && <ReviewTestMaterial range="1-3" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 4-6" && <ReviewTestMaterial range="4-6" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 7-10" && <ReviewTestMaterial range="7-10" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Environment Combined" && <><EnvironmentSpeakingMaterial teacher={false} /><EnvironmentSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Learning Languages Combined" && <><LanguageLearningSpeakingMaterial teacher={false} /><LanguageLearningSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Technology Combined" && <><TechnologySpeakingMaterial teacher={false} /><TechnologySpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Multiculturalism Combined" && <><MulticulturalismSpeakingMaterial teacher={false} /><MulticulturalismSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Preference Questions" && <><PreferenceSpeakingMaterial /><PreferenceSpeakingTeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Upper Intermediate Abstract Lesson 1" && <><UpperIntermediateAbstractSpeakingMaterial /><UpperIntermediateAbstractSpeakingTeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Agreement 1" && <AgreementLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating" && <IncorporatingWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 1" && <IncorporatingLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 2" && <IncorporatingLesson2Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 3" && <IncorporatingLesson3Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing University Spending" && <UniversitySpendingWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Animals in Zoos" && <AnimalsInZoosWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Email Writing Lesson 1" && <EmailWritingLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Recommendation Lesson 1" && <RecommendationLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Recommendation Lesson 2" && <RecommendationLesson2Material />}
      </section>


    </main>
  );
}
