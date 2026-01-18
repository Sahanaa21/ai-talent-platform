exports.calculateEmployability = ({
  resumeChars,
  repoCount,
  skillsCount,
}) => {
  let score = 0;

  if (resumeChars > 2000) score += 30;
  else if (resumeChars > 1000) score += 20;

  if (repoCount >= 10) score += 40;
  else if (repoCount >= 5) score += 25;
  else if (repoCount >= 1) score += 10;

  score += Math.min(skillsCount * 5, 30);

  return Math.min(score, 100);
};
