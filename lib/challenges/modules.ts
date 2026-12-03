import type { DeterministicRng } from "@/lib/rng";

import type { GeneratedChallengeInput } from "./types";
import * as ai_001_spam_filterGenerator from "../../challenges/ai/001-spam-filter/generator";
import * as ai_001_spam_filterSolver from "../../challenges/ai/001-spam-filter/reference-solution";
import * as ai_002_best_epochGenerator from "../../challenges/ai/002-best-epoch/generator";
import * as ai_002_best_epochSolver from "../../challenges/ai/002-best-epoch/reference-solution";
import * as ai_003_early_stoppingGenerator from "../../challenges/ai/003-early-stopping/generator";
import * as ai_003_early_stoppingSolver from "../../challenges/ai/003-early-stopping/reference-solution";
import * as ai_004_rare_wordsGenerator from "../../challenges/ai/004-rare-words/generator";
import * as ai_004_rare_wordsSolver from "../../challenges/ai/004-rare-words/reference-solution";
import * as ai_005_convolutionGenerator from "../../challenges/ai/005-convolution/generator";
import * as ai_005_convolutionSolver from "../../challenges/ai/005-convolution/reference-solution";
import * as basketball_001_shot_chartGenerator from "../../challenges/basketball/001-shot-chart/generator";
import * as basketball_001_shot_chartSolver from "../../challenges/basketball/001-shot-chart/reference-solution";
import * as basketball_002_double_digit_reboundsGenerator from "../../challenges/basketball/002-double-digit-rebounds/generator";
import * as basketball_002_double_digit_reboundsSolver from "../../challenges/basketball/002-double-digit-rebounds/reference-solution";
import * as basketball_003_biggest_leadGenerator from "../../challenges/basketball/003-biggest-lead/generator";
import * as basketball_003_biggest_leadSolver from "../../challenges/basketball/003-biggest-lead/reference-solution";
import * as basketball_004_scoring_runGenerator from "../../challenges/basketball/004-scoring-run/generator";
import * as basketball_004_scoring_runSolver from "../../challenges/basketball/004-scoring-run/reference-solution";
import * as basketball_005_box_scoreGenerator from "../../challenges/basketball/005-box-score/generator";
import * as basketball_005_box_scoreSolver from "../../challenges/basketball/005-box-score/reference-solution";
import * as cars_001_speed_checkGenerator from "../../challenges/cars/001-speed-check/generator";
import * as cars_001_speed_checkSolver from "../../challenges/cars/001-speed-check/reference-solution";
import * as cars_002_number_platesGenerator from "../../challenges/cars/002-number-plates/generator";
import * as cars_002_number_platesSolver from "../../challenges/cars/002-number-plates/reference-solution";
import * as cars_003_fuel_stopsGenerator from "../../challenges/cars/003-fuel-stops/generator";
import * as cars_003_fuel_stopsSolver from "../../challenges/cars/003-fuel-stops/reference-solution";
import * as cars_004_popular_colourGenerator from "../../challenges/cars/004-popular-colour/generator";
import * as cars_004_popular_colourSolver from "../../challenges/cars/004-popular-colour/reference-solution";
import * as cars_005_van_parkingGenerator from "../../challenges/cars/005-van-parking/generator";
import * as cars_005_van_parkingSolver from "../../challenges/cars/005-van-parking/reference-solution";
import * as cyber_001_access_deniedGenerator from "../../challenges/cyber/001-access-denied/generator";
import * as cyber_001_access_deniedSolver from "../../challenges/cyber/001-access-denied/reference-solution";
import * as cyber_002_caesar_cipherGenerator from "../../challenges/cyber/002-caesar-cipher/generator";
import * as cyber_002_caesar_cipherSolver from "../../challenges/cyber/002-caesar-cipher/reference-solution";
import * as cyber_003_brute_force_alertGenerator from "../../challenges/cyber/003-brute-force-alert/generator";
import * as cyber_003_brute_force_alertSolver from "../../challenges/cyber/003-brute-force-alert/reference-solution";
import * as cyber_004_password_policyGenerator from "../../challenges/cyber/004-password-policy/generator";
import * as cyber_004_password_policySolver from "../../challenges/cyber/004-password-policy/reference-solution";
import * as cyber_005_corrupted_cellGenerator from "../../challenges/cyber/005-corrupted-cell/generator";
import * as cyber_005_corrupted_cellSolver from "../../challenges/cyber/005-corrupted-cell/reference-solution";
import * as f1_001_fastest_lapGenerator from "../../challenges/f1/001-fastest-lap/generator";
import * as f1_001_fastest_lapSolver from "../../challenges/f1/001-fastest-lap/reference-solution";
import * as f1_002_championship_pointsGenerator from "../../challenges/f1/002-championship-points/generator";
import * as f1_002_championship_pointsSolver from "../../challenges/f1/002-championship-points/reference-solution";
import * as f1_003_personal_bestsGenerator from "../../challenges/f1/003-personal-bests/generator";
import * as f1_003_personal_bestsSolver from "../../challenges/f1/003-personal-bests/reference-solution";
import * as f1_004_fastest_stintGenerator from "../../challenges/f1/004-fastest-stint/generator";
import * as f1_004_fastest_stintSolver from "../../challenges/f1/004-fastest-stint/reference-solution";
import * as f1_005_lap_leadersGenerator from "../../challenges/f1/005-lap-leaders/generator";
import * as f1_005_lap_leadersSolver from "../../challenges/f1/005-lap-leaders/reference-solution";
import * as football_001_league_pointsGenerator from "../../challenges/football/001-league-points/generator";
import * as football_001_league_pointsSolver from "../../challenges/football/001-league-points/reference-solution";
import * as football_002_goal_differenceGenerator from "../../challenges/football/002-goal-difference/generator";
import * as football_002_goal_differenceSolver from "../../challenges/football/002-goal-difference/reference-solution";
import * as football_003_unbeaten_runGenerator from "../../challenges/football/003-unbeaten-run/generator";
import * as football_003_unbeaten_runSolver from "../../challenges/football/003-unbeaten-run/reference-solution";
import * as football_004_league_tableGenerator from "../../challenges/football/004-league-table/generator";
import * as football_004_league_tableSolver from "../../challenges/football/004-league-table/reference-solution";
import * as football_005_head_to_headGenerator from "../../challenges/football/005-head-to-head/generator";
import * as football_005_head_to_headSolver from "../../challenges/football/005-head-to-head/reference-solution";
import * as medicine_001_heart_rateGenerator from "../../challenges/medicine/001-heart-rate/generator";
import * as medicine_001_heart_rateSolver from "../../challenges/medicine/001-heart-rate/reference-solution";
import * as medicine_002_fever_readingsGenerator from "../../challenges/medicine/002-fever-readings/generator";
import * as medicine_002_fever_readingsSolver from "../../challenges/medicine/002-fever-readings/reference-solution";
import * as medicine_003_blood_donorsGenerator from "../../challenges/medicine/003-blood-donors/generator";
import * as medicine_003_blood_donorsSolver from "../../challenges/medicine/003-blood-donors/reference-solution";
import * as medicine_004_codonsGenerator from "../../challenges/medicine/004-codons/generator";
import * as medicine_004_codonsSolver from "../../challenges/medicine/004-codons/reference-solution";
import * as medicine_005_scan_hot_spotsGenerator from "../../challenges/medicine/005-scan-hot-spots/generator";
import * as medicine_005_scan_hot_spotsSolver from "../../challenges/medicine/005-scan-hot-spots/reference-solution";
import * as mobility_001_bus_stopsGenerator from "../../challenges/mobility/001-bus-stops/generator";
import * as mobility_001_bus_stopsSolver from "../../challenges/mobility/001-bus-stops/reference-solution";
import * as mobility_002_busiest_stopGenerator from "../../challenges/mobility/002-busiest-stop/generator";
import * as mobility_002_busiest_stopSolver from "../../challenges/mobility/002-busiest-stop/reference-solution";
import * as mobility_003_peak_loadGenerator from "../../challenges/mobility/003-peak-load/generator";
import * as mobility_003_peak_loadSolver from "../../challenges/mobility/003-peak-load/reference-solution";
import * as mobility_004_green_waveGenerator from "../../challenges/mobility/004-green-wave/generator";
import * as mobility_004_green_waveSolver from "../../challenges/mobility/004-green-wave/reference-solution";
import * as mobility_005_busiest_blockGenerator from "../../challenges/mobility/005-busiest-block/generator";
import * as mobility_005_busiest_blockSolver from "../../challenges/mobility/005-busiest-block/reference-solution";
import * as music_001_playlist_lengthGenerator from "../../challenges/music/001-playlist-length/generator";
import * as music_001_playlist_lengthSolver from "../../challenges/music/001-playlist-length/reference-solution";
import * as music_002_clippingGenerator from "../../challenges/music/002-clipping/generator";
import * as music_002_clippingSolver from "../../challenges/music/002-clipping/reference-solution";
import * as music_003_transposeGenerator from "../../challenges/music/003-transpose/generator";
import * as music_003_transposeSolver from "../../challenges/music/003-transpose/reference-solution";
import * as music_004_shuffle_repeatsGenerator from "../../challenges/music/004-shuffle-repeats/generator";
import * as music_004_shuffle_repeatsSolver from "../../challenges/music/004-shuffle-repeats/reference-solution";
import * as music_005_piano_rollGenerator from "../../challenges/music/005-piano-roll/generator";
import * as music_005_piano_rollSolver from "../../challenges/music/005-piano-roll/reference-solution";

