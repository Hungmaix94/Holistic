import fs from "fs/promises";
import path from "path";
import { execSync } from "child_process";

const ASSETS_DIR = path.join(process.cwd(), "assets");
const OUTPUT_DIR = path.join(process.cwd(), "components/assets");
const TEMP_DIR = path.join(process.cwd(), "temp_svgs_to_tsx");

function toPascalCase(str) {
  return str
    .replace(/[^\w\s-]/g, " ")
    .replace(/[\s_-]+/g, " ")
    .trim()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
}

function getSuffix(dirName) {
  let pascal = toPascalCase(dirName);
  // Simple singularization: remove trailing 's' if it exists
  if (pascal.toLowerCase().endsWith('s') && pascal.length > 1) {
    pascal = pascal.slice(0, -1);
  }
  return pascal;
}

async function getSvgFiles(dir) {
  let files = [];
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        files = files.concat(await getSvgFiles(fullPath));
      } else if (entry.name.endsWith(".svg")) {
        files.push(fullPath);
      }
    }
  } catch (e) {
    // Ignore if dir does not exist
  }
  return files;
}

async function generateIndexFiles(dir) {
  let hasTsx = false;
  let exportsList = [];
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    // Sort entries to make exports deterministic
    entries.sort((a, b) => a.name.localeCompare(b.name));
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await generateIndexFiles(fullPath);
        // We can also export the subdirectories if they have an index.ts
        try {
          const subIndex = await fs.stat(path.join(fullPath, "index.ts"));
          if (subIndex.isFile()) {
            exportsList.push(`export * from './${entry.name}';`);
            hasTsx = true;
          }
        } catch (e) {
          // No index.ts in subdirectory
        }
      } else if (entry.name.endsWith(".tsx") && entry.name !== "index.tsx" && entry.name !== "index.ts") {
        hasTsx = true;
        const name = path.basename(entry.name, ".tsx");
        exportsList.push(`export { default as ${name} } from './${name}';`);
      }
    }
    
    if (hasTsx && exportsList.length > 0) {
      // Remove duplicate exports if any
      exportsList = [...new Set(exportsList)];
      await fs.writeFile(path.join(dir, "index.ts"), exportsList.join("\n") + "\n");
    }
  } catch (e) {
    console.error(`Error generating index for ${dir}:`, e);
  }
}

