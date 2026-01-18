exports.findPartners = (currentUser, students) => {
  return students
    .filter((s) => s._id.toString() !== currentUser._id.toString())
    .map((s) => {
      const common = s.skills.filter((k) =>
        currentUser.skills.includes(k)
      );
      const complementary = s.skills.filter(
        (k) => !currentUser.skills.includes(k)
      );

      return {
        student: s.name,
        github: s.githubUsername,
        commonSkills: common,
        complementarySkills: complementary,
        matchScore: complementary.length * 10 + common.length * 5,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
};
