exports.rankStudents = (students, role = "SDE") => {
  return students
    .map((s) => ({
      ...s,
      score:
        s.aiAnalysis?.roleReadiness?.[role] ??
        s.aiAnalysis?.employabilityScore ??
        0,
    }))
    .sort((a, b) => b.score - a.score);
};
