// Generated from the Flutter app's catalog (lib/domain/catalog/skill_tracks.dart
// and exercises.dart). Regenerate or edit by hand if the catalog changes.
export type Region =
	| 'wrists'
	| 'elbows'
	| 'bicepsTendon'
	| 'anteriorDelts'
	| 'shoulders'
	| 'lowerBack'
	| 'knees'
	| 'core';
export type Category = 'push' | 'pull' | 'coreLegs' | 'statics';
export interface Track {
	id: string;
	name: string;
	category: Category;
	tagline: string;
	steps: string[];
	stress: Partial<Record<Region, number>>;
	straightArm: boolean;
}

export const tracks: Track[] = [
	{
		"id": "one_arm_pushup",
		"name": "One-Arm Push-up",
		"category": "push",
		"tagline": "Horizontal pressing strength from incline to one arm.",
		"steps": [
			"Incline Push-up",
			"Push-up",
			"Diamond Push-up",
			"Archer Push-up",
			"One-Arm Push-up"
		],
		"stress": {
			"wrists": 1,
			"elbows": 1,
			"anteriorDelts": 2,
			"shoulders": 1
		},
		"straightArm": false
	},
	{
		"id": "dips",
		"name": "Dips",
		"category": "push",
		"tagline": "Vertical pressing for chest, triceps and front delts.",
		"steps": [
			"Support Hold",
			"Bench Dip",
			"Parallel Bar Dip",
			"Ring Dip"
		],
		"stress": {
			"elbows": 2,
			"anteriorDelts": 3,
			"shoulders": 2
		},
		"straightArm": false
	},
	{
		"id": "hspu",
		"name": "Handstand Push-up",
		"category": "push",
		"tagline": "Overhead pressing from pike push-ups to freestanding HSPU.",
		"steps": [
			"Pike Push-up",
			"Feet-Elevated Pike Push-up",
			"Wall Handstand Push-up",
			"Freestanding HSPU"
		],
		"stress": {
			"wrists": 2,
			"shoulders": 3,
			"elbows": 2
		},
		"straightArm": false
	},
	{
		"id": "explosive_pushup",
		"name": "Explosive Push-up",
		"category": "push",
		"tagline": "Pushing power, from hands leaving the floor to the superman push-up.",
		"steps": [
			"Plyo Push-up",
			"Clap Push-up",
			"Double Clap Push-up",
			"Superman Push-up"
		],
		"stress": {
			"wrists": 2,
			"elbows": 2,
			"anteriorDelts": 2,
			"shoulders": 1
		},
		"straightArm": false
	},
	{
		"id": "planche_pushup",
		"name": "Planche Push-up",
		"category": "push",
		"tagline": "Push-ups in planche positions — the hardest bent-arm press there is.",
		"steps": [
			"Tuck Planche Push-up",
			"Advanced Tuck Planche Push-up",
			"Straddle Planche Push-up",
			"Full Planche Push-up"
		],
		"stress": {
			"wrists": 3,
			"anteriorDelts": 3,
			"elbows": 3,
			"bicepsTendon": 2,
			"lowerBack": 1
		},
		"straightArm": false
	},
	{
		"id": "pullup",
		"name": "Pull-up",
		"category": "pull",
		"tagline": "From your first hang to archer pull-ups.",
		"steps": [
			"Dead Hang",
			"Scapular Pull",
			"Australian Row",
			"Negative Pull-up",
			"Pull-up",
			"Archer Pull-up"
		],
		"stress": {
			"elbows": 2,
			"bicepsTendon": 1,
			"shoulders": 1
		},
		"straightArm": false
	},
	{
		"id": "muscle_up",
		"name": "Muscle-Up",
		"category": "pull",
		"tagline": "Explosive pull plus transition into a dip above the bar.",
		"steps": [
			"Chest-to-Bar Pull-up",
			"Straight Bar Dip",
			"Negative Muscle-Up",
			"Muscle-Up"
		],
		"stress": {
			"elbows": 3,
			"shoulders": 2,
			"wrists": 2,
			"anteriorDelts": 2
		},
		"straightArm": false
	},
	{
		"id": "one_arm_pullup",
		"name": "One-Arm Pull-up",
		"category": "pull",
		"tagline": "Single-arm hangs and negatives up to a strict one-arm pull-up.",
		"steps": [
			"One-Arm Active Hang",
			"Towel-Assisted One-Arm Pull-up",
			"One-Arm Negative",
			"One-Arm Pull-up"
		],
		"stress": {
			"elbows": 3,
			"bicepsTendon": 3,
			"shoulders": 2
		},
		"straightArm": false
	},
	{
		"id": "one_arm_row",
		"name": "One-Arm Row",
		"category": "pull",
		"tagline": "Horizontal pulling for the upper back, from elevated rows to one arm.",
		"steps": [
			"Feet-Elevated Row",
			"Archer Row",
			"One-Arm Row"
		],
		"stress": {
			"elbows": 2,
			"bicepsTendon": 1,
			"shoulders": 2,
			"core": 1
		},
		"straightArm": false
	},
	{
		"id": "typewriter_pullup",
		"name": "Typewriter Pull-up",
		"category": "pull",
		"tagline": "Wide pulls and side-to-side slides — the bridge toward one-arm strength.",
		"steps": [
			"Wide-Grip Pull-up",
			"Partial Typewriter",
			"Typewriter Pull-up"
		],
		"stress": {
			"elbows": 3,
			"bicepsTendon": 2,
			"shoulders": 2
		},
		"straightArm": false
	},
	{
		"id": "l_sit_pullup",
		"name": "L-Sit Pull-up",
		"category": "pull",
		"tagline": "Strict pulling with your legs locked out — pull-up strength meets compression.",
		"steps": [
			"L-Hang",
			"Tuck Pull-up",
			"L-Sit Pull-up"
		],
		"stress": {
			"elbows": 2,
			"bicepsTendon": 1,
			"shoulders": 1,
			"core": 2
		},
		"straightArm": false
	},
	{
		"id": "l_sit",
		"name": "L-Sit → V-Sit",
		"category": "coreLegs",
		"tagline": "Compression strength and core tension for every static skill.",
		"steps": [
			"Hollow Body Hold",
			"Tuck L-Sit",
			"One-Leg L-Sit",
			"L-Sit",
			"V-Sit"
		],
		"stress": {
			"wrists": 2,
			"core": 3
		},
		"straightArm": false
	},
	{
		"id": "pistol",
		"name": "Pistol Squat",
		"category": "coreLegs",
		"tagline": "Single-leg strength, balance and mobility.",
		"steps": [
			"Bodyweight Squat",
			"Bulgarian Split Squat",
			"Box Pistol Squat",
			"Pistol Squat"
		],
		"stress": {
			"knees": 2,
			"lowerBack": 1
		},
		"straightArm": false
	},
	{
		"id": "dragon_flag",
		"name": "Dragon Flag",
		"category": "coreLegs",
		"tagline": "Full-body tension pivoting on your shoulders off a bench.",
		"steps": [
			"Lying Leg Raise",
			"Tuck Dragon Flag",
			"Straddle Dragon Flag",
			"Dragon Flag Negative",
			"Dragon Flag"
		],
		"stress": {
			"core": 3,
			"lowerBack": 2,
			"shoulders": 1
		},
		"straightArm": false
	},
	{
		"id": "toes_to_bar",
		"name": "Toes-to-Bar",
		"category": "coreLegs",
		"tagline": "Hanging core strength, from knee raises to windshield wipers.",
		"steps": [
			"Hanging Knee Raise",
			"Hanging Leg Raise",
			"Toes-to-Bar",
			"Windshield Wiper"
		],
		"stress": {
			"core": 3,
			"shoulders": 1
		},
		"straightArm": false
	},
	{
		"id": "shrimp_squat",
		"name": "Shrimp Squat",
		"category": "coreLegs",
		"tagline": "Knee-dominant single-leg strength with the back leg tucked behind.",
		"steps": [
			"Assisted Shrimp Squat",
			"Beginner Shrimp Squat",
			"Shrimp Squat",
			"Advanced Shrimp Squat"
		],
		"stress": {
			"knees": 3
		},
		"straightArm": false
	},
	{
		"id": "nordic_curl",
		"name": "Nordic Curl",
		"category": "coreLegs",
		"tagline": "Bulletproof hamstrings, from glute bridges to full Nordics.",
		"steps": [
			"Single-Leg Glute Bridge",
			"Slider Leg Curl",
			"Nordic Negative",
			"Nordic Curl"
		],
		"stress": {
			"knees": 2,
			"lowerBack": 1
		},
		"straightArm": false
	},
	{
		"id": "planche",
		"name": "Planche",
		"category": "statics",
		"tagline": "The ultimate straight-arm pushing hold.",
		"steps": [
			"Planche Lean",
			"Tuck Planche",
			"Advanced Tuck Planche",
			"Straddle Planche",
			"Full Planche"
		],
		"stress": {
			"wrists": 3,
			"anteriorDelts": 3,
			"elbows": 3,
			"bicepsTendon": 2,
			"lowerBack": 1
		},
		"straightArm": true
	},
	{
		"id": "front_lever",
		"name": "Front Lever",
		"category": "statics",
		"tagline": "Straight-arm pulling hold, horizontal under the bar.",
		"steps": [
			"Tuck Front Lever",
			"Advanced Tuck Front Lever",
			"One-Leg Front Lever",
			"Straddle Front Lever",
			"Full Front Lever"
		],
		"stress": {
			"bicepsTendon": 3,
			"elbows": 2,
			"shoulders": 3,
			"lowerBack": 2,
			"core": 2
		},
		"straightArm": true
	},
	{
		"id": "back_lever",
		"name": "Back Lever",
		"category": "statics",
		"tagline": "Face-down straight-arm hold — the first full lever most athletes earn.",
		"steps": [
			"German Hang",
			"Tuck Back Lever",
			"Advanced Tuck Back Lever",
			"Straddle Back Lever",
			"Half Lay Back Lever",
			"Full Back Lever"
		],
		"stress": {
			"bicepsTendon": 3,
			"shoulders": 3,
			"anteriorDelts": 2,
			"elbows": 2,
			"lowerBack": 1,
			"core": 2
		},
		"straightArm": true
	},
	{
		"id": "handstand",
		"name": "Handstand",
		"category": "statics",
		"tagline": "Balance, line and shoulder endurance upside down.",
		"steps": [
			"Chest-to-Wall Handstand",
			"Wall Heel Pulls",
			"Freestanding Handstand"
		],
		"stress": {
			"wrists": 3,
			"shoulders": 2,
			"core": 1
		},
		"straightArm": false
	},
	{
		"id": "press_handstand",
		"name": "Press to Handstand",
		"category": "statics",
		"tagline": "Straight-arm transitions from planche and L-sit up into a handstand.",
		"steps": [
			"Frog Stand",
			"Handstand to Tuck Planche",
			"Tuck Planche to Handstand",
			"Straddle Press",
			"L-Sit to Handstand"
		],
		"stress": {
			"wrists": 3,
			"anteriorDelts": 3,
			"shoulders": 3,
			"core": 2,
			"bicepsTendon": 2
		},
		"straightArm": true
	},
	{
		"id": "human_flag",
		"name": "Human Flag",
		"category": "statics",
		"tagline": "Lateral push-pull hold off a vertical pole.",
		"steps": [
			"Vertical Flag",
			"Tuck Human Flag",
			"Straddle Human Flag",
			"Full Human Flag"
		],
		"stress": {
			"shoulders": 3,
			"elbows": 2,
			"core": 3,
			"wrists": 1,
			"bicepsTendon": 2
		},
		"straightArm": true
	},
	{
		"id": "elbow_lever",
		"name": "Elbow Lever",
		"category": "statics",
		"tagline": "The friendliest first static: balance on your hands with elbows in your hips.",
		"steps": [
			"Crow Pose",
			"Elbow Lever Lean",
			"Tuck Elbow Lever",
			"Elbow Lever"
		],
		"stress": {
			"wrists": 3,
			"elbows": 2,
			"core": 2
		},
		"straightArm": false
	},
	{
		"id": "ninety_degree_hold",
		"name": "90° Hold",
		"category": "statics",
		"tagline": "A bent-arm planche at 90° elbows — the bottom of a freestanding HSPU, held.",
		"steps": [
			"Wall-Supported 90° Hold",
			"Tuck 90° Hold",
			"Straddle 90° Hold",
			"90° Hold"
		],
		"stress": {
			"wrists": 3,
			"anteriorDelts": 3,
			"elbows": 3,
			"shoulders": 3
		},
		"straightArm": false
	}
];
