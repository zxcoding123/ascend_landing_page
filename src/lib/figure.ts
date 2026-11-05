// Port of the app's lib/components/movement/figure.dart. Same body proportions
// and two-bone IK, so the figures here move like the ones in the app.
// World units: torso = 1, floor at y = 0, y grows downward.

export type Pt = [number, number];

export const kThigh = 0.8;
export const kShin = 0.78;
export const kLeg = kThigh + kShin;
export const kUpperArm = 0.55;
export const kForearm = 0.5;
export const kArm = kUpperArm + kForearm;
export const kShoulderAt = 0.95;
const headRadius = 0.17;

export interface Pose {
	hip: Pt;
	torso: number;
	hand: Pt;
	handFar: Pt;
	foot: Pt;
	footFar: Pt;
	elbow: Pt;
	elbowFar: Pt;
	knee: Pt;
	kneeFar: Pt;
}

export interface PoseInput {
	hip: Pt;
	torso: number;
	hand: Pt;
	handFar?: Pt;
	foot: Pt;
	footFar?: Pt;
	elbow?: Pt;
	elbowFar?: Pt;
	knee?: Pt;
	kneeFar?: Pt;
}

export function pose(p: PoseInput): Pose {
	const elbow = p.elbow ?? [-1, 0];
	const knee = p.knee ?? [1, 0];
	return {
		hip: p.hip,
		torso: p.torso,
		hand: p.hand,
		handFar: p.handFar ?? p.hand,
		foot: p.foot,
		footFar: p.footFar ?? p.foot,
		elbow,
		elbowFar: p.elbowFar ?? elbow,
		knee,
		kneeFar: p.kneeFar ?? knee
	};
}

export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Unit vector at deg degrees in screen space (0 = right, 90 = down). */
export function polar(deg: number, len = 1): Pt {
	const r = (deg * Math.PI) / 180;
	return [Math.cos(r) * len, Math.sin(r) * len];
}

export function lerpPose(a: Pose, b: Pose, t: number): Pose {
	return {
		hip: mix(a.hip, b.hip, t),
		torso: a.torso + (b.torso - a.torso) * t,
		hand: mix(a.hand, b.hand, t),
		handFar: mix(a.handFar, b.handFar, t),
		foot: mix(a.foot, b.foot, t),
		footFar: mix(a.footFar, b.footFar, t),
		elbow: mix(a.elbow, b.elbow, t),
		elbowFar: mix(a.elbowFar, b.elbowFar, t),
		knee: mix(a.knee, b.knee, t),
		kneeFar: mix(a.kneeFar, b.kneeFar, t)
	};
}

function ik(a: Pt, target: Pt, l1: number, l2: number, hint: Pt): [Pt, Pt] {
	let v = sub(target, a);
	let dist = Math.hypot(v[0], v[1]);
	if (dist < 1e-6) {
		v = hint;
		dist = Math.hypot(v[0], v[1]);
	}
	const dir: Pt = [v[0] / dist, v[1] / dist];
	const d = Math.min(Math.max(dist, Math.abs(l1 - l2) + 1e-3), l1 + l2 - 1e-4);
	const cosA = Math.min(1, Math.max(-1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)));
	const alpha = Math.acos(cosA);
	const base = Math.atan2(dir[1], dir[0]);
	const mid = (s: number): Pt => [
		a[0] + Math.cos(base + s * alpha) * l1,
		a[1] + Math.sin(base + s * alpha) * l1
	];
	const score = (m: Pt) => (m[0] - a[0]) * hint[0] + (m[1] - a[1]) * hint[1];
	const m1 = mid(1);
	const m2 = mid(-1);
	return [score(m1) >= score(m2) ? m1 : m2, [a[0] + dir[0] * d, a[1] + dir[1] * d]];
}

export interface Skeleton {
	hip: Pt;
	neck: Pt;
	head: Pt;
	shoulder: Pt;
	elbowN: Pt;
	handN: Pt;
	elbowF: Pt;
	handF: Pt;
	kneeN: Pt;
	footN: Pt;
	kneeF: Pt;
	footF: Pt;
}

export function solve(p: Pose): Skeleton {
	const dir = polar(p.torso);
	const shoulder = add(p.hip, polar(p.torso, kShoulderAt));
	const neck = add(p.hip, dir);
	const [elbowN, handN] = ik(shoulder, p.hand, kUpperArm, kForearm, p.elbow);
	const [elbowF, handF] = ik(shoulder, p.handFar, kUpperArm, kForearm, p.elbowFar);
	const [kneeN, footN] = ik(p.hip, p.foot, kThigh, kShin, p.knee);
	const [kneeF, footF] = ik(p.hip, p.footFar, kThigh, kShin, p.kneeFar);
	return {
		hip: p.hip,
		neck,
		head: add(neck, polar(p.torso, headRadius * 0.95)),
		shoulder,
		elbowN,
		handN,
		elbowF,
		handF,
		kneeN,
		footN,
		kneeF,
		footF
	};
}

const line = (pts: Pt[]) =>
	pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(3)} ${p[1].toFixed(3)}`).join('');

/** SVG path data for each limb, back to front. */
export function limbs(s: Skeleton) {
	return {
		farLeg: line([s.hip, s.kneeF, s.footF]),
		farArm: line([s.shoulder, s.elbowF, s.handF]),
		nearLeg: line([s.hip, s.kneeN, s.footN]),
		torso: line([s.hip, s.neck]),
		nearArm: line([s.shoulder, s.elbowN, s.handN])
	};
}

export const headR = headRadius;

/** World-space box around a set of poses. */
export function bounds(poses: Pose[], extra: Pt[] = []) {
	let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
	const pad = 0.24;
	const take = (p: Pt) => {
		x0 = Math.min(x0, p[0] - pad);
		y0 = Math.min(y0, p[1] - pad);
		x1 = Math.max(x1, p[0] + pad);
		y1 = Math.max(y1, p[1] + pad);
	};
	for (const f of poses) {
		const s = solve(f);
		[s.hip, s.neck, s.head, s.shoulder, s.elbowN, s.handN, s.kneeN, s.footN, s.kneeF, s.footF].forEach(take);
	}
	extra.forEach(take);
	return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}

export const easeInOut = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
