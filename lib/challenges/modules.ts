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
import * as ai_006_shardingGenerator from "../../challenges/ai/006-sharding/generator";
import * as ai_006_shardingSolver from "../../challenges/ai/006-sharding/reference-solution";
import * as basketball_001_shot_chartGenerator from "../../challenges/basketball/001-shot-chart/generator";
import * as basketball_001_shot_chartSolver from "../../challenges/basketball/001-shot-chart/reference-solution";
import * as basketball_002_double_doublesGenerator from "../../challenges/basketball/002-double-doubles/generator";
import * as basketball_002_double_doublesSolver from "../../challenges/basketball/002-double-doubles/reference-solution";
import * as basketball_003_holding_the_leadGenerator from "../../challenges/basketball/003-holding-the-lead/generator";
import * as basketball_003_holding_the_leadSolver from "../../challenges/basketball/003-holding-the-lead/reference-solution";
import * as basketball_004_plus_minusGenerator from "../../challenges/basketball/004-plus-minus/generator";
import * as basketball_004_plus_minusSolver from "../../challenges/basketball/004-plus-minus/reference-solution";
import * as basketball_005_box_scoreGenerator from "../../challenges/basketball/005-box-score/generator";
import * as basketball_005_box_scoreSolver from "../../challenges/basketball/005-box-score/reference-solution";
import * as basketball_006_scoring_sequencesGenerator from "../../challenges/basketball/006-scoring-sequences/generator";
import * as basketball_006_scoring_sequencesSolver from "../../challenges/basketball/006-scoring-sequences/reference-solution";
import * as cars_001_speed_checkGenerator from "../../challenges/cars/001-speed-check/generator";
import * as cars_001_speed_checkSolver from "../../challenges/cars/001-speed-check/reference-solution";
import * as cars_002_plate_checkGenerator from "../../challenges/cars/002-plate-check/generator";
import * as cars_002_plate_checkSolver from "../../challenges/cars/002-plate-check/reference-solution";
import * as cars_003_fuel_stopsGenerator from "../../challenges/cars/003-fuel-stops/generator";
import * as cars_003_fuel_stopsSolver from "../../challenges/cars/003-fuel-stops/reference-solution";
import * as cars_004_parking_feesGenerator from "../../challenges/cars/004-parking-fees/generator";
import * as cars_004_parking_feesSolver from "../../challenges/cars/004-parking-fees/reference-solution";
import * as cars_005_van_parkingGenerator from "../../challenges/cars/005-van-parking/generator";
import * as cars_005_van_parkingSolver from "../../challenges/cars/005-van-parking/reference-solution";
import * as cars_006_faulty_odometerGenerator from "../../challenges/cars/006-faulty-odometer/generator";
import * as cars_006_faulty_odometerSolver from "../../challenges/cars/006-faulty-odometer/reference-solution";
import * as cyber_001_access_deniedGenerator from "../../challenges/cyber/001-access-denied/generator";
import * as cyber_001_access_deniedSolver from "../../challenges/cyber/001-access-denied/reference-solution";
import * as cyber_002_vigenere_cipherGenerator from "../../challenges/cyber/002-vigenere-cipher/generator";
import * as cyber_002_vigenere_cipherSolver from "../../challenges/cyber/002-vigenere-cipher/reference-solution";
import * as cyber_003_rate_limiterGenerator from "../../challenges/cyber/003-rate-limiter/generator";
import * as cyber_003_rate_limiterSolver from "../../challenges/cyber/003-rate-limiter/reference-solution";
import * as cyber_004_brute_force_alertGenerator from "../../challenges/cyber/004-brute-force-alert/generator";
import * as cyber_004_brute_force_alertSolver from "../../challenges/cyber/004-brute-force-alert/reference-solution";
import * as cyber_005_repair_the_byteGenerator from "../../challenges/cyber/005-repair-the-byte/generator";
import * as cyber_005_repair_the_byteSolver from "../../challenges/cyber/005-repair-the-byte/reference-solution";
import * as cyber_006_toy_rsaGenerator from "../../challenges/cyber/006-toy-rsa/generator";
import * as cyber_006_toy_rsaSolver from "../../challenges/cyber/006-toy-rsa/reference-solution";
import * as f1_001_fastest_lapGenerator from "../../challenges/f1/001-fastest-lap/generator";
import * as f1_001_fastest_lapSolver from "../../challenges/f1/001-fastest-lap/reference-solution";
import * as f1_002_championship_pointsGenerator from "../../challenges/f1/002-championship-points/generator";
import * as f1_002_championship_pointsSolver from "../../challenges/f1/002-championship-points/reference-solution";
import * as f1_003_purple_sectorsGenerator from "../../challenges/f1/003-purple-sectors/generator";
import * as f1_003_purple_sectorsSolver from "../../challenges/f1/003-purple-sectors/reference-solution";
import * as f1_004_fastest_stintGenerator from "../../challenges/f1/004-fastest-stint/generator";
import * as f1_004_fastest_stintSolver from "../../challenges/f1/004-fastest-stint/reference-solution";
import * as f1_005_race_leaderGenerator from "../../challenges/f1/005-race-leader/generator";
import * as f1_005_race_leaderSolver from "../../challenges/f1/005-race-leader/reference-solution";
import * as f1_006_endurance_raceGenerator from "../../challenges/f1/006-endurance-race/generator";
import * as f1_006_endurance_raceSolver from "../../challenges/f1/006-endurance-race/reference-solution";
import * as football_001_league_pointsGenerator from "../../challenges/football/001-league-points/generator";
import * as football_001_league_pointsSolver from "../../challenges/football/001-league-points/reference-solution";
import * as football_002_goal_differenceGenerator from "../../challenges/football/002-goal-difference/generator";
import * as football_002_goal_differenceSolver from "../../challenges/football/002-goal-difference/reference-solution";
import * as football_003_form_guideGenerator from "../../challenges/football/003-form-guide/generator";
import * as football_003_form_guideSolver from "../../challenges/football/003-form-guide/reference-solution";
import * as football_004_league_tableGenerator from "../../challenges/football/004-league-table/generator";
import * as football_004_league_tableSolver from "../../challenges/football/004-league-table/reference-solution";
import * as football_005_head_to_headGenerator from "../../challenges/football/005-head-to-head/generator";
import * as football_005_head_to_headSolver from "../../challenges/football/005-head-to-head/reference-solution";
import * as football_006_never_behindGenerator from "../../challenges/football/006-never-behind/generator";
import * as football_006_never_behindSolver from "../../challenges/football/006-never-behind/reference-solution";
import * as medicine_001_heart_rateGenerator from "../../challenges/medicine/001-heart-rate/generator";
import * as medicine_001_heart_rateSolver from "../../challenges/medicine/001-heart-rate/reference-solution";
import * as medicine_002_fever_episodesGenerator from "../../challenges/medicine/002-fever-episodes/generator";
import * as medicine_002_fever_episodesSolver from "../../challenges/medicine/002-fever-episodes/reference-solution";
import * as medicine_003_blood_bankGenerator from "../../challenges/medicine/003-blood-bank/generator";
import * as medicine_003_blood_bankSolver from "../../challenges/medicine/003-blood-bank/reference-solution";
import * as medicine_004_gene_readerGenerator from "../../challenges/medicine/004-gene-reader/generator";
import * as medicine_004_gene_readerSolver from "../../challenges/medicine/004-gene-reader/reference-solution";
import * as medicine_005_scan_analysisGenerator from "../../challenges/medicine/005-scan-analysis/generator";
import * as medicine_005_scan_analysisSolver from "../../challenges/medicine/005-scan-analysis/reference-solution";
import * as medicine_006_monitor_beepsGenerator from "../../challenges/medicine/006-monitor-beeps/generator";
import * as medicine_006_monitor_beepsSolver from "../../challenges/medicine/006-monitor-beeps/reference-solution";
import * as mobility_001_bus_stopsGenerator from "../../challenges/mobility/001-bus-stops/generator";
import * as mobility_001_bus_stopsSolver from "../../challenges/mobility/001-bus-stops/reference-solution";
import * as mobility_002_left_behindGenerator from "../../challenges/mobility/002-left-behind/generator";
import * as mobility_002_left_behindSolver from "../../challenges/mobility/002-left-behind/reference-solution";
import * as mobility_003_waiting_timeGenerator from "../../challenges/mobility/003-waiting-time/generator";
import * as mobility_003_waiting_timeSolver from "../../challenges/mobility/003-waiting-time/reference-solution";
import * as mobility_004_green_waveGenerator from "../../challenges/mobility/004-green-wave/generator";
import * as mobility_004_green_waveSolver from "../../challenges/mobility/004-green-wave/reference-solution";
import * as mobility_005_festival_blockGenerator from "../../challenges/mobility/005-festival-block/generator";
import * as mobility_005_festival_blockSolver from "../../challenges/mobility/005-festival-block/reference-solution";
import * as mobility_006_far_future_timetableGenerator from "../../challenges/mobility/006-far-future-timetable/generator";
import * as mobility_006_far_future_timetableSolver from "../../challenges/mobility/006-far-future-timetable/reference-solution";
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
import * as music_006_autoplayGenerator from "../../challenges/music/006-autoplay/generator";
import * as music_006_autoplaySolver from "../../challenges/music/006-autoplay/reference-solution";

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
  "ai/006-sharding": {
    generator: ai_006_shardingGenerator,
    solver: ai_006_shardingSolver,
  },
  "basketball/001-shot-chart": {
    generator: basketball_001_shot_chartGenerator,
    solver: basketball_001_shot_chartSolver,
  },
  "basketball/002-double-doubles": {
    generator: basketball_002_double_doublesGenerator,
    solver: basketball_002_double_doublesSolver,
  },
  "basketball/003-holding-the-lead": {
    generator: basketball_003_holding_the_leadGenerator,
    solver: basketball_003_holding_the_leadSolver,
  },
  "basketball/004-plus-minus": {
    generator: basketball_004_plus_minusGenerator,
    solver: basketball_004_plus_minusSolver,
  },
  "basketball/005-box-score": {
    generator: basketball_005_box_scoreGenerator,
    solver: basketball_005_box_scoreSolver,
  },
  "basketball/006-scoring-sequences": {
    generator: basketball_006_scoring_sequencesGenerator,
    solver: basketball_006_scoring_sequencesSolver,
  },
  "cars/001-speed-check": {
    generator: cars_001_speed_checkGenerator,
    solver: cars_001_speed_checkSolver,
  },
  "cars/002-plate-check": {
    generator: cars_002_plate_checkGenerator,
    solver: cars_002_plate_checkSolver,
  },
  "cars/003-fuel-stops": {
    generator: cars_003_fuel_stopsGenerator,
    solver: cars_003_fuel_stopsSolver,
  },
  "cars/004-parking-fees": {
    generator: cars_004_parking_feesGenerator,
    solver: cars_004_parking_feesSolver,
  },
  "cars/005-van-parking": {
    generator: cars_005_van_parkingGenerator,
    solver: cars_005_van_parkingSolver,
  },
  "cars/006-faulty-odometer": {
    generator: cars_006_faulty_odometerGenerator,
    solver: cars_006_faulty_odometerSolver,
  },
  "cyber/001-access-denied": {
    generator: cyber_001_access_deniedGenerator,
    solver: cyber_001_access_deniedSolver,
  },
  "cyber/002-vigenere-cipher": {
    generator: cyber_002_vigenere_cipherGenerator,
    solver: cyber_002_vigenere_cipherSolver,
  },
  "cyber/003-rate-limiter": {
    generator: cyber_003_rate_limiterGenerator,
    solver: cyber_003_rate_limiterSolver,
  },
  "cyber/004-brute-force-alert": {
    generator: cyber_004_brute_force_alertGenerator,
    solver: cyber_004_brute_force_alertSolver,
  },
  "cyber/005-repair-the-byte": {
    generator: cyber_005_repair_the_byteGenerator,
    solver: cyber_005_repair_the_byteSolver,
  },
  "cyber/006-toy-rsa": {
    generator: cyber_006_toy_rsaGenerator,
    solver: cyber_006_toy_rsaSolver,
  },
  "f1/001-fastest-lap": {
    generator: f1_001_fastest_lapGenerator,
    solver: f1_001_fastest_lapSolver,
  },
  "f1/002-championship-points": {
    generator: f1_002_championship_pointsGenerator,
    solver: f1_002_championship_pointsSolver,
  },
  "f1/003-purple-sectors": {
    generator: f1_003_purple_sectorsGenerator,
    solver: f1_003_purple_sectorsSolver,
  },
  "f1/004-fastest-stint": {
    generator: f1_004_fastest_stintGenerator,
    solver: f1_004_fastest_stintSolver,
  },
  "f1/005-race-leader": {
    generator: f1_005_race_leaderGenerator,
    solver: f1_005_race_leaderSolver,
  },
  "f1/006-endurance-race": {
    generator: f1_006_endurance_raceGenerator,
    solver: f1_006_endurance_raceSolver,
  },
  "football/001-league-points": {
    generator: football_001_league_pointsGenerator,
    solver: football_001_league_pointsSolver,
  },
  "football/002-goal-difference": {
    generator: football_002_goal_differenceGenerator,
    solver: football_002_goal_differenceSolver,
  },
  "football/003-form-guide": {
    generator: football_003_form_guideGenerator,
    solver: football_003_form_guideSolver,
  },
  "football/004-league-table": {
    generator: football_004_league_tableGenerator,
    solver: football_004_league_tableSolver,
  },
  "football/005-head-to-head": {
    generator: football_005_head_to_headGenerator,
    solver: football_005_head_to_headSolver,
  },
  "football/006-never-behind": {
    generator: football_006_never_behindGenerator,
    solver: football_006_never_behindSolver,
  },
  "medicine/001-heart-rate": {
    generator: medicine_001_heart_rateGenerator,
    solver: medicine_001_heart_rateSolver,
  },
  "medicine/002-fever-episodes": {
    generator: medicine_002_fever_episodesGenerator,
    solver: medicine_002_fever_episodesSolver,
  },
  "medicine/003-blood-bank": {
    generator: medicine_003_blood_bankGenerator,
    solver: medicine_003_blood_bankSolver,
  },
  "medicine/004-gene-reader": {
    generator: medicine_004_gene_readerGenerator,
    solver: medicine_004_gene_readerSolver,
  },
  "medicine/005-scan-analysis": {
    generator: medicine_005_scan_analysisGenerator,
    solver: medicine_005_scan_analysisSolver,
  },
  "medicine/006-monitor-beeps": {
    generator: medicine_006_monitor_beepsGenerator,
    solver: medicine_006_monitor_beepsSolver,
  },
  "mobility/001-bus-stops": {
    generator: mobility_001_bus_stopsGenerator,
    solver: mobility_001_bus_stopsSolver,
  },
  "mobility/002-left-behind": {
    generator: mobility_002_left_behindGenerator,
    solver: mobility_002_left_behindSolver,
  },
  "mobility/003-waiting-time": {
    generator: mobility_003_waiting_timeGenerator,
    solver: mobility_003_waiting_timeSolver,
  },
  "mobility/004-green-wave": {
    generator: mobility_004_green_waveGenerator,
    solver: mobility_004_green_waveSolver,
  },
  "mobility/005-festival-block": {
    generator: mobility_005_festival_blockGenerator,
    solver: mobility_005_festival_blockSolver,
  },
  "mobility/006-far-future-timetable": {
    generator: mobility_006_far_future_timetableGenerator,
    solver: mobility_006_far_future_timetableSolver,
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
  "music/006-autoplay": {
    generator: music_006_autoplayGenerator,
    solver: music_006_autoplaySolver,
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
