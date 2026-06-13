#!/usr/bin/env node
import fs from "fs/promises";
import path from "path";

const argv = process.argv.slice(2);
if (argv.length === 0) {
  console.error("Usage: node ./scripts/create-entity.mjs <entity-name>");
  process.exit(1);
}

const rawName = argv[0];
const nameKebab = rawName.replace(/\s+/g, "-").toLowerCase();
const namePascal = rawName
  .split(/[-_\s]+/)
  .map(s => s.charAt(0).toUpperCase() + s.slice(1))
  .join("");

const root = process.cwd();

const files = [];

function ensureDir(filePath) {
  return fs.mkdir(path.dirname(filePath), { recursive: true });
}

const typesPath = path.join(root, "types", `${nameKebab}.d.ts`);
const repoPath = path.join(root, "repositories", `${nameKebab}.repository.ts`);
const composablePath = path.join(root, "app", "composables", `use${namePascal}.ts`);
const pagePath = path.join(root, "pages", `${nameKebab}.vue`);
const printoutPath = path.join(root, "printouts", `${nameKebab}.ts`);

const typesIndexPath = path.join(root, "types", "index.d.ts");
const printoutsTypesPath = path.join(root, "types", "printouts.d.ts");

const typesContent = `// Auto-generated types for ${rawName}
export interface ${namePascal}DTO {
  id?: number;
  name?: string;
}

export interface ${namePascal} {
  id: number;
  name: string;
}
`;

const repoContent = `import { useBaseRepository } from "~/repositories/base.repository";
import type { ${namePascal}DTO } from "~/types";

export const use${namePascal}Repository = () => {
  const repo = useBaseRepository();

  const list = <T = ${namePascal}DTO[]>(params?: Record<string, unknown>) => repo.get<T>("/${nameKebab}", params as any);
  const getById = <T = ${namePascal}DTO>(id: number) => repo.get<T>(\`/${nameKebab}/\${id}\`);
  const create = <T = unknown>(payload?: unknown) => repo.post<T>(\`/${nameKebab}\`, payload);
  const update = <T = unknown>(id: number, payload?: unknown) => repo.put<T>(\`/${nameKebab}/\${id}\`, payload);
  const remove = <T = unknown>(id: number) => repo.del<T>(\`/${nameKebab}/\${id}\`);

  return { list, getById, create, update, remove };
};

export default use${namePascal}Repository;
`;

const composableContent = `import { ref } from "vue";
import type { ${namePascal}, ${namePascal}DTO } from "~/types";
import { use${namePascal}Repository } from "~/repositories/${nameKebab}.repository";
import useErrorHandler from "~/app/composables/useErrorHandler";

export const use${namePascal} = () => {
  const items = ref<${namePascal}[]>([]);
  const error = ref(null as any);
  const repo = use${namePascal}Repository();
  const { silentError } = useErrorHandler();

  const fetch = async () => {
    try {
      const res = await repo.list<${namePascal}DTO[]>();
      items.value = (res || []) as unknown as ${namePascal}[];
    } catch (e) {
      error.value = silentError(e);
    }
  };

  const onPrint = async () => {
    // Import and call printout generator if needed
    const { createPdfToDataUrl, printDoc } = await import("@cdglib/js-pdfmake");
    const { generate${namePascal}Report } = await import("~/printouts/${nameKebab}");
    const doc = generate${namePascal}Report({ title: "Report", items: items.value });
    const pdf = await createPdfToDataUrl(doc);
    printDoc(pdf);
  };

  return { items, error, fetch, onPrint };
};

export default use${namePascal};
`;

const pageContent = `<template>
  <div>
    <h1>${namePascal} Page</h1>
    <!-- TODO: Implement UI using Vuetify components -->
  </div>
</template>

<script setup lang="ts">
// Page is template-only per project rules — keep logic in composables
import { use${namePascal} } from "~/app/composables/use${namePascal}";
const { items, fetch } = await use${namePascal}();
fetch();
</script>
`;

const printoutContent = `import type { TDocumentDefinitions } from "pdfmake/interfaces";
import type { ${namePascal} } from "~/types";

export const generate${namePascal}Report = (data: { title: string; items: ${namePascal}[] }): TDocumentDefinitions => {
  return {
    content: [
      { text: data.title, style: "header" },
      ...data.items.map(i => ({ text: \`\${i.id} - \${i.name}\` }))
    ]
  };
};

export default generate${namePascal}Report;
`;

const printoutTypeSnippet = `
export interface ${namePascal}ReportItem { id: number; name: string }
export interface ${namePascal}ReportData { title: string; items: ${namePascal}ReportItem[] }
`;

async function writeIfNotExists(p, content) {
  try {
    await fs.access(p);
    console.log(`exists: ${p}`);
  }
  catch {
    await ensureDir(p);
    await fs.writeFile(p, content, "utf8");
    console.log(`created: ${p}`);
    files.push(p);
  }
}

async function appendUnique(filePath, marker, snippet) {
  try {
    const txt = await fs.readFile(filePath, "utf8");
    if (!txt.includes(marker)) {
      await fs.appendFile(filePath, `\n${snippet}\n`);
      console.log(`appended to: ${filePath}`);
      files.push(filePath);
    }
    else {
      console.log(`marker already present in: ${filePath}`);
    }
  }
  catch (err) {
    console.warn(`Could not append to ${filePath}: ${err.message}`);
  }
}

(async () => {
  await writeIfNotExists(typesPath, typesContent);
  await writeIfNotExists(repoPath, repoContent);
  await writeIfNotExists(composablePath, composableContent);
  await writeIfNotExists(pagePath, pageContent);
  await writeIfNotExists(printoutPath, printoutContent);

  // add export to types/index.d.ts
  await appendUnique(typesIndexPath, `export * from "./${nameKebab}";`, `export * from "./${nameKebab}";`);

  // append printout types if file exists
  await appendUnique(printoutsTypesPath, `${namePascal}ReportData`, printoutTypeSnippet);

  console.log("\nScaffold complete. Files created/updated:");
  files.forEach(f => console.log(` - ${f}`));
})();
