export const matchProfessionals = (job, professionals) => {
  return professionals
    .map((pro) => {
      let score = 0;

      const jobText =
        (job.title + " " + job.category + " " + job.description).toLowerCase();

      const proSkills = pro.skills.map((s) => s.toLowerCase());

      // CATEGORY MATCH (strong signal)
      if (
        pro.category.toLowerCase().includes(job.category.toLowerCase())
      ) {
        score += 30;
      }

      // SKILL MATCH
      proSkills.forEach((skill) => {
        if (jobText.includes(skill)) {
          score += 10;
        }
      });

      // LOCATION MATCH
      if (
        job.location &&
        pro.location &&
        job.location.toLowerCase().includes(pro.location.toLowerCase())
      ) {
        score += 15;
      }

      // RATING WEIGHT
      score += pro.rating * 5;

      // EXPERIENCE BONUS (if exists later)
      if (pro.experience) {
        score += pro.experience * 2;
      }

      return {
        ...pro,
        matchScore: Math.min(Math.round(score), 100),
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
};