async function main() {
  let topLevelDirs = [];
  try {
    const entries = await fs.readdir(ASSETS_DIR, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        topLevelDirs.push(entry.name);
      }
    }
  } catch (e) {
    console.log(`No assets directory found at ${ASSETS_DIR}`);
    return;
  }

  if (topLevelDirs.length === 0) {
    console.log(`No category directories found in ${ASSETS_DIR}`);
    return;
  }

  await fs.rm(TEMP_DIR, { recursive: true, force: true }).catch(() => {});
  await fs.mkdir(TEMP_DIR, { recursive: true });
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const usedNames = new Set();
  let totalSvgs = 0;
  const metaList = [];

  for (const categoryDir of topLevelDirs) {
    const categoryPath = path.join(ASSETS_DIR, categoryDir);
    const suffix = getSuffix(categoryDir);
    const svgFiles = await getSvgFiles(categoryPath);

    if (svgFiles.length === 0) continue;
    totalSvgs += svgFiles.length;

    for (const filePath of svgFiles) {
      const relativePath = path.relative(categoryPath, filePath);
      const relativeDir = path.dirname(relativePath);
      
      let rawName = path.basename(filePath, ".svg");
      let baseName = toPascalCase(rawName);
      
      if (!baseName.toLowerCase().endsWith(suffix.toLowerCase())) {
        baseName += suffix;
      }

      if (/^\d/.test(baseName)) {
        baseName = suffix + "_" + baseName;
      }

      let finalName = baseName;
      let counter = 1;
      const destDirSubPath = relativeDir === '.' ? categoryDir : path.join(categoryDir, relativeDir);
      let uniqueKey = `${destDirSubPath}/${finalName}`;
      
      while (usedNames.has(uniqueKey)) {
        counter++;
        finalName = `${baseName}${counter}`;
        uniqueKey = `${destDirSubPath}/${finalName}`;
      }
      usedNames.add(uniqueKey);

      const destDir = path.join(TEMP_DIR, destDirSubPath);
      await fs.mkdir(destDir, { recursive: true });
      const tempPath = path.join(destDir, `${finalName}.svg`);

      let svgContent = await fs.readFile(filePath, "utf8");

      const colorCounts = new Map();
      const extractColors = (regexStr) => {
        const regex = new RegExp(regexStr, "gi");
        let match;
        while ((match = regex.exec(svgContent)) !== null) {
          const color = match[1].trim();
          const lowerColor = color.toLowerCase();
          if (["none", "#none"].includes(lowerColor)) {
            continue;
          }
          if (lowerColor.startsWith("url(")) {
            continue;
          }
          if (!colorCounts.has(lowerColor)) {
            colorCounts.set(lowerColor, { original: color, count: 0 });
          }
          colorCounts.get(lowerColor).count += 1;
        }
      };

      extractColors('fill="([^"]+)"');
      extractColors('stroke="([^"]+)"');
      extractColors('stop-color="([^"]+)"');

      const sortedColors = [...colorCounts.entries()].sort(
        (a, b) => b[1].count - a[1].count,
      );

      const colorVarMap = new Map();
      sortedColors.forEach(([lowerColor, data], index) => {
        colorVarMap.set(
          lowerColor,
          `var(--icon-color-${index + 1}, ${data.original})`,
        );
      });

      metaList.push({
        name: finalName,
        group: categoryDir,
        colorsCount: sortedColors.length
      });

      const replaceColors = (regexStr, attrName) => {
        const regex = new RegExp(regexStr, "gi");
        svgContent = svgContent.replace(regex, (match, val) => {
          const lowerColor = val.trim().toLowerCase();
          if (colorVarMap.has(lowerColor)) {
            return `${attrName}="${colorVarMap.get(lowerColor)}"`;
          }
          return match;
        });
      };

      replaceColors('fill="([^"]+)"', "fill");
      replaceColors('stroke="([^"]+)"', "stroke");
      replaceColors('stop-color="([^"]+)"', "stop-color");

      await fs.writeFile(tempPath, svgContent, "utf8");
    }
  }

  if (totalSvgs === 0) {
    console.log(`No SVG files found in subdirectories of ${ASSETS_DIR}`);
    return;
  }

  console.log(`Running @svgr/cli to generate components from ${TEMP_DIR} to ${OUTPUT_DIR}...`);
  try {
    execSync(
      `npx -y @svgr/cli "${TEMP_DIR}" --out-dir "${OUTPUT_DIR}" --typescript --icon --no-prettier`,
      { stdio: "inherit" }
    );
  } catch (e) {
    console.error("SVGR CLI failed:", e);
    return;
  }

  console.log("Generating index.ts files...");
  await generateIndexFiles(OUTPUT_DIR);

  console.log("Generating meta.ts...");
  
  // Read existing meta.json if exists to support incremental updates
  const metaJsonPath = path.join(OUTPUT_DIR, 'meta.json');
  let allMeta = [];
  try {
    const existingMeta = await fs.readFile(metaJsonPath, 'utf8');
    allMeta = JSON.parse(existingMeta);
  } catch (e) {
    // Doesn't exist yet
  }

  // Merge new metaList into allMeta
  metaList.forEach(newMeta => {
    const existingIndex = allMeta.findIndex(m => m.name === newMeta.name && m.group === newMeta.group);
    if (existingIndex >= 0) {
      allMeta[existingIndex] = newMeta;
    } else {
      allMeta.push(newMeta);
    }
  });

  // Save merged meta to meta.json
  await fs.writeFile(metaJsonPath, JSON.stringify(allMeta, null, 2));

  // Generate meta.ts from allMeta
  const imports = [];
  const metaEntries = [];
  const byCategory = {};
  allMeta.forEach(m => {
    if (!byCategory[m.group]) byCategory[m.group] = [];
    byCategory[m.group].push(m);
  });
  
  for (const [group, items] of Object.entries(byCategory)) {
    const names = items.map(i => i.name).join(', ');
    imports.push(`import { ${names} } from './${group}';`);
    items.forEach(m => {
      metaEntries.push(`  { name: '${m.name}', component: ${m.name}, group: '${m.group}', colorsCount: ${m.colorsCount} }`);
    });
  }
  
  const metaContent = `${imports.join('\n')}\n\nexport const ASSET_META = [\n${metaEntries.join(',\n')}\n];\n`;
  await fs.writeFile(path.join(OUTPUT_DIR, 'meta.ts'), metaContent);

  // Append meta export to root index.ts
  const rootIndex = path.join(OUTPUT_DIR, 'index.ts');
  try {
    let indexContent = await fs.readFile(rootIndex, 'utf8');
    if (!indexContent.includes("export * from './meta'")) {
      await fs.writeFile(rootIndex, indexContent.trim() + "\nexport * from './meta';\n");
    }
  } catch(e) {}

  console.log("Formatting generated files with Prettier...");
  try {
    execSync(`npx prettier --write "${OUTPUT_DIR}/**/*.{ts,tsx}"`, { stdio: "inherit" });
  } catch (e) {
    console.warn("Prettier formatting failed or not installed, skipping formatting.");
  }

  await fs.rm(TEMP_DIR, { recursive: true, force: true });

  console.log(`Successfully converted ${totalSvgs} SVGs to TSX components in ${OUTPUT_DIR}.`);
}

main().catch(console.error);
