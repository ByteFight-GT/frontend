import { cp, mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const SOURCE_RULES_DIR = path.join(
  process.cwd(),
  "src/app/(default-nav)/compete/[competition]/rules_md",
);
const PUBLIC_RULES_DIR = path.join(process.cwd(), "public/compete-rules");

async function prepareCompetitionRules() {
  await mkdir(PUBLIC_RULES_DIR, { recursive: true });

  const entries = await readdir(SOURCE_RULES_DIR, { withFileTypes: true });
  const copiedFiles = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (!entry.name.startsWith("rules_") || !entry.name.endsWith(".md")) {
      continue;
    }

    const sourcePath = path.join(SOURCE_RULES_DIR, entry.name);
    const destinationPath = path.join(PUBLIC_RULES_DIR, entry.name);
    await cp(sourcePath, destinationPath);
    copiedFiles.push(entry.name);
  }

  if (copiedFiles.length === 0) {
    throw new Error(
      `No competition rules markdown files were found in ${SOURCE_RULES_DIR}`,
    );
  }

  console.log(
    `[prepare-competition-rules] copied ${copiedFiles.length} files to public/compete-rules`,
  );
}

prepareCompetitionRules().catch((error) => {
  console.error("[prepare-competition-rules] failed", error);
  process.exit(1);
});
