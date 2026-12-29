// Golden Mimic: a treasure monster added to every regular solo expedition,
// one variant per stage tier. Settlement Base/Job EXP scales with the
// monster's exp value; in-run gem EXP and HP/damage are wave-normalized by
// the engine, so speed is what makes it feel like a treasure mob.
// Disable with ?nomod=golden-poring.
const tiers = [
  {
    id: "golden_poring_t1", level: 8, hp: 300, speed: 110, damage: 5, exp: 150,
    source: "poring", extra: { id: 2504, rate: 2000 },
    stages: ["prontera", "sewer", "sunken"],
  },
  {
    id: "golden_poring_t2", level: 30, hp: 2500, speed: 120, damage: 15, exp: 800,
    source: "sohee", extra: { id: 2504, rate: 2000 },
    stages: ["byalan", "payon", "payon_cave", "prt_castle"],
  },
  {
    id: "golden_poring_t3", level: 52, hp: 8000, speed: 130, damage: 35, exp: 2000,
    source: "skel_soldier", extra: { id: 2504, rate: 2000 },
    stages: ["geffen", "goblin_camp", "goblin_throne", "pyramid", "orc_village", "labyrinth", "glast_heim"],
  },
  {
    id: "golden_poring_t4", level: 80, hp: 25000, speed: 140, damage: 70, exp: 5000,
    source: "punk", extra: { id: 2504, rate: 2000 },
    stages: ["geffen_dungeon", "clock_tower", "biolab_b1", "gl_knt01", "gl_prison1", "in_sphinx5", "tur_dun01", "ice_dun03"],
  },
];

export const goldenPoring = {
  id: "golden-poring",
  apiVersion: 1,
  monsters: tiers.map(({ id, level, hp, speed, damage, exp }) => ({
    id, sprite: "mimic", name: "Golden Mimic", level, hp, speed, damage, exp, radius: 20,
  })),
  translations: { "zh-TW": { "Golden Mimic": "黃金寶箱怪" } },
  gearSources: Object.fromEntries(tiers.map(tier => [tier.id, tier.source])),
  gearExtras: Object.fromEntries(tiers.map(tier => [tier.id, [tier.extra]])),
  soloWaves: tiers.flatMap(tier => tier.stages.map(stage => ({ stage, wave: 0, monster: tier.id }))),
};
