import "dotenv/config";
import { faker } from "@faker-js/faker";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const LANGUAGES = [
  "javascript",
  "typescript",
  "python",
  "rust",
  "go",
  "java",
  "cpp",
  "c",
  "csharp",
  "php",
  "ruby",
  "swift",
  "kotlin",
  "sql",
  "html",
  "css",
];

const ROAST_TEMPLATES = {
  honest: [
    "This function has a complexity of O(n²). Consider using a more efficient algorithm.",
    "Missing error handling on line {line}. This could cause runtime exceptions.",
    "The variable naming is unclear. '{name}' doesn't convey its purpose.",
    "This code duplicates logic from another function. Consider extracting to a helper.",
    "Memory leak detected: '{resource}' is not being properly disposed.",
    "This async function doesn't await the promise. The result will always be undefined.",
    "The type annotation is incorrect. Expected {expected} but got {actual}.",
    "This SQL query is vulnerable to injection. Use parameterized queries instead.",
    "The try-catch block catches all exceptions, hiding specific error details.",
    "This loop could be optimized using map/filter instead of manual iteration.",
  ],
  sarcastic: [
    "Wow, '{name}' is such a unique variable name. I'm sure future you will remember what it does.",
    "Congratulations! You've invented a new sorting algorithm: Random Sort™️. Works 1/10th of the time!",
    "This code is so clean it would make a minimalist cry. Said no one ever.",
    "Ah yes, the legendary 'copy-paste and pray' development methodology.",
    "I've seen better code in a fortune cookie. At least that would be random.",
    "This is why we can't have nice things. Or working code. Pick one.",
    "Your commit message says 'fixed it'. Very descriptive. NASA called, they want their error messages back.",
    "This is not a bug, it's an undocumented feature... that breaks everything.",
    "Layer 8 problem detected. Have you tried turning your brain off and on again?",
    "The documentation says 'TODO'. The code says 'lol'. The tests say 'why?'",
  ],
} as const;

function getRandomElement<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateCodeSnippet(language: string): string {
  const snippets: Record<string, string[]> = {
    javascript: [
      "function calculateSum(arr) { return arr.reduce((a, b) => a + b, 0); }",
      "const fetchData = async () => { const res = await fetch(url); return res.json(); };",
      "const users = data.filter(u => u.active).map(u => u.name);",
      "const config = { timeout: 5000, retries: 3, debug: true };",
      "function debounce(fn, delay) { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }; }",
    ],
    typescript: [
      "interface User { id: string; name: string; email: string; }",
      "type Result<T> = { success: true; data: T } | { success: false; error: string };",
      "const processData = (items: Item[]): Processed[] => items.map(transform);",
      "function fetchUser<T extends BaseUser>(id: T['id']): Promise<User> { return db.find(id); }",
      "enum Status { Pending, Processing, Completed, Failed }",
    ],
    python: [
      "def process_data(items): return [transform(x) for x in items if x.active]",
      "class DataProcessor: def __init__(self, config): self.config = config",
      "result = await asyncio.gather(*[fetch(url) for url in urls])",
      "from dataclasses import dataclass @dataclass class User: name: str; email: str",
      "try: risky_operation() except Exception as e: log(e); raise",
    ],
    rust: [
      "fn process<T>(items: Vec<T>) -> Vec<T> where T: Clone { items.iter().cloned().collect() }",
      "let result = data.map(|x| transform(x)).filter(|x| x.is_valid());",
      "impl Service { pub async fn fetch(&self, id: Id) -> Result<Response, Error> { ... } }",
      "struct Config { timeout: u64, retries: u32, debug: bool }",
      "match result { Ok(v) => handle(v), Err(e) => log_error(e) }",
    ],
    go: [
      "func processItems(items []Item) []Result { for _, item := range items { results = append(results, transform(item)) } return }",
      "type Service struct { db *sql.DB }",
      "err := json.Unmarshal(data, &result); if err != nil { return err }",
      "wg := &sync.WaitGroup{} for _, task := range tasks { wg.Add(1); go worker(task, wg) }",
      "defer rows.Close() for rows.Next() { var item Item; rows.Scan(&item.ID, &item.Name) }",
    ],
  };

  const langSnippets = snippets[language] || snippets.javascript;
  return getRandomElement(langSnippets);
}

function generateFeedback(roastMode: "honest" | "sarcastic"): string {
  const templates = ROAST_TEMPLATES[roastMode];
  const template = getRandomElement(templates);

  return template
    .replace("{line}", String(faker.number.int({ min: 1, max: 100 })))
    .replace("{name}", faker.lorem.word())
    .replace(
      "{resource}",
      faker.helpers.arrayElement([
        "connection",
        "stream",
        "handler",
        "listener",
      ]),
    )
    .replace(
      "{expected}",
      faker.helpers.arrayElement(["string", "number", "boolean", "object"]),
    )
    .replace(
      "{actual}",
      faker.helpers.arrayElement(["undefined", "null", "NaN", "Infinity"]),
    );
}

async function seed() {
  console.log("🌱 Starting seed...");

  const client = await pool.connect();

  try {
    console.log("Clearing existing data...");
    await client.query("DELETE FROM submissions");
    await client.query("DELETE FROM leaderboard");

    console.log("Inserting 100 submissions...");

    for (let i = 0; i < 100; i++) {
      const language = getRandomElement(LANGUAGES);
      const roastMode: "honest" | "sarcastic" =
        Math.random() > 0.3 ? "honest" : "sarcastic";
      const score = faker.number.int({ min: 1, max: 10 });
      const code = generateCodeSnippet(language);
      const feedback = generateFeedback(roastMode);

      await client.query(
        `INSERT INTO submissions (id, code, language, score, feedback, roast_mode, created_at)
         VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6)`,
        [
          code,
          language,
          score,
          feedback,
          roastMode,
          faker.date.recent({ days: 30 }).toISOString(),
        ],
      );
    }

    console.log("Calculating leaderboard...");

    const leaderboardResult = await client.query(`
      INSERT INTO leaderboard (id, language, total_submissions, average_score, best_score, worst_score, created_at, updated_at)
      SELECT 
        gen_random_uuid(),
        language,
        COUNT(*) as total_submissions,
        AVG(score)::real as average_score,
        MAX(score) as best_score,
        MIN(score) as worst_score,
        NOW() as created_at,
        NOW() as updated_at
      FROM submissions
      GROUP BY language
    `);

    console.log("✅ Seed completed!");
    console.log(`   - 100 submissions inserted`);
    console.log(
      `   - ${leaderboardResult.rowCount} leaderboard entries created`,
    );
  } catch (error) {
    console.error("❌ Seed failed:", error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
