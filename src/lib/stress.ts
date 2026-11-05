// Port of the app's fatigue_analyzer.dart and skill_slot_rules.dart, so the
// checker on this page gives the same answers as the app.
import type { Region, Track } from './tracks.ts';

export const regionLabels: Record<Region, string> = {
	wrists: 'Wrists',
	elbows: 'Elbows',
	bicepsTendon: 'Biceps tendon',
	anteriorDelts: 'Anterior delts',
	shoulders: 'Shoulder girdle',
	lowerBack: 'Lower back',
	knees: 'Knees',
	core: 'Core'
};

export const regions = Object.keys(regionLabels) as Region[];

export const maxActiveSkills = 3;
export const recommendedActiveSkills = 2;
export const maxStaticSkills = 2;

/** A skill "heavily stresses" a region at this level or above. */
const heavy = 2;
/** Combined load on one region at which the app warns. */
export const overloadThreshold = 7;
/** Highest possible load: three skills, each rated 3. */
export const maxLoad = 9;

export type Severity = 'caution' | 'high';

export interface Warning {
	severity: Severity;
	title: string;
	message: string;
}

function joinRegions(list: Region[]): string {
	const names = list.map((r) => regionLabels[r].toLowerCase());
	if (names.length <= 1) return names.join('');
	return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

export function analyze(selected: Track[]) {
	const load = {} as Record<Region, number>;
	for (const r of regions) load[r] = 0;
	for (const t of selected) {
		for (const [region, v] of Object.entries(t.stress)) load[region as Region] += v;
	}

	const warnings: Warning[] = [];

	for (let i = 0; i < selected.length; i++) {
		for (let j = i + 1; j < selected.length; j++) {
			const a = selected[i];
			const b = selected[j];
			const shared = regions.filter((r) => (a.stress[r] ?? 0) >= heavy && (b.stress[r] ?? 0) >= heavy);
			if (shared.length === 0) continue;
			const severe = shared.some((r) => a.stress[r] === 3 && b.stress[r] === 3);
			warnings.push({
				severity: severe ? 'high' : 'caution',
				title: `${a.name} + ${b.name} overlap`,
				message: `Both heavily stress your ${joinRegions(shared)}. ${
					severe
						? 'Train them on separate days and cap total weekly sets.'
						: 'Keep an eye on joint soreness and avoid training both to failure.'
				}`
			});
		}
	}

	for (const r of regions) {
		if (load[r] >= overloadThreshold) {
			warnings.push({
				severity: 'high',
				title: `${regionLabels[r]} overload`,
				message: `Combined load on your ${regionLabels[r].toLowerCase()} is very high (${load[r]}). This combination is a common path to overuse injury.`
			});
		}
	}

	const straightArm = selected.filter((t) => t.straightArm);
	if (straightArm.length >= 2) {
		warnings.push({
			severity: 'caution',
			title: 'Multiple straight-arm skills',
			message: `${straightArm.map((t) => t.name).join(' and ')} are both straight-arm skills. Connective tissue recovers slowly, so allow 48 h between sessions and stop at any biceps-tendon pain.`
		});
	}

	warnings.sort((a, b) => (a.severity === b.severity ? 0 : a.severity === 'high' ? -1 : 1));
	return { load, warnings };
}

/** Returns why a skill can't be added, or null if it can. */
export function slotDenial(selected: Track[], candidate: Track): string | null {
	if (selected.length >= maxActiveSkills) {
		return `All ${maxActiveSkills} skill slots are used. Training more skills at once spreads recovery too thin and stalls progress. Remove one first.`;
	}
	if (
		candidate.category === 'statics' &&
		selected.filter((t) => t.category === 'statics').length >= maxStaticSkills
	) {
		return `You already have ${maxStaticSkills} advanced static holds active. A third would overload your nervous system and connective tissue. Pick a bent-arm or core skill instead.`;
	}
	return null;
}
