// Generated from the Flutter app's catalog (lib/domain/catalog/exercises.dart and
// skill_tracks.dart). Regenerate or edit by hand if the catalog changes.
import type { Region } from './tracks.ts';

export type Level = 'foundation' | 'intermediate' | 'advanced' | 'elite';

export interface Step {
	name: string;
	level: Level;
	/** True when the target is a hold in seconds, false when it is reps. */
	hold: boolean;
	/** Best single set that masters this step and opens the next one. */
	target: number;
	summary: string;
	cues: string[];
	stress: Partial<Record<Region, number>>;
	/** Mirrors Exercise.highStress: the app asks for joint prep first. */
	prep: boolean;
}

export const stepsByTrack: Record<string, Step[]> = {
	"one_arm_pushup": [
		{
			"name": "Incline Push-up",
			"level": "foundation",
			"hold": false,
			"target": 15,
			"summary": "Hands elevated on a bench or table. Lower surface = harder.",
			"cues": [
				"Body in one straight line",
				"Elbows ~45° from torso",
				"Chest touches the edge"
			],
			"stress": {
				"wrists": 1,
				"elbows": 1,
				"anteriorDelts": 1
			},
			"prep": false
		},
		{
			"name": "Push-up",
			"level": "foundation",
			"hold": false,
			"target": 20,
			"summary": "The foundational horizontal press.",
			"cues": [
				"Squeeze glutes, brace abs",
				"Chest to an inch off the floor",
				"Full lockout with scapular protraction"
			],
			"stress": {
				"wrists": 1,
				"elbows": 1,
				"anteriorDelts": 2
			},
			"prep": false
		},
		{
			"name": "Diamond Push-up",
			"level": "intermediate",
			"hold": false,
			"target": 15,
			"summary": "Narrow-hand push-up shifting load to the triceps.",
			"cues": [
				"Thumbs and index fingers touch",
				"Elbows brush the ribs",
				"Slow 2-second lowering"
			],
			"stress": {
				"wrists": 2,
				"elbows": 2,
				"anteriorDelts": 2
			},
			"prep": false
		},
		{
			"name": "Archer Push-up",
			"level": "advanced",
			"hold": false,
			"target": 8,
			"summary": "Shift weight to one arm while the other stays straight. Reps per side.",
			"cues": [
				"Very wide hands",
				"Assisting arm stays locked",
				"Hips stay square to the floor"
			],
			"stress": {
				"wrists": 2,
				"elbows": 2,
				"anteriorDelts": 2,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "One-Arm Push-up",
			"level": "elite",
			"hold": false,
			"target": 5,
			"summary": "Full push-up on one arm with feet wide.",
			"cues": [
				"Feet wider than shoulders",
				"Hand under the chest, not the shoulder",
				"Resist rotation"
			],
			"stress": {
				"wrists": 2,
				"elbows": 2,
				"anteriorDelts": 2,
				"shoulders": 2,
				"core": 2
			},
			"prep": true
		}
	],
	"dips": [
		{
			"name": "Support Hold",
			"level": "foundation",
			"hold": true,
			"target": 30,
			"summary": "Hold yourself locked out on parallel bars or chairs.",
			"cues": [
				"Arms locked",
				"Shoulders pushed down, away from ears",
				"Slight hollow body"
			],
			"stress": {
				"wrists": 1,
				"elbows": 1,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Bench Dip",
			"level": "foundation",
			"hold": false,
			"target": 20,
			"summary": "Triceps dip with hands on a bench behind you.",
			"cues": [
				"Elbows point straight back",
				"Stop at 90° elbow bend",
				"Shoulders down"
			],
			"stress": {
				"elbows": 2,
				"anteriorDelts": 2,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Parallel Bar Dip",
			"level": "intermediate",
			"hold": false,
			"target": 15,
			"summary": "Compound press for chest, shoulders and triceps.",
			"cues": [
				"Slight forward lean",
				"Shoulders just below elbows",
				"Full lockout at top"
			],
			"stress": {
				"elbows": 2,
				"anteriorDelts": 3,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "Ring Dip",
			"level": "advanced",
			"hold": false,
			"target": 10,
			"summary": "Dips on unstable rings with turned-out lockout.",
			"cues": [
				"Rings close to the body",
				"Turn rings out at the top",
				"Control the descent"
			],
			"stress": {
				"elbows": 3,
				"anteriorDelts": 3,
				"shoulders": 3
			},
			"prep": true
		}
	],
	"hspu": [
		{
			"name": "Pike Push-up",
			"level": "foundation",
			"hold": false,
			"target": 12,
			"summary": "Hips high in an inverted V to load the shoulders vertically.",
			"cues": [
				"Head travels in front of the hands (tripod)",
				"Hips stacked high",
				"Elbows track back, not flared"
			],
			"stress": {
				"wrists": 2,
				"shoulders": 2,
				"elbows": 1
			},
			"prep": false
		},
		{
			"name": "Feet-Elevated Pike Push-up",
			"level": "intermediate",
			"hold": false,
			"target": 10,
			"summary": "Feet on a box so the torso is nearly vertical.",
			"cues": [
				"Hips directly over shoulders",
				"Lower to the head, not the face",
				"Push the floor away at lockout"
			],
			"stress": {
				"wrists": 2,
				"shoulders": 2,
				"elbows": 2
			},
			"prep": false
		},
		{
			"name": "Wall Handstand Push-up",
			"level": "advanced",
			"hold": false,
			"target": 8,
			"summary": "Full vertical press against a wall.",
			"cues": [
				"Hands a palm-width from the wall",
				"Tripod head position at the bottom",
				"Lower slowly to a mat"
			],
			"stress": {
				"wrists": 3,
				"shoulders": 3,
				"elbows": 2
			},
			"prep": true
		},
		{
			"name": "Freestanding HSPU",
			"level": "elite",
			"hold": false,
			"target": 3,
			"summary": "Handstand push-up with no wall support.",
			"cues": [
				"Lean shoulders forward on descent",
				"Finger pressure controls balance"
			],
			"stress": {
				"wrists": 3,
				"shoulders": 3,
				"elbows": 2,
				"core": 2
			},
			"prep": true
		}
	],
	"explosive_pushup": [
		{
			"name": "Plyo Push-up",
			"level": "intermediate",
			"hold": false,
			"target": 10,
			"summary": "Push hard enough that your hands leave the floor, then land softly back in a push-up.",
			"cues": [
				"Fast push from the bottom",
				"Body stays rigid in the air",
				"Land with soft elbows, straight into the next rep"
			],
			"stress": {
				"wrists": 2,
				"elbows": 2,
				"anteriorDelts": 2
			},
			"prep": false
		},
		{
			"name": "Clap Push-up",
			"level": "intermediate",
			"hold": false,
			"target": 10,
			"summary": "Explode high enough to clap once before you land.",
			"cues": [
				"Height first, clap second",
				"Hands back under shoulders before landing",
				"Hips stay in line"
			],
			"stress": {
				"wrists": 2,
				"elbows": 2,
				"anteriorDelts": 2
			},
			"prep": false
		},
		{
			"name": "Double Clap Push-up",
			"level": "advanced",
			"hold": false,
			"target": 5,
			"summary": "Two claps in the air — demands real power out of the bottom position.",
			"cues": [
				"Maximal push",
				"Quick, small claps",
				"Rest fully between sets — quality over fatigue"
			],
			"stress": {
				"wrists": 3,
				"elbows": 2,
				"anteriorDelts": 2
			},
			"prep": true
		},
		{
			"name": "Superman Push-up",
			"level": "elite",
			"hold": false,
			"target": 3,
			"summary": "Explode so your hands and feet leave the floor and your arms reach forward in the air.",
			"cues": [
				"Push with the arms and pop the hips together",
				"Reach long, then snap the hands back",
				"Land on hands and toes at once"
			],
			"stress": {
				"wrists": 3,
				"elbows": 2,
				"anteriorDelts": 2,
				"lowerBack": 1
			},
			"prep": true
		}
	],
	"planche_pushup": [
		{
			"name": "Tuck Planche Push-up",
			"level": "advanced",
			"hold": false,
			"target": 5,
			"summary": "From a tuck planche, bend the elbows to lower the chest toward the floor and press back up — feet never touch down.",
			"cues": [
				"Keep leaning forward as you lower",
				"Elbows track back, close to the body",
				"Protract hard at the top"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"bicepsTendon": 2
			},
			"prep": true
		},
		{
			"name": "Advanced Tuck Planche Push-up",
			"level": "elite",
			"hold": false,
			"target": 5,
			"summary": "Planche push-ups with a flat back and hips extended behind.",
			"cues": [
				"Back stays flat the whole rep",
				"Lean grows as you lower",
				"Lock out fully"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"bicepsTendon": 2,
				"lowerBack": 1
			},
			"prep": true
		},
		{
			"name": "Straddle Planche Push-up",
			"level": "elite",
			"hold": false,
			"target": 3,
			"summary": "Push-ups holding a straddle planche, legs straight and wide.",
			"cues": [
				"Glutes on, legs locked",
				"Body level top and bottom",
				"Lower slowly"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"bicepsTendon": 2,
				"lowerBack": 2
			},
			"prep": true
		},
		{
			"name": "Full Planche Push-up",
			"level": "elite",
			"hold": false,
			"target": 3,
			"summary": "Push-ups holding a full planche, legs together.",
			"cues": [
				"Total body tension",
				"Lean is what keeps the legs up",
				"No piking at the hips"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"bicepsTendon": 3,
				"lowerBack": 2
			},
			"prep": true
		}
	],
	"pullup": [
		{
			"name": "Dead Hang",
			"level": "foundation",
			"hold": true,
			"target": 45,
			"summary": "Grip strength and shoulder decompression.",
			"cues": [
				"Overhand grip, shoulder-width",
				"Relaxed then active shoulders",
				"Breathe"
			],
			"stress": {
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Scapular Pull",
			"level": "foundation",
			"hold": false,
			"target": 12,
			"summary": "From a hang, pull the shoulder blades down without bending the arms.",
			"cues": [
				"Arms stay straight",
				"Chest lifts slightly",
				"Pause 1 s at the top"
			],
			"stress": {
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Australian Row",
			"level": "foundation",
			"hold": false,
			"target": 15,
			"summary": "Horizontal row under a low bar or rings.",
			"cues": [
				"Body rigid like a plank",
				"Pull chest to the bar",
				"Squeeze shoulder blades"
			],
			"stress": {
				"elbows": 1,
				"bicepsTendon": 1
			},
			"prep": false
		},
		{
			"name": "Negative Pull-up",
			"level": "foundation",
			"hold": false,
			"target": 6,
			"summary": "Jump to the top, lower over 5 seconds.",
			"cues": [
				"Start chin over bar",
				"5-second lowering",
				"Finish in a full hang"
			],
			"stress": {
				"elbows": 1,
				"bicepsTendon": 1,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Pull-up",
			"level": "intermediate",
			"hold": false,
			"target": 10,
			"summary": "Strict overhand pull-up from a dead hang.",
			"cues": [
				"Full hang each rep",
				"Drive elbows to the ribs",
				"Chin clearly over the bar, no kipping"
			],
			"stress": {
				"elbows": 2,
				"bicepsTendon": 1,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Archer Pull-up",
			"level": "advanced",
			"hold": false,
			"target": 6,
			"summary": "Wide pull toward one hand. Reps per side.",
			"cues": [
				"Very wide grip",
				"Assisting arm extends along the bar",
				"Control the lowering"
			],
			"stress": {
				"elbows": 2,
				"bicepsTendon": 2,
				"shoulders": 2
			},
			"prep": true
		}
	],
	"muscle_up": [
		{
			"name": "Chest-to-Bar Pull-up",
			"level": "intermediate",
			"hold": false,
			"target": 8,
			"summary": "Explosive pull-up that brings the lower chest to the bar.",
			"cues": [
				"Pull explosively",
				"Lean back slightly at the top",
				"Bar touches below the collarbone"
			],
			"stress": {
				"elbows": 2,
				"shoulders": 2
			},
			"prep": false
		},
		{
			"name": "Straight Bar Dip",
			"level": "intermediate",
			"hold": false,
			"target": 10,
			"summary": "Dip on top of a single bar — the second half of the muscle-up.",
			"cues": [
				"Lean over the bar",
				"Bar travels to the upper abs",
				"Lock out"
			],
			"stress": {
				"elbows": 2,
				"anteriorDelts": 2,
				"wrists": 2
			},
			"prep": false
		},
		{
			"name": "Negative Muscle-Up",
			"level": "advanced",
			"hold": false,
			"target": 5,
			"summary": "Start on top of the bar and lower slowly through the transition.",
			"cues": [
				"False grip if possible",
				"Slow through the transition",
				"Keep elbows close"
			],
			"stress": {
				"elbows": 3,
				"shoulders": 2,
				"wrists": 2
			},
			"prep": true
		},
		{
			"name": "Muscle-Up",
			"level": "advanced",
			"hold": false,
			"target": 5,
			"summary": "Pull-up into a dip above the bar in one motion.",
			"cues": [
				"Pull to the hips, not the chin",
				"Fast wrist turnover",
				"Press out to lockout"
			],
			"stress": {
				"elbows": 3,
				"shoulders": 2,
				"wrists": 2,
				"anteriorDelts": 2
			},
			"prep": true
		}
	],
	"one_arm_pullup": [
		{
			"name": "One-Arm Active Hang",
			"level": "intermediate",
			"hold": true,
			"target": 20,
			"summary": "Hang from one hand with the shoulder actively pulled down. Time per arm.",
			"cues": [
				"Shoulder pulled away from the ear",
				"Free hand ready to grab the bar",
				"Body still — no spinning"
			],
			"stress": {
				"shoulders": 2,
				"elbows": 1,
				"bicepsTendon": 1
			},
			"prep": false
		},
		{
			"name": "Towel-Assisted One-Arm Pull-up",
			"level": "advanced",
			"hold": false,
			"target": 5,
			"summary": "One hand on the bar, the other on a towel hanging from it. Grip lower on the towel to make it harder. Reps per arm.",
			"cues": [
				"Pull mostly with the bar arm",
				"Move the towel hand lower over time",
				"Chin over the bar, full hang at the bottom"
			],
			"stress": {
				"elbows": 2,
				"bicepsTendon": 2,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "One-Arm Negative",
			"level": "advanced",
			"hold": false,
			"target": 3,
			"summary": "Start at the top on one arm and lower as slowly as you can. Reps per arm.",
			"cues": [
				"Get to the top with both arms",
				"Aim for a 5-second descent",
				"Fight hardest in the bottom half"
			],
			"stress": {
				"elbows": 3,
				"bicepsTendon": 2,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "One-Arm Pull-up",
			"level": "elite",
			"hold": false,
			"target": 3,
			"summary": "Strict pull-up on one arm from a full hang. Reps per arm.",
			"cues": [
				"Start from an active hang",
				"Let the body turn slightly toward the bar arm",
				"No kick — legs together"
			],
			"stress": {
				"elbows": 3,
				"bicepsTendon": 3,
				"shoulders": 2
			},
			"prep": true
		}
	],
	"one_arm_row": [
		{
			"name": "Feet-Elevated Row",
			"level": "intermediate",
			"hold": false,
			"target": 12,
			"summary": "Australian row with your feet on a box so the body is horizontal.",
			"cues": [
				"Body rigid from heels to head",
				"Chest to the bar",
				"Pause and squeeze at the top"
			],
			"stress": {
				"elbows": 1,
				"bicepsTendon": 1,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Archer Row",
			"level": "intermediate",
			"hold": false,
			"target": 8,
			"summary": "Wide grip row toward one hand while the other arm straightens along the bar. Reps per side.",
			"cues": [
				"Very wide grip",
				"Assisting arm stays straight",
				"Hips stay level"
			],
			"stress": {
				"elbows": 2,
				"bicepsTendon": 1,
				"shoulders": 2
			},
			"prep": false
		},
		{
			"name": "One-Arm Row",
			"level": "advanced",
			"hold": false,
			"target": 6,
			"summary": "Row your body up to the bar with one arm, the free arm reaching to the ceiling. Reps per side.",
			"cues": [
				"Feet wide for balance",
				"Resist twisting toward the floor",
				"Elbow drives past the ribs"
			],
			"stress": {
				"elbows": 2,
				"bicepsTendon": 2,
				"shoulders": 2,
				"core": 2
			},
			"prep": true
		}
	],
	"l_sit": [
		{
			"name": "Hollow Body Hold",
			"level": "foundation",
			"hold": true,
			"target": 45,
			"summary": "The gymnastics core position behind every static skill.",
			"cues": [
				"Lower back glued to the floor",
				"Arms by ears, legs low",
				"Bend knees to regress"
			],
			"stress": {
				"core": 2,
				"lowerBack": 1
			},
			"prep": false
		},
		{
			"name": "Tuck L-Sit",
			"level": "foundation",
			"hold": true,
			"target": 20,
			"summary": "Support on parallettes or floor with knees tucked.",
			"cues": [
				"Shoulders depressed",
				"Knees to chest",
				"Arms locked"
			],
			"stress": {
				"wrists": 2,
				"core": 2
			},
			"prep": false
		},
		{
			"name": "One-Leg L-Sit",
			"level": "intermediate",
			"hold": true,
			"target": 15,
			"summary": "One leg extended, one tucked. Alternate legs.",
			"cues": [
				"Lock the knee of the straight leg",
				"Point toes",
				"Push tall"
			],
			"stress": {
				"wrists": 2,
				"core": 2
			},
			"prep": false
		},
		{
			"name": "L-Sit",
			"level": "intermediate",
			"hold": true,
			"target": 20,
			"summary": "Both legs straight, parallel to the floor.",
			"cues": [
				"Legs together and locked",
				"Shoulders down",
				"Lean slightly forward"
			],
			"stress": {
				"wrists": 2,
				"core": 3,
				"elbows": 1
			},
			"prep": true
		},
		{
			"name": "V-Sit",
			"level": "elite",
			"hold": true,
			"target": 8,
			"summary": "Legs lifted well above horizontal. Extreme compression.",
			"cues": [
				"Push the floor away hard",
				"Hips travel back behind the hands",
				"Pike flexibility required"
			],
			"stress": {
				"wrists": 3,
				"core": 3,
				"elbows": 2,
				"shoulders": 2
			},
			"prep": true
		}
	],
	"pistol": [
		{
			"name": "Bodyweight Squat",
			"level": "foundation",
			"hold": false,
			"target": 25,
			"summary": "Full-depth squat.",
			"cues": [
				"Knees track over toes",
				"Hips below knees",
				"Chest proud"
			],
			"stress": {
				"knees": 1
			},
			"prep": false
		},
		{
			"name": "Bulgarian Split Squat",
			"level": "foundation",
			"hold": false,
			"target": 12,
			"summary": "Rear-foot-elevated single-leg squat. Reps per leg.",
			"cues": [
				"Front shin near vertical",
				"Back knee nearly touches",
				"Torso tall"
			],
			"stress": {
				"knees": 2
			},
			"prep": false
		},
		{
			"name": "Box Pistol Squat",
			"level": "intermediate",
			"hold": false,
			"target": 8,
			"summary": "Single-leg squat down to a box. Reps per leg.",
			"cues": [
				"Free leg extended forward",
				"Touch, don't sit",
				"Heel stays down"
			],
			"stress": {
				"knees": 2
			},
			"prep": false
		},
		{
			"name": "Pistol Squat",
			"level": "advanced",
			"hold": false,
			"target": 5,
			"summary": "Full-depth single-leg squat. Reps per leg.",
			"cues": [
				"Reach arms forward",
				"Control the bottom",
				"Drive through the whole foot"
			],
			"stress": {
				"knees": 3,
				"lowerBack": 1
			},
			"prep": true
		}
	],
	"planche": [
		{
			"name": "Planche Lean",
			"level": "intermediate",
			"hold": true,
			"target": 30,
			"summary": "Push-up position with shoulders leaned far past the hands.",
			"cues": [
				"Arms locked, scapula protracted",
				"Fingers turned out",
				"Lean until wrists burn"
			],
			"stress": {
				"wrists": 2,
				"anteriorDelts": 2,
				"bicepsTendon": 1
			},
			"prep": true
		},
		{
			"name": "Tuck Planche",
			"level": "advanced",
			"hold": true,
			"target": 15,
			"summary": "Body balanced on straight arms with knees tucked to chest.",
			"cues": [
				"Round the upper back",
				"Hips at shoulder height",
				"Locked elbows"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 2,
				"bicepsTendon": 2
			},
			"prep": true
		},
		{
			"name": "Advanced Tuck Planche",
			"level": "advanced",
			"hold": true,
			"target": 12,
			"summary": "Tuck planche with a flat back and hips extended behind.",
			"cues": [
				"Flat back",
				"Knees away from chest",
				"Maximal protraction"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"bicepsTendon": 2
			},
			"prep": true
		},
		{
			"name": "Straddle Planche",
			"level": "elite",
			"hold": true,
			"target": 8,
			"summary": "Legs straight and wide, body parallel to the floor.",
			"cues": [
				"Squeeze glutes",
				"Legs wide and locked",
				"Body level with the floor"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"bicepsTendon": 3,
				"lowerBack": 2
			},
			"prep": true
		},
		{
			"name": "Full Planche",
			"level": "elite",
			"hold": true,
			"target": 5,
			"summary": "Legs together, body horizontal on straight arms.",
			"cues": [
				"Total body tension",
				"Posterior pelvic tilt",
				"Lean is the key"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"bicepsTendon": 3,
				"lowerBack": 2
			},
			"prep": true
		}
	],
	"front_lever": [
		{
			"name": "Tuck Front Lever",
			"level": "advanced",
			"hold": true,
			"target": 15,
			"summary": "Hang with straight arms, torso horizontal, knees tucked.",
			"cues": [
				"Arms locked",
				"Depress and retract scapula",
				"Back parallel to the floor"
			],
			"stress": {
				"bicepsTendon": 2,
				"elbows": 2,
				"shoulders": 2,
				"lowerBack": 1
			},
			"prep": true
		},
		{
			"name": "Advanced Tuck Front Lever",
			"level": "advanced",
			"hold": true,
			"target": 12,
			"summary": "Flat back with hips extended to 90°.",
			"cues": [
				"Flat back",
				"Push the bar toward your hips",
				"Thighs vertical"
			],
			"stress": {
				"bicepsTendon": 3,
				"elbows": 2,
				"shoulders": 3,
				"lowerBack": 2
			},
			"prep": true
		},
		{
			"name": "One-Leg Front Lever",
			"level": "advanced",
			"hold": true,
			"target": 10,
			"summary": "One leg extended, the other tucked — bridges the big jump from advanced tuck to straddle. Time per leg.",
			"cues": [
				"Hips level with shoulders",
				"Extended leg locked, toes pointed",
				"Alternate legs each set"
			],
			"stress": {
				"bicepsTendon": 3,
				"elbows": 2,
				"shoulders": 3,
				"lowerBack": 2
			},
			"prep": true
		},
		{
			"name": "Straddle Front Lever",
			"level": "elite",
			"hold": true,
			"target": 8,
			"summary": "Legs straight and wide, body horizontal under the bar.",
			"cues": [
				"Glutes on",
				"Legs wide and locked",
				"Hips level with shoulders"
			],
			"stress": {
				"bicepsTendon": 3,
				"elbows": 3,
				"shoulders": 3,
				"lowerBack": 2
			},
			"prep": true
		},
		{
			"name": "Full Front Lever",
			"level": "elite",
			"hold": true,
			"target": 5,
			"summary": "Legs together, body horizontal under the bar.",
			"cues": [
				"One rigid line",
				"Pull the bar down to your hips",
				"Breathe shallow"
			],
			"stress": {
				"bicepsTendon": 3,
				"elbows": 3,
				"shoulders": 3,
				"lowerBack": 2,
				"core": 2
			},
			"prep": true
		}
	],
	"back_lever": [
		{
			"name": "German Hang",
			"level": "intermediate",
			"hold": true,
			"target": 30,
			"summary": "Hang with the arms behind you and feet toward the floor — conditions the shoulders and biceps for back lever loading.",
			"cues": [
				"Toes on the floor to start",
				"Arms stay straight",
				"Ease deeper only as the stretch fades"
			],
			"stress": {
				"bicepsTendon": 2,
				"shoulders": 3,
				"anteriorDelts": 2,
				"elbows": 1
			},
			"prep": true
		},
		{
			"name": "Tuck Back Lever",
			"level": "intermediate",
			"hold": true,
			"target": 15,
			"summary": "Face down under the bar with straight arms behind you, knees tucked to the chest.",
			"cues": [
				"Lower in from an inverted hang",
				"Back horizontal",
				"Arms locked, pressing down on the bar"
			],
			"stress": {
				"bicepsTendon": 2,
				"shoulders": 2,
				"anteriorDelts": 2,
				"elbows": 2
			},
			"prep": true
		},
		{
			"name": "Advanced Tuck Back Lever",
			"level": "advanced",
			"hold": true,
			"target": 15,
			"summary": "Tuck back lever with a flat back and hips opened to 90°.",
			"cues": [
				"Flat back, no arch",
				"Thighs vertical",
				"Shoulders level with hips"
			],
			"stress": {
				"bicepsTendon": 3,
				"shoulders": 2,
				"anteriorDelts": 2,
				"elbows": 2,
				"lowerBack": 1
			},
			"prep": true
		},
		{
			"name": "Straddle Back Lever",
			"level": "advanced",
			"hold": true,
			"target": 12,
			"summary": "Legs straight and wide, body horizontal and face down.",
			"cues": [
				"Squeeze glutes — don't let the hips sag",
				"Legs wide and locked",
				"Slight posterior pelvic tilt"
			],
			"stress": {
				"bicepsTendon": 3,
				"shoulders": 3,
				"anteriorDelts": 2,
				"elbows": 2,
				"lowerBack": 2
			},
			"prep": true
		},
		{
			"name": "Half Lay Back Lever",
			"level": "elite",
			"hold": true,
			"target": 10,
			"summary": "Hips fully open, legs together, knees bent to 90° — the step before the full lever.",
			"cues": [
				"Thighs in line with the torso",
				"Knees together",
				"Glutes and abs on"
			],
			"stress": {
				"bicepsTendon": 3,
				"shoulders": 3,
				"anteriorDelts": 3,
				"elbows": 2,
				"lowerBack": 2
			},
			"prep": true
		},
		{
			"name": "Full Back Lever",
			"level": "elite",
			"hold": true,
			"target": 10,
			"summary": "Legs together, body horizontal and face down with straight arms behind you.",
			"cues": [
				"One rigid line from shoulders to toes",
				"Ribs down, glutes tight",
				"Lower in, never drop in"
			],
			"stress": {
				"bicepsTendon": 3,
				"shoulders": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"lowerBack": 2,
				"core": 2
			},
			"prep": true
		}
	],
	"handstand": [
		{
			"name": "Chest-to-Wall Handstand",
			"level": "intermediate",
			"hold": true,
			"target": 60,
			"summary": "Walk up the wall facing it to learn a straight line.",
			"cues": [
				"Hands close to the wall",
				"Push tall through the shoulders",
				"Ribs in, glutes tight"
			],
			"stress": {
				"wrists": 2,
				"shoulders": 2
			},
			"prep": false
		},
		{
			"name": "Wall Heel Pulls",
			"level": "intermediate",
			"hold": true,
			"target": 20,
			"summary": "Back-to-wall handstand, pull heels off and balance.",
			"cues": [
				"Fingertips pull you off the wall",
				"Small corrections",
				"Stack hips over shoulders"
			],
			"stress": {
				"wrists": 2,
				"shoulders": 2
			},
			"prep": false
		},
		{
			"name": "Freestanding Handstand",
			"level": "advanced",
			"hold": true,
			"target": 30,
			"summary": "Balanced handstand with no support.",
			"cues": [
				"Balance from the fingers",
				"Elevate shoulders to ears",
				"Practise often, short sets"
			],
			"stress": {
				"wrists": 3,
				"shoulders": 2,
				"core": 1
			},
			"prep": true
		}
	],
	"press_handstand": [
		{
			"name": "Frog Stand",
			"level": "foundation",
			"hold": true,
			"target": 30,
			"summary": "Balance on your hands with knees resting on bent elbows — the first taste of leaning over your hands.",
			"cues": [
				"Lean forward until your feet float",
				"Look slightly ahead, not down",
				"Fingers grip the floor"
			],
			"stress": {
				"wrists": 2,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Handstand to Tuck Planche",
			"level": "advanced",
			"hold": false,
			"target": 5,
			"summary": "Lower slowly from a handstand through a tuck into a tuck planche — the press in reverse.",
			"cues": [
				"Arms stay locked the whole way",
				"Shoulders lean forward as the hips lower",
				"5-second descent"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"shoulders": 2,
				"bicepsTendon": 2
			},
			"prep": true
		},
		{
			"name": "Tuck Planche to Handstand",
			"level": "advanced",
			"hold": false,
			"target": 5,
			"summary": "From a tuck planche, lift the hips over the shoulders and extend into a handstand without jumping.",
			"cues": [
				"Shoulders lead forward, hips follow up",
				"Keep the tuck tight until hips stack",
				"Extend legs only once balanced"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"shoulders": 3,
				"bicepsTendon": 2
			},
			"prep": true
		},
		{
			"name": "Straddle Press",
			"level": "elite",
			"hold": false,
			"target": 3,
			"summary": "Wide straddle legs lift from below shoulder height up into a handstand with straight arms.",
			"cues": [
				"Compress hard — chest to thighs",
				"Lean shoulders well past the hands",
				"Legs travel wide, then close at the top"
			],
			"stress": {
				"wrists": 3,
				"shoulders": 3,
				"core": 3,
				"lowerBack": 2
			},
			"prep": true
		},
		{
			"name": "L-Sit to Handstand",
			"level": "elite",
			"hold": false,
			"target": 3,
			"summary": "Press from an L-sit, swinging the hips back and up through a pike into a handstand.",
			"cues": [
				"Hips travel back, not just up",
				"Legs stay straight and together",
				"Push tall at the finish"
			],
			"stress": {
				"wrists": 3,
				"shoulders": 3,
				"core": 3,
				"elbows": 2
			},
			"prep": true
		}
	],
	"human_flag": [
		{
			"name": "Vertical Flag",
			"level": "advanced",
			"hold": true,
			"target": 10,
			"summary": "Body vertical on a pole, top arm pulling, bottom arm pushing.",
			"cues": [
				"Bottom arm locked",
				"Top arm pulls hard",
				"Hands wider than shoulders"
			],
			"stress": {
				"shoulders": 3,
				"elbows": 2,
				"core": 2,
				"bicepsTendon": 1
			},
			"prep": true
		},
		{
			"name": "Tuck Human Flag",
			"level": "advanced",
			"hold": true,
			"target": 10,
			"summary": "Flag position with knees tucked.",
			"cues": [
				"Push-pull equally",
				"Hips stay up",
				"Bottom arm straight"
			],
			"stress": {
				"shoulders": 3,
				"elbows": 2,
				"core": 3,
				"bicepsTendon": 2
			},
			"prep": true
		},
		{
			"name": "Straddle Human Flag",
			"level": "elite",
			"hold": true,
			"target": 8,
			"summary": "Legs straight and wide, body horizontal.",
			"cues": [
				"Wide straddle shortens the lever",
				"Squeeze legs open",
				"Body horizontal"
			],
			"stress": {
				"shoulders": 3,
				"elbows": 3,
				"core": 3,
				"bicepsTendon": 2
			},
			"prep": true
		},
		{
			"name": "Full Human Flag",
			"level": "elite",
			"hold": true,
			"target": 5,
			"summary": "Legs together, body horizontal off a vertical pole.",
			"cues": [
				"Full body tension",
				"Hips level",
				"Push-pull"
			],
			"stress": {
				"shoulders": 3,
				"elbows": 3,
				"core": 3,
				"bicepsTendon": 2
			},
			"prep": true
		}
	]
};
