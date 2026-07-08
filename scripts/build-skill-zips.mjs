import { existsSync, mkdirSync, readdirSync, statSync, createWriteStream } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ZipArchive } from "archiver";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");
const skillsSourceDir = join(rootDir, "skills-source");
const outputDir = join(rootDir, "public", "downloads");

function zipSkill(slug) {
  const skillDir = join(skillsSourceDir, slug);
  const skillMdPath = join(skillDir, "SKILL.md");

  if (!existsSync(skillMdPath)) {
    throw new Error(`Missing SKILL.md for "${slug}" at ${skillMdPath}`);
  }

  const outputPath = join(outputDir, `${slug}.zip`);

  return new Promise((resolve, reject) => {
    const output = createWriteStream(outputPath);
    const archive = new ZipArchive({ zlib: { level: 9 } });

    output.on("close", () => resolve({ slug, bytes: archive.pointer() }));
    archive.on("error", reject);
    archive.on("warning", (err) => {
      if (err.code !== "ENOENT") reject(err);
    });

    archive.pipe(output);
    archive.directory(skillDir, false);
    archive.finalize();
  });
}

async function main() {
  if (!existsSync(skillsSourceDir)) {
    throw new Error(`skills-source directory not found at ${skillsSourceDir}`);
  }

  mkdirSync(outputDir, { recursive: true });

  const slugs = readdirSync(skillsSourceDir).filter((name) =>
    statSync(join(skillsSourceDir, name)).isDirectory()
  );

  if (slugs.length === 0) {
    throw new Error(`No skill directories found in ${skillsSourceDir}`);
  }

  console.log(`Building ${slugs.length} skill zip(s)...`);

  const results = [];
  for (const slug of slugs) {
    const result = await zipSkill(slug);
    results.push(result);
    console.log(`  ${result.slug}.zip — ${result.bytes} bytes`);
  }

  console.log(`Done. ${results.length} zip(s) written to ${outputDir}`);
}

main().catch((err) => {
  console.error("build-skill-zips failed:", err.message);
  process.exit(1);
});
