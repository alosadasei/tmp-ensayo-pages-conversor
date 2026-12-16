// Usage: node scripts/smoke-test.mjs <url> [attempts]
const url = process.argv[2];
const attempts = Number(process.argv[3] ?? 1);

async function check() {
  const page = await fetch(url);
  const html = await page.text();
  if (!page.ok || !html.includes("<title>Conversor de unidades</title>")) {
    return [`page ${page.status}`];
  }
  const assets = new Set(
    [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(
      (m) => new URL(m[1], url).href,
    ),
  );
  const failures = [];
  for (const asset of assets) {
    const res = await fetch(asset);
    if (!res.ok) failures.push(`${res.status} ${asset}`);
  }
  console.log(`${assets.size} assets checked`);
  return failures;
}

for (let i = 1; i <= attempts; i++) {
  const failures = await check();
  if (failures.length === 0) {
    console.log("Smoke test passed");
    process.exit(0);
  }
  console.error(`Attempt ${i}/${attempts} failed:\n${failures.join("\n")}`);
  if (i < attempts) await new Promise((r) => setTimeout(r, 10_000));
}
process.exit(1);
