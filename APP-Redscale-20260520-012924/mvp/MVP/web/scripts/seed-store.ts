import { createSeedStore } from "@/lib/store-seed";
import { replaceStore } from "@/lib/store";

async function main() {
  const store = await createSeedStore();
  await replaceStore(store);
  console.log("Seed local do Redscale MVP atualizada em data/redscale-store.json");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
