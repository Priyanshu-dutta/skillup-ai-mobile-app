// utils/assessmentScoring.js
// Scoring utility for SkillUp AI assessments
// Calculates detailed result metrics based on user answers and question data

import { questions as allQuestions } from '../data/questions';

export function calculateScore({ assessmentId, answers, marked, duration, remainingSec }) {
  // Filter questions for this assessment
  const assessmentQuestions = allQuestions.filter((q) => q.assessmentId === assessmentId);
  const total = assessmentQuestions.length;

  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;
  const skillMap = {};

  assessmentQuestions.forEach((q) => {
    const userAns = answers[q.id];
    const isAnswered = userAns !== undefined;
    const isCorrect = isAnswered && userAns === q.correctAnswer;
    if (isAnswered) {
      if (isCorrect) correct++;
      else incorrect++;
    } else {
      unanswered++;
    }
    // Skill breakdown – use q.skill if present, otherwise fallback to assessment category
    const skillName = q.skill || q.category || 'General';
    if (!skillMap[skillName]) {
      skillMap[skillName] = { total: 0, correct: 0 };
    }
    skillMap[skillName].total++;
    if (isCorrect) skillMap[skillName].correct++;
  });

  const percentage = total ? (correct / total) * 100 : 0;
  const attempted = correct + incorrect;
  const accuracy = attempted ? (correct / attempted) * 100 : 0;
  const marksObtained = correct; // 1 mark per correct answer
  const totalMarks = total; // 1 mark per question

  const timeTakenSec = duration * 60 - remainingSec;

  // Transform skillMap into array
  const skillPerformance = Object.entries(skillMap).map(([name, data]) => ({
    name,
    total: data.total,
    correct: data.correct,
    percentage: data.total ? (data.correct / data.total) * 100 : 0,
  }));

  return {
    totalQuestions: total,
    correctAnswers: correct,
    incorrectAnswers: incorrect,
    unansweredQuestions: unanswered,
    totalMarks,
    marksObtained,
    percentage: Number(percentage.toFixed(2)),
    accuracy: Number(accuracy.toFixed(2)),
    timeTakenSec,
    remainingSec,
    markedForReviewCount: Object.keys(marked).filter((k) => marked[k]).length,
    skillPerformance,
  };
}