type ChallengeModules = {
  generator: { generate(rng: DeterministicRng): GeneratedChallengeInput };
  solver: { solve(value: unknown): string };
};

/**
 * Generated by `pnpm run challenges:manifest`. Do not edit by hand.
 */
const challengeModules: Record<string, ChallengeModules> = {
  "ai/001-spam-filter": {
    generator: ai_001_spam_filterGenerator,
    solver: ai_001_spam_filterSolver,
  },
  "ai/002-best-epoch": {
    generator: ai_002_best_epochGenerator,
    solver: ai_002_best_epochSolver,
  },
  "ai/003-early-stopping": {
    generator: ai_003_early_stoppingGenerator,
    solver: ai_003_early_stoppingSolver,
  },
  "ai/004-rare-words": {
    generator: ai_004_rare_wordsGenerator,
    solver: ai_004_rare_wordsSolver,
  },
  "ai/005-convolution": {
    generator: ai_005_convolutionGenerator,
    solver: ai_005_convolutionSolver,
  },
  "basketball/001-shot-chart": {
    generator: basketball_001_shot_chartGenerator,
    solver: basketball_001_shot_chartSolver,
  },
  "basketball/002-double-digit-rebounds": {
    generator: basketball_002_double_digit_reboundsGenerator,
    solver: basketball_002_double_digit_reboundsSolver,
  },
  "basketball/003-biggest-lead": {
    generator: basketball_003_biggest_leadGenerator,
    solver: basketball_003_biggest_leadSolver,
  },
  "basketball/004-scoring-run": {
    generator: basketball_004_scoring_runGenerator,
    solver: basketball_004_scoring_runSolver,
  },
  "basketball/005-box-score": {
    generator: basketball_005_box_scoreGenerator,
    solver: basketball_005_box_scoreSolver,
  },
  "cars/001-speed-check": {
    generator: cars_001_speed_checkGenerator,
    solver: cars_001_speed_checkSolver,
  },
  "cars/002-number-plates": {
    generator: cars_002_number_platesGenerator,
    solver: cars_002_number_platesSolver,
  },
  "cars/003-fuel-stops": {
    generator: cars_003_fuel_stopsGenerator,
    solver: cars_003_fuel_stopsSolver,
  },
  "cars/004-popular-colour": {
    generator: cars_004_popular_colourGenerator,
    solver: cars_004_popular_colourSolver,
  },
  "cars/005-van-parking": {
    generator: cars_005_van_parkingGenerator,
    solver: cars_005_van_parkingSolver,
  },
  "cyber/001-access-denied": {
    generator: cyber_001_access_deniedGenerator,
    solver: cyber_001_access_deniedSolver,
  },
  "cyber/002-caesar-cipher": {
    generator: cyber_002_caesar_cipherGenerator,
    solver: cyber_002_caesar_cipherSolver,
  },
  "cyber/003-brute-force-alert": {
    generator: cyber_003_brute_force_alertGenerator,
    solver: cyber_003_brute_force_alertSolver,
  },
  "cyber/004-password-policy": {
    generator: cyber_004_password_policyGenerator,
    solver: cyber_004_password_policySolver,
  },
  "cyber/005-corrupted-cell": {
    generator: cyber_005_corrupted_cellGenerator,
    solver: cyber_005_corrupted_cellSolver,
  },
  "f1/001-fastest-lap": {
    generator: f1_001_fastest_lapGenerator,
    solver: f1_001_fastest_lapSolver,
  },
  "f1/002-championship-points": {
    generator: f1_002_championship_pointsGenerator,
    solver: f1_002_championship_pointsSolver,
  },
  "f1/003-personal-bests": {
    generator: f1_003_personal_bestsGenerator,
    solver: f1_003_personal_bestsSolver,
  },
  "f1/004-fastest-stint": {
    generator: f1_004_fastest_stintGenerator,
    solver: f1_004_fastest_stintSolver,
  },
  "f1/005-lap-leaders": {
    generator: f1_005_lap_leadersGenerator,
    solver: f1_005_lap_leadersSolver,
  },
  "football/001-league-points": {
    generator: football_001_league_pointsGenerator,
    solver: football_001_league_pointsSolver,
  },
  "football/002-goal-difference": {
    generator: football_002_goal_differenceGenerator,
    solver: football_002_goal_differenceSolver,
  },
  "football/003-unbeaten-run": {
    generator: football_003_unbeaten_runGenerator,
    solver: football_003_unbeaten_runSolver,
  },
  "football/004-league-table": {
    generator: football_004_league_tableGenerator,
    solver: football_004_league_tableSolver,
  },
  "football/005-head-to-head": {
    generator: football_005_head_to_headGenerator,
    solver: football_005_head_to_headSolver,
  },
  "medicine/001-heart-rate": {
    generator: medicine_001_heart_rateGenerator,
    solver: medicine_001_heart_rateSolver,
  },
  "medicine/002-fever-readings": {
    generator: medicine_002_fever_readingsGenerator,
    solver: medicine_002_fever_readingsSolver,
  },
  "medicine/003-blood-donors": {
    generator: medicine_003_blood_donorsGenerator,
    solver: medicine_003_blood_donorsSolver,
  },
  "medicine/004-codons": {
    generator: medicine_004_codonsGenerator,
    solver: medicine_004_codonsSolver,
  },
  "medicine/005-scan-hot-spots": {
    generator: medicine_005_scan_hot_spotsGenerator,
    solver: medicine_005_scan_hot_spotsSolver,
  },
  "mobility/001-bus-stops": {
    generator: mobility_001_bus_stopsGenerator,
    solver: mobility_001_bus_stopsSolver,
  },
  "mobility/002-busiest-stop": {
    generator: mobility_002_busiest_stopGenerator,
    solver: mobility_002_busiest_stopSolver,
  },
  "mobility/003-peak-load": {
    generator: mobility_003_peak_loadGenerator,
    solver: mobility_003_peak_loadSolver,
  },
  "mobility/004-green-wave": {
    generator: mobility_004_green_waveGenerator,
    solver: mobility_004_green_waveSolver,
  },
  "mobility/005-busiest-block": {
    generator: mobility_005_busiest_blockGenerator,
    solver: mobility_005_busiest_blockSolver,
  },
  "music/001-playlist-length": {
    generator: music_001_playlist_lengthGenerator,
    solver: music_001_playlist_lengthSolver,
  },
  "music/002-clipping": {
    generator: music_002_clippingGenerator,
    solver: music_002_clippingSolver,
  },
  "music/003-transpose": {
    generator: music_003_transposeGenerator,
    solver: music_003_transposeSolver,
  },
  "music/004-shuffle-repeats": {
    generator: music_004_shuffle_repeatsGenerator,
    solver: music_004_shuffle_repeatsSolver,
  },
  "music/005-piano-roll": {
    generator: music_005_piano_rollGenerator,
    solver: music_005_piano_rollSolver,
  },
};

export function getChallengeModules(
  relativeDirectory: string,
): ChallengeModules {
  const modules = challengeModules[relativeDirectory];
  if (!modules)
    throw new Error(
      `Challenge ${relativeDirectory} is missing from lib/challenges/modules.ts. Run "pnpm run challenges:manifest".`,
    );
  return modules;
}
