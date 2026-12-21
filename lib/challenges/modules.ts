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
import * as biology_001_base_countGenerator from "../../challenges/biology/001-base-count/generator";
import * as biology_001_base_countSolver from "../../challenges/biology/001-base-count/reference-solution";
import * as biology_002_reverse_complementGenerator from "../../challenges/biology/002-reverse-complement/generator";
import * as biology_002_reverse_complementSolver from "../../challenges/biology/002-reverse-complement/reference-solution";
import * as biology_003_restriction_sitesGenerator from "../../challenges/biology/003-restriction-sites/generator";
import * as biology_003_restriction_sitesSolver from "../../challenges/biology/003-restriction-sites/reference-solution";
import * as biology_004_mutation_scanGenerator from "../../challenges/biology/004-mutation-scan/generator";
import * as biology_004_mutation_scanSolver from "../../challenges/biology/004-mutation-scan/reference-solution";
import * as biology_005_expression_heatmapGenerator from "../../challenges/biology/005-expression-heatmap/generator";
import * as biology_005_expression_heatmapSolver from "../../challenges/biology/005-expression-heatmap/reference-solution";
import * as biology_006_gc_in_the_giant_genomeGenerator from "../../challenges/biology/006-gc-in-the-giant-genome/generator";
import * as biology_006_gc_in_the_giant_genomeSolver from "../../challenges/biology/006-gc-in-the-giant-genome/reference-solution";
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
import * as cars_007_plate_check_iiGenerator from "../../challenges/cars/007-plate-check-ii/generator";
import * as cars_007_plate_check_iiSolver from "../../challenges/cars/007-plate-check-ii/reference-solution";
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
import * as finance_001_account_totalGenerator from "../../challenges/finance/001-account-total/generator";
import * as finance_001_account_totalSolver from "../../challenges/finance/001-account-total/reference-solution";
import * as finance_002_currency_converterGenerator from "../../challenges/finance/002-currency-converter/generator";
import * as finance_002_currency_converterSolver from "../../challenges/finance/002-currency-converter/reference-solution";
import * as finance_003_overdraft_feesGenerator from "../../challenges/finance/003-overdraft-fees/generator";
import * as finance_003_overdraft_feesSolver from "../../challenges/finance/003-overdraft-fees/reference-solution";
import * as finance_004_golden_crossGenerator from "../../challenges/finance/004-golden-cross/generator";
import * as finance_004_golden_crossSolver from "../../challenges/finance/004-golden-cross/reference-solution";
import * as finance_005_portfolio_gridGenerator from "../../challenges/finance/005-portfolio-grid/generator";
import * as finance_005_portfolio_gridSolver from "../../challenges/finance/005-portfolio-grid/reference-solution";
import * as finance_006_total_payrollGenerator from "../../challenges/finance/006-total-payroll/generator";
import * as finance_006_total_payrollSolver from "../../challenges/finance/006-total-payroll/reference-solution";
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
import * as gaming_001_loot_valueGenerator from "../../challenges/gaming/001-loot-value/generator";
import * as gaming_001_loot_valueSolver from "../../challenges/gaming/001-loot-value/reference-solution";
import * as gaming_002_health_barGenerator from "../../challenges/gaming/002-health-bar/generator";
import * as gaming_002_health_barSolver from "../../challenges/gaming/002-health-bar/reference-solution";
import * as gaming_003_leaderboardGenerator from "../../challenges/gaming/003-leaderboard/generator";
import * as gaming_003_leaderboardSolver from "../../challenges/gaming/003-leaderboard/reference-solution";
import * as gaming_004_inventory_slotsGenerator from "../../challenges/gaming/004-inventory-slots/generator";
import * as gaming_004_inventory_slotsSolver from "../../challenges/gaming/004-inventory-slots/reference-solution";
import * as gaming_005_treasure_runGenerator from "../../challenges/gaming/005-treasure-run/generator";
import * as gaming_005_treasure_runSolver from "../../challenges/gaming/005-treasure-run/reference-solution";
import * as gaming_006_level_upGenerator from "../../challenges/gaming/006-level-up/generator";
import * as gaming_006_level_upSolver from "../../challenges/gaming/006-level-up/reference-solution";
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
import * as mobility_007_platforms_neededGenerator from "../../challenges/mobility/007-platforms-needed/generator";
import * as mobility_007_platforms_neededSolver from "../../challenges/mobility/007-platforms-needed/reference-solution";
import * as mobility_008_gate_assignmentGenerator from "../../challenges/mobility/008-gate-assignment/generator";
import * as mobility_008_gate_assignmentSolver from "../../challenges/mobility/008-gate-assignment/reference-solution";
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
import * as space_001_brightest_starGenerator from "../../challenges/space/001-brightest-star/generator";
import * as space_001_brightest_starSolver from "../../challenges/space/001-brightest-star/reference-solution";
import * as space_002_longest_silenceGenerator from "../../challenges/space/002-longest-silence/generator";
import * as space_002_longest_silenceSolver from "../../challenges/space/002-longest-silence/reference-solution";
import * as space_003_observation_scheduleGenerator from "../../challenges/space/003-observation-schedule/generator";
import * as space_003_observation_scheduleSolver from "../../challenges/space/003-observation-schedule/reference-solution";
import * as space_004_cargo_shuttleGenerator from "../../challenges/space/004-cargo-shuttle/generator";
import * as space_004_cargo_shuttleSolver from "../../challenges/space/004-cargo-shuttle/reference-solution";
import * as space_005_star_surveyGenerator from "../../challenges/space/005-star-survey/generator";
import * as space_005_star_surveySolver from "../../challenges/space/005-star-survey/reference-solution";
import * as space_006_meteor_showersGenerator from "../../challenges/space/006-meteor-showers/generator";
import * as space_006_meteor_showersSolver from "../../challenges/space/006-meteor-showers/reference-solution";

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
  "biology/001-base-count": {
    generator: biology_001_base_countGenerator,
    solver: biology_001_base_countSolver,
  },
  "biology/002-reverse-complement": {
    generator: biology_002_reverse_complementGenerator,
    solver: biology_002_reverse_complementSolver,
  },
  "biology/003-restriction-sites": {
    generator: biology_003_restriction_sitesGenerator,
    solver: biology_003_restriction_sitesSolver,
  },
  "biology/004-mutation-scan": {
    generator: biology_004_mutation_scanGenerator,
    solver: biology_004_mutation_scanSolver,
  },
  "biology/005-expression-heatmap": {
    generator: biology_005_expression_heatmapGenerator,
    solver: biology_005_expression_heatmapSolver,
  },
  "biology/006-gc-in-the-giant-genome": {
    generator: biology_006_gc_in_the_giant_genomeGenerator,
    solver: biology_006_gc_in_the_giant_genomeSolver,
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
  "cars/007-plate-check-ii": {
    generator: cars_007_plate_check_iiGenerator,
    solver: cars_007_plate_check_iiSolver,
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
  "finance/001-account-total": {
    generator: finance_001_account_totalGenerator,
    solver: finance_001_account_totalSolver,
  },
  "finance/002-currency-converter": {
    generator: finance_002_currency_converterGenerator,
    solver: finance_002_currency_converterSolver,
  },
  "finance/003-overdraft-fees": {
    generator: finance_003_overdraft_feesGenerator,
    solver: finance_003_overdraft_feesSolver,
  },
  "finance/004-golden-cross": {
    generator: finance_004_golden_crossGenerator,
    solver: finance_004_golden_crossSolver,
  },
  "finance/005-portfolio-grid": {
    generator: finance_005_portfolio_gridGenerator,
    solver: finance_005_portfolio_gridSolver,
  },
  "finance/006-total-payroll": {
    generator: finance_006_total_payrollGenerator,
    solver: finance_006_total_payrollSolver,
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
  "gaming/001-loot-value": {
    generator: gaming_001_loot_valueGenerator,
    solver: gaming_001_loot_valueSolver,
  },
  "gaming/002-health-bar": {
    generator: gaming_002_health_barGenerator,
    solver: gaming_002_health_barSolver,
  },
  "gaming/003-leaderboard": {
    generator: gaming_003_leaderboardGenerator,
    solver: gaming_003_leaderboardSolver,
  },
  "gaming/004-inventory-slots": {
    generator: gaming_004_inventory_slotsGenerator,
    solver: gaming_004_inventory_slotsSolver,
  },
  "gaming/005-treasure-run": {
    generator: gaming_005_treasure_runGenerator,
    solver: gaming_005_treasure_runSolver,
  },
  "gaming/006-level-up": {
    generator: gaming_006_level_upGenerator,
    solver: gaming_006_level_upSolver,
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
  "mobility/007-platforms-needed": {
    generator: mobility_007_platforms_neededGenerator,
    solver: mobility_007_platforms_neededSolver,
  },
  "mobility/008-gate-assignment": {
    generator: mobility_008_gate_assignmentGenerator,
    solver: mobility_008_gate_assignmentSolver,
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
  "space/001-brightest-star": {
    generator: space_001_brightest_starGenerator,
    solver: space_001_brightest_starSolver,
  },
  "space/002-longest-silence": {
    generator: space_002_longest_silenceGenerator,
    solver: space_002_longest_silenceSolver,
  },
  "space/003-observation-schedule": {
    generator: space_003_observation_scheduleGenerator,
    solver: space_003_observation_scheduleSolver,
  },
  "space/004-cargo-shuttle": {
    generator: space_004_cargo_shuttleGenerator,
    solver: space_004_cargo_shuttleSolver,
  },
  "space/005-star-survey": {
    generator: space_005_star_surveyGenerator,
    solver: space_005_star_surveySolver,
  },
  "space/006-meteor-showers": {
    generator: space_006_meteor_showersGenerator,
    solver: space_006_meteor_showersSolver,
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
