// Keyframes ported from the app's lib/components/movement/move_library.dart.
import { add, kArm, kLeg, kShoulderAt, polar, pose, sub, type Pose, type Pt } from './figure.ts';
import type { Region } from './tracks.ts';

const hipFor = (shoulder: Pt, torso: number) => sub(shoulder, polar(torso, kShoulderAt));

// Bar work
const barHigh: Pt = [0, -3.8];
const deadHang = () =>
	pose({ hip: [0, -1.8], torso: -90, hand: barHigh, foot: [0.06, -0.24], elbow: [0.3, 1] });
const pullTop = () =>
	pose({ hip: hipFor([-0.02, -3.43], -86), torso: -86, hand: barHigh, foot: [0.12, -0.98], elbow: [0.3, 1] });
const chestToBar = () =>
	pose({ hip: hipFor([-0.16, -3.9], -65), torso: -65, hand: barHigh, foot: [-0.32, -1.5], elbow: [-0.3, 1] });
const muTransition = () =>
	pose({ hip: hipFor([0.35, -4.15], -50), torso: -50, hand: barHigh, foot: [-0.2, -1.88], elbow: [-1, -0.6] });
const muLockout = () =>
	pose({ hip: hipFor([0.12, -4.83], -78), torso: -78, hand: barHigh, foot: [0.25, -2.42], elbow: [-1, 0] });

// Planche family
function planche(shoulder: Pt, torso: number, foot: Pt, opts: { footFar?: Pt; knee?: Pt } = {}) {
	return pose({
		hip: hipFor(shoulder, torso),
		torso,
		hand: [0, 0],
		elbow: [-1, 0],
		foot,
		footFar: opts.footFar,
		knee: opts.knee ?? [0, 1]
	});
}

// Same shape as the app's planche_lean, moved so the hands stay planted at the
// origin while the body travels through the rest of the progression.
const plancheLean = () => {
	const deg = 22;
	const foot: Pt = [-1.9, 0];
	return pose({
		hip: add(foot, polar(-deg, kLeg)),
		torso: -deg,
		hand: [0, 0],
		foot,
		elbow: [-1, 0]
	});
};

// Levers
const leverBar: Pt = [0, -3.6];
const tuckFoot: Pt = [-0.21, 0.31];
const tuckKnee: Pt = [1, 0.3];

function frontLever(armDeg: number, foot: Pt, footFar?: Pt, knee: Pt = [1, 0], kneeFar?: Pt) {
	const torso = -180;
	const body = (o: Pt) => add(polar(torso, o[0]), polar(torso + 90, o[1]));
	const shoulder = sub(leverBar, polar(-armDeg, kArm));
	const hip = hipFor(shoulder, torso);
	return pose({
		hip,
		torso,
		hand: leverBar,
		elbow: [0, 1],
		foot: add(hip, body(foot)),
		footFar: footFar ? add(hip, body(footFar)) : undefined,
		knee: body(knee),
		kneeFar: kneeFar ? body(kneeFar) : undefined
	});
}

const straight = polar(180, kLeg);

// Handstand and press
const handstand = () =>
	pose({ hip: [0.2, -2], torso: 90, hand: [0.2, 0], elbow: [-1, 0], foot: [0.2, -3.58], knee: [-1, 0] });
const pressTuckPlanche = () => planche([0.3, -1.005], -8, [-0.35, -0.3], { knee: [1, 0.6] });
const pressTuckInverted = () => {
	const hip = hipFor([0.2, -1.03], 78);
	return pose({
		hip,
		torso: 78,
		hand: [0, 0],
		elbow: [-1, 0],
		foot: add(hip, [0.8, -0.78]),
		knee: [1, 1]
	});
};

export interface Stage {
	label: string;
	pose: Pose;
}

export interface Callout {
	region: Region;
	label: string;
	dx: number;
	dy: number;
}

export interface HeroSkill {
	id: string;
	track: string;
	name: string;
	stages: Stage[];
	/** 'floor' stands on the mirror floor, 'bar' hangs from a rig. */
	prop: 'floor' | 'bar';
	bar?: Pt;
	callouts: Callout[];
}

