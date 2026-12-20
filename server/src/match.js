// Resume <-> job-description match scoring.
//
// The scorer extracts known skills from the job description, then checks
// which of them appear in the resume. It is deliberately transparent:
// every point in the score can be explained by a matched or missing skill.

export const SKILLS = [
  'javascript', 'typescript', 'react', 'next.js', 'node.js', 'express',
  'html', 'css', 'tailwind', 'redux', 'rest api', 'graphql', 'postgresql',
  'mysql', 'mongodb', 'prisma', 'docker', 'kubernetes', 'aws', 'azure',
  'gcp', 'git', 'github actions', 'ci/cd', 'jest', 'vitest', 'testing',
  'java', 'spring boot', 'python', 'django', 'flask', 'sql', 'redis',
  'kafka', 'microservices', 'system design', 'data structures',
  'algorithms', 'shopify', 'liquid', 'hydrogen', 'remix', 'polaris',
  'webpack', 'vite', 'linux', 'agile', 'scrum',
];

const ALIASES = {
  'node': 'node.js',
  'nodejs': 'node.js',
  'nextjs': 'next.js',
  'postgres': 'postgresql',
  'mongo': 'mongodb',
  'js': 'javascript',
  'ts': 'typescript',
  'rest': 'rest api',
  'restful': 'rest api',
};

function normalize(text) {
  return ` ${String(text || '').toLowerCase().replace(/[^a-z0-9+#./ ]/g, ' ')} `;
}

export function extractSkills(text) {
  const haystack = normalize(text);
  const found = new Set();
  for (const skill of SKILLS) {
    if (haystack.includes(` ${skill} `) || haystack.includes(` ${skill}.`)) {
      found.add(skill);
    }
  }
  for (const [alias, skill] of Object.entries(ALIASES)) {
    if (haystack.includes(` ${alias} `)) found.add(skill);
  }
  return [...found];
}

export function scoreMatch(jobDescription, resume) {
  const required = extractSkills(jobDescription);
  const owned = new Set(extractSkills(resume));
  const matched = required.filter((s) => owned.has(s));
  const missing = required.filter((s) => !owned.has(s));
  const score = required.length === 0
    ? 0
    : Math.round((matched.length / required.length) * 100);
  return { score, matched, missing, requiredCount: required.length };
}
