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
	"typewriter_pullup": [
		{
			"name": "Wide-Grip Pull-up",
			"level": "intermediate",
			"hold": false,
			"target": 10,
			"summary": "Pull-up with hands about twice shoulder-width — the grip typewriters are done from.",
			"cues": [
				"Chest to the bar",
				"Elbows drive down and back",
				"Full hang every rep"
			],
			"stress": {
				"elbows": 2,
				"shoulders": 2,
				"bicepsTendon": 1
			},
			"prep": false
		},
		{
			"name": "Partial Typewriter",
			"level": "advanced",
			"hold": false,
			"target": 6,
			"summary": "At the top of a wide pull-up, slide halfway toward each hand and back. Each side counts as one rep.",
			"cues": [
				"Chin stays above the bar",
				"Slow, level slide",
				"Lower under control when you lose height"
			],
			"stress": {
				"elbows": 3,
				"bicepsTendon": 2,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "Typewriter Pull-up",
			"level": "elite",
			"hold": false,
			"target": 4,
			"summary": "Pull to one hand, slide across at the top to the other. Each pass is one rep.",
			"cues": [
				"Chin stays above the bar while sliding",
				"Wide grip",
				"Slow and level"
			],
			"stress": {
				"elbows": 3,
				"bicepsTendon": 2,
				"shoulders": 2
			},
			"prep": true
		}
	],
	"l_sit_pullup": [
		{
			"name": "L-Hang",
			"level": "intermediate",
			"hold": true,
			"target": 20,
			"summary": "Hang from the bar with straight legs held horizontal.",
			"cues": [
				"Shoulders active",
				"Legs level and locked",
				"No swing"
			],
			"stress": {
				"core": 2,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Tuck Pull-up",
			"level": "intermediate",
			"hold": false,
			"target": 8,
			"summary": "Strict pull-ups holding your knees up at hip height.",
			"cues": [
				"Knees stay up the whole set",
				"Chin over the bar",
				"No kipping"
			],
			"stress": {
				"elbows": 2,
				"bicepsTendon": 1,
				"shoulders": 1,
				"core": 2
			},
			"prep": false
		},
		{
			"name": "L-Sit Pull-up",
			"level": "advanced",
			"hold": false,
			"target": 6,
			"summary": "Strict pull-ups holding the legs horizontal — kills momentum and trains compression.",
			"cues": [
				"Legs locked and level",
				"No swing",
				"Chin over the bar"
			],
			"stress": {
				"elbows": 2,
				"bicepsTendon": 1,
				"shoulders": 1,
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
	"dragon_flag": [
		{
			"name": "Lying Leg Raise",
			"level": "foundation",
			"hold": false,
			"target": 15,
			"summary": "On your back, raise straight legs to vertical and lower them without the lower back lifting.",
			"cues": [
				"Lower back pressed into the floor",
				"Legs straight and together",
				"Lower for 3 seconds"
			],
			"stress": {
				"core": 2,
				"lowerBack": 1
			},
			"prep": false
		},
		{
			"name": "Tuck Dragon Flag",
			"level": "intermediate",
			"hold": true,
			"target": 15,
			"summary": "Gripping a bench behind your head, hold your body up on your shoulders with knees tucked.",
			"cues": [
				"Weight on the upper back, not the neck",
				"Hips extended — don't pike",
				"Ribs pulled down"
			],
			"stress": {
				"core": 3,
				"lowerBack": 2,
				"shoulders": 1
			},
			"prep": true
		},
		{
			"name": "Straddle Dragon Flag",
			"level": "advanced",
			"hold": true,
			"target": 10,
			"summary": "The dragon flag hold with straight legs split wide to shorten the lever.",
			"cues": [
				"Straight line from shoulders to hips",
				"Legs wide and locked",
				"Squeeze the bench hard"
			],
			"stress": {
				"core": 3,
				"lowerBack": 2,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "Dragon Flag Negative",
			"level": "advanced",
			"hold": false,
			"target": 6,
			"summary": "From vertical on your shoulders, lower your straight body slowly to just above the bench.",
			"cues": [
				"5-second lowering",
				"Body rigid — hinge only at the shoulders",
				"Stop when the line breaks"
			],
			"stress": {
				"core": 3,
				"lowerBack": 2,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "Dragon Flag",
			"level": "elite",
			"hold": false,
			"target": 5,
			"summary": "Lower and raise a rigid, straight body pivoting on your shoulders.",
			"cues": [
				"Never let the hips sag or pike",
				"Control both directions",
				"Exhale on the way up"
			],
			"stress": {
				"core": 3,
				"lowerBack": 3,
				"shoulders": 2
			},
			"prep": true
		}
	],
	"toes_to_bar": [
		{
			"name": "Hanging Knee Raise",
			"level": "foundation",
			"hold": false,
			"target": 12,
			"summary": "From a dead hang, bring your knees up to hip height without swinging.",
			"cues": [
				"Shoulders active, not shrugged",
				"Tilt the pelvis up at the top",
				"Lower slowly"
			],
			"stress": {
				"core": 2,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Hanging Leg Raise",
			"level": "intermediate",
			"hold": false,
			"target": 10,
			"summary": "From a dead hang, raise straight legs to horizontal without swinging.",
			"cues": [
				"Shoulders active",
				"Legs straight and together",
				"Lower slowly"
			],
			"stress": {
				"core": 2,
				"shoulders": 1
			},
			"prep": false
		},
		{
			"name": "Toes-to-Bar",
			"level": "advanced",
			"hold": false,
			"target": 10,
			"summary": "Strict hanging pike: lift straight legs until your toes touch the bar.",
			"cues": [
				"Press the bar down toward your hips",
				"Legs straight",
				"No kip — strict reps only"
			],
			"stress": {
				"core": 3,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "Windshield Wiper",
			"level": "elite",
			"hold": false,
			"target": 6,
			"summary": "Hanging with legs raised to the bar, sweep them side to side. Each side counts as one rep.",
			"cues": [
				"Legs stay near the bar",
				"Rotate from the hips, not by swinging",
				"Pause in the centre"
			],
			"stress": {
				"core": 3,
				"shoulders": 2,
				"lowerBack": 1
			},
			"prep": true
		}
	],
	"shrimp_squat": [
		{
			"name": "Assisted Shrimp Squat",
			"level": "foundation",
			"hold": false,
			"target": 10,
			"summary": "Shrimp squat holding a pole or door frame for balance. Reps per leg.",
			"cues": [
				"Use the support for balance, not to pull",
				"Back knee touches softly",
				"Front heel stays down"
			],
			"stress": {
				"knees": 2
			},
			"prep": false
		},
		{
			"name": "Beginner Shrimp Squat",
			"level": "intermediate",
			"hold": false,
			"target": 8,
			"summary": "Free-standing shrimp squat with the back toes allowed to touch down beside the knee. Reps per leg.",
			"cues": [
				"Arms forward to counterbalance",
				"Knee and toes land together",
				"Drive up through the whole front foot"
			],
			"stress": {
				"knees": 2
			},
			"prep": false
		},
		{
			"name": "Shrimp Squat",
			"level": "advanced",
			"hold": false,
			"target": 6,
			"summary": "Single-leg squat with the free foot held behind you; lower until that knee touches. Reps per leg.",
			"cues": [
				"Knee touches softly",
				"Lean the chest forward",
				"Drive through the front foot"
			],
			"stress": {
				"knees": 3
			},
			"prep": true
		},
		{
			"name": "Advanced Shrimp Squat",
			"level": "elite",
			"hold": false,
			"target": 5,
			"summary": "Hold the back foot with both hands behind you and lower until the knee touches. Reps per leg.",
			"cues": [
				"Chest leans forward to balance",
				"Only the knee touches",
				"Slow 3-second lowering"
			],
			"stress": {
				"knees": 3
			},
			"prep": true
		}
	],
	"nordic_curl": [
		{
			"name": "Single-Leg Glute Bridge",
			"level": "foundation",
			"hold": false,
			"target": 15,
			"summary": "On your back with one foot planted, drive the hips up while the other leg stays extended. Reps per leg.",
			"cues": [
				"Push through the heel",
				"Hips level — don't let one side drop",
				"Squeeze the glute at the top"
			],
			"stress": {
				"lowerBack": 1,
				"knees": 1
			},
			"prep": false
		},
		{
			"name": "Slider Leg Curl",
			"level": "intermediate",
			"hold": false,
			"target": 12,
			"summary": "Hips bridged, heels on sliders or a towel; curl the heels in and slide them back out.",
			"cues": [
				"Keep the hips up the whole set",
				"Slow on the way out",
				"Heels, not toes, on the sliders"
			],
			"stress": {
				"knees": 1,
				"lowerBack": 1
			},
			"prep": false
		},
		{
			"name": "Nordic Negative",
			"level": "advanced",
			"hold": false,
			"target": 6,
			"summary": "Kneeling with the ankles anchored, lower your straight body toward the floor as slowly as you can.",
			"cues": [
				"Straight line from knees to head",
				"Fight for every inch",
				"Catch yourself with your hands"
			],
			"stress": {
				"knees": 2,
				"lowerBack": 1
			},
			"prep": true
		},
		{
			"name": "Nordic Curl",
			"level": "elite",
			"hold": false,
			"target": 5,
			"summary": "Lower all the way and pull yourself back up with the hamstrings alone.",
			"cues": [
				"Hips stay extended",
				"No push-off at the bottom",
				"Full range both ways"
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
	],
	"elbow_lever": [
		{
			"name": "Crow Pose",
			"level": "foundation",
			"hold": true,
			"target": 30,
			"summary": "Hands on the floor, knees resting on bent arms, balance with your feet off the ground.",
			"cues": [
				"Fingers spread, grip the floor",
				"Lean forward until the feet float",
				"Look ahead, not down"
			],
			"stress": {
				"wrists": 2,
				"anteriorDelts": 1,
				"core": 1
			},
			"prep": false
		},
		{
			"name": "Elbow Lever Lean",
			"level": "intermediate",
			"hold": true,
			"target": 20,
			"summary": "Elbows dug into the hips, feet still on the floor, lean your weight onto your hands.",
			"cues": [
				"Fingers turned out or back",
				"Elbows on the hip bones",
				"Shift weight forward slowly"
			],
			"stress": {
				"wrists": 3,
				"elbows": 1,
				"core": 1
			},
			"prep": true
		},
		{
			"name": "Tuck Elbow Lever",
			"level": "intermediate",
			"hold": true,
			"target": 15,
			"summary": "Balanced on your elbows with the knees tucked and feet off the floor.",
			"cues": [
				"Head and hips level",
				"Elbows stay locked into the hips",
				"Breathe — don't brace forever"
			],
			"stress": {
				"wrists": 3,
				"elbows": 2,
				"core": 2
			},
			"prep": true
		},
		{
			"name": "Elbow Lever",
			"level": "advanced",
			"hold": true,
			"target": 20,
			"summary": "Body straight and horizontal, balanced on your hands with the elbows in your hips.",
			"cues": [
				"Straight line from head to heels",
				"Squeeze glutes and legs together",
				"Small balance shifts at the wrists"
			],
			"stress": {
				"wrists": 3,
				"elbows": 2,
				"core": 2,
				"lowerBack": 1
			},
			"prep": true
		}
	],
	"ninety_degree_hold": [
		{
			"name": "Wall-Supported 90° Hold",
			"level": "advanced",
			"hold": true,
			"target": 10,
			"summary": "Bent-arm 90° hold with your feet resting on a wall behind you to take some of the weight.",
			"cues": [
				"Upper arms parallel to the floor",
				"Lean forward over the hands",
				"Feet only lightly on the wall"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 2,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "Tuck 90° Hold",
			"level": "advanced",
			"hold": true,
			"target": 8,
			"summary": "Bent-arm hold at 90° elbows with knees tucked — the bottom of a handstand push-up, held.",
			"cues": [
				"Elbows point straight back",
				"Hips level with shoulders",
				"Knees pulled to the chest"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"shoulders": 2
			},
			"prep": true
		},
		{
			"name": "Straddle 90° Hold",
			"level": "elite",
			"hold": true,
			"target": 6,
			"summary": "The 90° hold with straight legs split wide.",
			"cues": [
				"Body horizontal",
				"Legs wide and locked",
				"Push the floor away"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"shoulders": 3
			},
			"prep": true
		},
		{
			"name": "90° Hold",
			"level": "elite",
			"hold": true,
			"target": 5,
			"summary": "Straight body held horizontal on bent arms, elbows at 90°.",
			"cues": [
				"Legs together, body straight",
				"Elbows tucked into the sides",
				"Never hold to failure"
			],
			"stress": {
				"wrists": 3,
				"anteriorDelts": 3,
				"elbows": 3,
				"shoulders": 3,
				"lowerBack": 1
			},
			"prep": true
		}
	]
};
