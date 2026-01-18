const roles = require("../config/roles");

exports.getSkillGaps = (skills) => {
  const gaps = {};

  for (const role in roles) {
    gaps[role] = roles[role].requiredSkills.filter(
      (skill) => !skills.includes(skill)
    );
  }

  return gaps;
};
