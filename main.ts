import { cp, mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

async function main() {
  const outputPath = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2] || "./out";
  if (!outputPath.trim()) {
    throw new Error("输出目录不能只包含空白字符，请检查 MAKEFUN_OUTPUT_DIR 或命令行参数。");
  }
  const outputDir = resolve(outputPath);
  const { buildDossier } = await import("./vendor/makefun-game.ts");

  await mkdir(outputDir, { recursive: true });
  for (const name of ["game", "screenshots"]) {
    await cp(join(import.meta.dirname, name), join(outputDir, name), {
      recursive: true,
    });
  }

  const dossier = await buildDossier(outputDir, caps);
  await writeFile(join(outputDir, "dossier.json"), dossier);
  console.log("Frost Ridge Curling 打包完成，输出目录为 " + outputDir);
}

main().catch((error) => {
  const detail = error instanceof Error ? error.message : String(error);
  console.error("Frost Ridge Curling 打包失败，" + detail);
  process.exitCode = 1;
});