export const heroSkills: HeroSkill[] = [
	{
		id: 'planche',
		track: 'planche',
		name: 'Planche',
		prop: 'floor',
		stages: [
			{ label: 'Planche Lean', pose: plancheLean() },
			{ label: 'Tuck Planche', pose: planche([0.3, -1.005], -8, [-0.35, -0.3], { knee: [1, 0.6] }) },
			{ label: 'Advanced Tuck Planche', pose: planche([0.38, -0.98], 0, [-1.35, -0.25], { knee: [0.3, 1] }) },
			{
				label: 'Straddle Planche',
				pose: planche([0.42, -0.96], -2, add(hipFor([0.42, -0.96], -2), polar(182, kLeg)), {
					footFar: add(hipFor([0.42, -0.96], -2), polar(172, kLeg * 0.97))
				})
			},
			{ label: 'Full Planche', pose: planche([0.48, -0.93], 0, add(hipFor([0.48, -0.93], 0), polar(180, kLeg))) }
		],
		callouts: [
			{ region: 'anteriorDelts', label: 'Front delts', dx: 70, dy: -110 },
			{ region: 'elbows', label: 'Elbows', dx: 170, dy: 6 },
			{ region: 'wrists', label: 'Wrists', dx: 110, dy: 66 }
		]
	},
	{
		id: 'front-lever',
		track: 'front_lever',
		name: 'Front Lever',
		prop: 'bar',
		bar: leverBar,
		stages: [
			{ label: 'Tuck Front Lever', pose: frontLever(70, tuckFoot, undefined, tuckKnee) },
			{ label: 'Advanced Tuck Front Lever', pose: frontLever(62, [-0.78, 0.8], undefined, [0.3, 1]) },
			{ label: 'One-Leg Front Lever', pose: frontLever(58, straight, tuckFoot, [1, 0], tuckKnee) },
			{ label: 'Straddle Front Lever', pose: frontLever(55, straight, polar(172, kLeg * 0.97)) },
			{ label: 'Full Front Lever', pose: frontLever(52, straight) }
		],
		callouts: [
			{ region: 'shoulders', label: 'Shoulders', dx: -110, dy: -86 },
			{ region: 'bicepsTendon', label: 'Biceps tendon', dx: 170, dy: -30 },
			{ region: 'lowerBack', label: 'Lower back', dx: 70, dy: 96 }
		]
	},
	{
		id: 'muscle-up',
		track: 'muscle_up',
		name: 'Muscle-Up',
		prop: 'bar',
		bar: barHigh,
		stages: [
			{ label: 'Dead hang', pose: deadHang() },
			{ label: 'Chest to bar', pose: chestToBar() },
			{ label: 'Transition', pose: muTransition() },
			{ label: 'Lockout', pose: muLockout() }
		],
		callouts: [
			{ region: 'elbows', label: 'Elbows', dx: -130, dy: 30 },
			{ region: 'shoulders', label: 'Shoulders', dx: 130, dy: -40 },
			{ region: 'wrists', label: 'Wrists', dx: 130, dy: 44 }
		]
	},
	{
		id: 'handstand',
		track: 'handstand',
		name: 'Handstand',
		prop: 'floor',
		stages: [
			{ label: 'Tuck Planche', pose: pressTuckPlanche() },
			{ label: 'Tuck Press', pose: pressTuckInverted() },
			{ label: 'Handstand', pose: handstand() }
		],
		callouts: [
			{ region: 'wrists', label: 'Wrists', dx: 130, dy: 30 },
			{ region: 'shoulders', label: 'Shoulders', dx: 150, dy: -30 },
			{ region: 'core', label: 'Core', dx: -130, dy: -30 }
		]
	}
];

export interface Move {
	name: string;
	frames: Pose[];
	floor: boolean;
	rig?: 'bar' | 'dip' | 'box';
	anchor?: Pt;
}

const dipBar: Pt = [0, -1.9];
const dipTop = (torso: number) =>
	pose({ hip: hipFor([-0.12, -2.94], torso), torso, hand: dipBar, foot: [-0.5, -0.56], knee: [1, 0.3] });
const dipBottom = () =>
	pose({
		hip: hipFor([0.15, -2.15], -58),
		torso: -58,
		hand: dipBar,
		elbow: [-1, -0.4],
		foot: [-0.85, -0.25],
		knee: [1, 0.3]
	});

const pistolTop = () => {
	const hip: Pt = [0, -1.55];
	const shoulder = add(hip, polar(-88, kShoulderAt));
	return pose({
		hip,
		torso: -88,
		hand: add(shoulder, [0.08, 1.02]),
		foot: [0.12, 0],
		footFar: [0.55, -0.45]
	});
};
const pistolBottom = () => {
	const hip: Pt = [-0.3, -0.38];
	return pose({
		hip,
		torso: -55,
		hand: add(add(hip, polar(-55, kShoulderAt)), [1, 0.1]),
		elbow: [0, 1],
		foot: [0.12, 0],
		knee: [1, -0.5],
		footFar: add(hip, polar(-5, kLeg))
	});
};

const pike = () => [
	pose({ hip: [-0.6, -1.53], torso: 30, hand: [0.25, 0], foot: [-1, 0], elbow: [-1, -0.3] }),
	pose({ hip: [-0.45, -1.45], torso: 55, hand: [0.25, 0], foot: [-1, 0], elbow: [-1, -0.3] })
];

/** Live demo tiles, each a real exercise from the app's catalog. */
export const demoMoves: Move[] = [
	{ name: 'Pull-up', frames: [deadHang(), pullTop()], floor: false, rig: 'bar', anchor: barHigh },
	{ name: 'Parallel Bar Dip', frames: [dipTop(-82), dipBottom()], floor: true, rig: 'dip', anchor: dipBar },
	{ name: 'Pistol Squat', frames: [pistolTop(), pistolBottom()], floor: true },
	{ name: 'Pike Push-up', frames: pike(), floor: true }
];

const inclinePlank = (deg: number, elbow: Pt) =>
	pose({ hip: polar(-deg, kLeg), torso: -deg, hand: [1.725, -0.8], foot: [0, 0], elbow });

/** One move for each level, in order: Beginner to Elite. */
export const levelMoves: Move[] = [
	{
		name: 'Incline Push-up',
		frames: [inclinePlank(47, [-0.4, -1]), inclinePlank(28.3, [-0.3, -1])],
		floor: true,
		rig: 'box',
		anchor: [1.725, -0.8]
	},
	{ name: 'Pull-up', frames: [deadHang(), pullTop()], floor: false, rig: 'bar', anchor: barHigh },
	{
		name: 'Muscle-Up',
		frames: [deadHang(), chestToBar(), muTransition(), muLockout()],
		floor: false,
		rig: 'bar',
		anchor: barHigh
	},
	{
		name: 'Straddle to Full Planche',
		frames: [heroSkills[0].stages[3].pose, heroSkills[0].stages[4].pose],
		floor: true
	}
];
