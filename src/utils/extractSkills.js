const extractSkills = (text) => {
  if (!text) return [];

  const keywords = {
    construction: ["construction", "build", "foundation", "cement"],
    interior: ["interior", "furniture", "design"],
    architecture: ["architecture", "plan", "blueprint"],
    labor: ["labor", "worker", "brick", "manual"],
    renovation: ["renovation", "repair", "remodel"],
  };

  const foundSkills = [];

  const lowerText = text.toLowerCase();

  Object.keys(keywords).forEach((skill) => {
    if (keywords[skill].some((word) => lowerText.includes(word))) {
      foundSkills.push(skill);
    }
  });

  return foundSkills;
};

export default extractSkills;
