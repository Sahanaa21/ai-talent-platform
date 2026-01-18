const roles = require("../config/roles");

exports.calculateRoleReadiness = ({
  resumeChars,
  githubRepos,
  skills,
}) => {
  const results = {};

  for (const role in roles) {
    const roleData = roles[role];
    let score = 0;

    // Resume weight
    score +=
      resumeChars > 1500
        ? roleData.weights.resume
        : roleData.weights.resume / 2;

    // GitHub weight
    score +=
      githubRepos >= 5
        ? roleData.weights.github
        : githubRepos >= 2
        ? roleData.weights.github / 2
        : 0;

    // Skills match
    const matchedSkills = roleData.requiredSkills.filter((s) =>
      skills.includes(s)
    );
    score +=
      (matchedSkills.length / roleData.requiredSkills.length) *
      roleData.weights.skills;

    results[role] = Math.round(score);
  }

  return results;
};
