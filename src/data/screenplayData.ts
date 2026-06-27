import { ScreenplayScene, CharacterProfile, AmbientTrack } from "../types";

export const DEFAULT_TRACKS: AmbientTrack[] = [
  {
    id: "rain",
    name: "Rain on Window",
    emoji: "🌧️",
    description: "Soft melancholy background rain, perfect for dramatic dialogue.",
    synthType: "rain"
  },
  {
    id: "piano",
    name: "Lover's Theme",
    emoji: "🎹",
    description: "Slow emotional piano notes that highlight subtext and regret.",
    synthType: "piano"
  },
  {
    id: "stadium",
    name: "Stadium Crowd",
    emoji: "🏟️",
    description: "Distant stadium rumble and wind, carrying the pressure of the match.",
    synthType: "cheers"
  },
  {
    id: "training",
    name: "Heartbeat Sync",
    emoji: "💓",
    description: "Low-frequency steady drumbeat to simulate discipline and training focus.",
    synthType: "drone"
  }
];

export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    id: "avinash",
    name: "AVINASH",
    fullName: "Avinash Rao",
    role: "The Guarded Playmaker (Protagonist)",
    actorVibe: "Intense, quiet eyes. Rigid, athletic posture. Speaks in hushed, measured tones.",
    description: "A top academic student and star football playmaker. Following a crushing romantic betrayal in the 10th grade, he sealed his heart behind a wall of pure discipline and mechanical precision. He treats emotion as a flaw in his system.",
    traits: [
      { name: "Discipline", value: 95 },
      { name: "Football Skill", value: 90 },
      { name: "Emotional Guard", value: 88 },
      { name: "Vulnerability", value: 12 }
    ],
    motivation: "To control every variable in his life to ensure he can never be caught off-guard or humiliated again.",
    accentColor: "indigo",
    avatarIcon: "shield-alert"
  },
  {
    id: "alex",
    name: "ALEX",
    fullName: "Alex D'Souza",
    role: "The Psychological Predator (Antagonist)",
    actorVibe: "Sharp, fashionable, carries a perpetual smirk. Fast-talking, energetic, intimidating.",
    description: "Avinash's chief rival on the pitch. Driven by intense jealousy of Avinash’s effortless mastery and academic rank. Alex is a master of mental warfare, believing that everyone has a crack in their armor that can be shattered.",
    traits: [
      { name: "Manipulative Ego", value: 94 },
      { name: "Tactical Aggression", value: 85 },
      { name: "Charisma", value: 80 },
      { name: "Empathy", value: 15 }
    ],
    motivation: "To tear down Avinash's calm demeanor and prove that under the golden-boy exterior, Avinash is weak.",
    accentColor: "rose",
    avatarIcon: "zap"
  },
  {
    id: "rukmini",
    name: "RUKMINI / ANJALI",
    fullName: "Rukmini (formerly Anjali Sharma)",
    role: "The Ghost of the Past",
    actorVibe: "Gentle but heavy-hearted. Wears oversized cardigans and a delicate silver chain she constantly touches.",
    description: "Avinash’s first love from his school days. Back then, she stood by silently as peers publicly humiliated him. Years later, she returns under her family middle-name 'Rukmini', seeking redemption while nursing him through a critical recovery, hiding her true identity behind clinical duty.",
    traits: [
      { name: "Guilt & Regret", value: 90 },
      { name: "Nursing / Care", value: 85 },
      { name: "Courage", value: 45 },
      { name: "Secretive Burden", value: 80 }
    ],
    motivation: "To patch up the fracture she caused in Avinash's soul, even if she can never earn his forgiveness.",
    accentColor: "emerald",
    avatarIcon: "heart"
  },
  {
    id: "bhavana",
    name: "BHAVANA",
    fullName: "Bhavana Reddy",
    role: "The Reluctant Bait",
    actorVibe: "Nervous, quick glances. Often holds a folder to her chest like defensive armor.",
    description: "A kind-hearted classmate who is coerced by Alex into participating in a psychological trap. Deeply guilt-ridden, she struggles with the realization that Alex is using her to break a fundamentally good person.",
    traits: [
      { name: "Conflict", value: 85 },
      { name: "Loyalty to Truth", value: 60 },
      { name: "Fear of Retaliation", value: 75 },
      { name: "Innocence", value: 70 }
    ],
    motivation: "To escape Alex’s toxic influence and warn Avinash before the psychological snare snaps shut.",
    accentColor: "amber",
    avatarIcon: "help-circle"
  },
  {
    id: "rao",
    name: "RAO",
    fullName: "Madhava Rao",
    role: "The Anchor (Father)",
    actorVibe: "Calm, calloused hands, silver hair. Speaks in slow, resonant parables. Exudes quiet strength.",
    description: "Avinash’s father. A retired railways supervisor who understands that a man's biggest opponent is never across the net, but inside his own mirror.",
    traits: [
      { name: "Emotional Wisdom", value: 98 },
      { name: "Patience", value: 95 },
      { name: "Grounded Reality", value: 90 },
      { name: "Compassion", value: 92 }
    ],
    motivation: "To teach his son that vulnerability is not a weakness, but the ultimate expression of courage.",
    accentColor: "cyan",
    avatarIcon: "user-check"
  }
];

export const INITIAL_SCENES: ScreenplayScene[] = [
  {
    id: "scene_1",
    sceneNumber: 1,
    act: "Act 1: Discipline & Conflict",
    slugline: "EXT. METROPOLITAN SOCCER ARENA - DUSK",
    actionIntro: "A blinding swarm of stadium lights cuts through the purple haze of evening. Wind whips across the pristine green pitch. AVINASH (21) stands dead center in a blue-and-gold kit. Around him, the universe is a blur of shouting fans and motion, but Avinash is completely still. He is adjusting his wrist tape, his breath shallow, a human island of absolute silence.",
    elements: [
      { id: "s1_el1", type: "action", text: "A shadow falls over him. ALEX (22), wearing the rival black jerseys, jogs past, kicking a stray football. The ball brushes Avinash's cleats. Alex stops, pivoting on his heels. He wears a grin that doesn't reach his eyes." },
      { id: "s1_el2", type: "dialogue", character: "ALEX", text: "Rao. Look at you. They say you don't sweat. They say you have ice water in those veins." },
      { id: "s1_el3", type: "action", text: "Avinash doesn't look up from his tape. His hands remain perfectly steady." },
      { id: "s1_el4", type: "dialogue", character: "AVINASH", text: "It's just thermodynamic efficiency, Alex. Less energy wasted on talking." },
      { id: "s1_el5", type: "parenthetical", text: "laughing, taking a step closer" },
      { id: "s1_el6", type: "dialogue", character: "ALEX", text: "Thermodynamics. Beautiful. But science doesn't save you when the structure collapses. You play like a machine, Avi. But machines don't have guts. They just have gears. And gears can be jammed." },
      { id: "s1_el7", type: "action", text: "Avinash finally raises his head. His eyes are cold, dark, and completely unreadable. He steps over the ball." },
      { id: "s1_el8", type: "dialogue", character: "AVINASH", text: "Try to jam them, then. Just make sure you can keep up with the RPM." }
    ],
    writerNotes: "This scene establishes Avinash's emotional armor. He uses technical, dry terminology as a shield. Alex relies on direct verbal provocation, trying to find an emotional trigger. The contrast between Avinash's stillness and Alex's restless movement sets the psychological dynamic.",
    pageNumber: 1
  },
  {
    id: "scene_2",
    sceneNumber: 2,
    act: "Act 1: Discipline & Conflict",
    slugline: "INT. ATHLETIC LOCKER ROOM - LATER",
    actionIntro: "Steam rises from the shower stalls, mixing with the scent of damp leather and liniment. The team is celebrating a high-pressure win, shouting, snapping towels. Avinash sits in the corner locker, stripping his shin guards with slow, deliberate movements. He is physically present but emotionally a million miles away.",
    elements: [
      { id: "s2_el1", type: "action", text: "The locker room door swings open with a loud BANG. Alex enters, flanked by two massive defenders. The celebration dies down instantly." },
      { id: "s2_el2", type: "dialogue", character: "ALEX", text: "You think that was a clean pass, Rao? In the eighty-fourth minute? You clipped my ankle. Everyone saw it." },
      { id: "s2_el3", type: "action", text: "Avinash stands up, sliding into his clean white shirt. He stands head and shoulders over the bench, refusing to match Alex's agitated posture." },
      { id: "s2_el4", type: "dialogue", character: "AVINASH", text: "The referee's whistle was silent, Alex. Your defense was out of position. Study the tape." },
      { id: "s2_el5", type: "parenthetical", text: "hissing, pointing a finger" },
      { id: "s2_el6", type: "dialogue", character: "ALEX", text: "I don't need tape to know when a coward is hiding behind the rules. You won't look me in the eye. You never look anyone in the eye. What are you so terrified we'll see in there?" }
    ],
    writerNotes: "Alex shifts his attack from performance to Avinash's personal demeanor. He calls him a 'coward hiding behind the rules' which hits close to Avinash's deep psychological defense structure. Avinash maintains complete cognitive control, but his physical stiffness indicates the pressure is building.",
    pageNumber: 8
  },
  {
    id: "scene_3",
    sceneNumber: 3,
    act: "Act 2: Trap & Suspension",
    slugline: "EXT. UNIVERSITY PRACTICE FIELDS - DAY",
    actionIntro: "Mid-season derby match. The atmosphere is radioactive. In a crucial transition, Alex slide-tackles Avinash from behind—a dangerously high boot. The impact is sickening. Avinash hits the turf hard. Rather than rolling in pain, he immediately stands up, his jaw clenched, a dormant volcano erupting. He grabs Alex by the collar.",
    elements: [
      { id: "s3_el1", type: "action", text: "The referee rushes in, blowing the whistle frantically. Players push and shove. Alex smirks, whispering into Avinash's ear while held by the collar." },
      { id: "s3_el2", type: "dialogue", character: "ALEX", text: "Come on. Hit me. Let everyone see the perfect student break." },
      { id: "s3_el3", type: "action", text: "Avinash's grip tightens. He raises his fist. But before he can strike, the REFEREE pulls him back and flashes a RED CARD to both of them." },
      { id: "s3_el4", type: "dialogue", character: "AVINASH", text: "He targeted my knee! It was intentional!" },
      { id: "s3_el5", type: "parenthetical", text: "sternly, pointing off the pitch" },
      { id: "s3_el6", type: "dialogue", character: "REFEREE", text: "Off! Both of you! Three-match suspension. Locker rooms, now!" },
      { id: "s3_el7", type: "action", text: "Alex walks off laughing, wiping mud from his jersey. Avinash stands frozen, staring at his hands in horror. The perfect record, stained. The self-control, breached." }
    ],
    writerNotes: "This is the turning point of Act 2. For the first time, Avinash lets his physical reaction bypass his mental guard. This lapse costs him a suspension, leaving him isolated and vulnerable to the next phase of Alex's psychological warfare.",
    pageNumber: 22
  },
  {
    id: "scene_4",
    sceneNumber: 4,
    act: "Act 2: Trap & Suspension",
    slugline: "INT. CAFE CORNER - NIGHT",
    actionIntro: "Rain beats a rhythmic, melancholic tattoo against the plate glass. Alex sits in a dark leather booth, nursing an espresso. BHAVANA (20) sits across from him, her fingers nervously shredding a paper napkin into tiny, snowy piles.",
    elements: [
      { id: "s4_el1", type: "dialogue", character: "ALEX", text: "It's simple, Bhavana. He's suspended. He's lonely. He has no friends because he treats people like numbers. You just need to be... a human being to him. Help him study. Let him talk." },
      { id: "s4_el2", type: "parenthetical", text: "hesitant, voice trembling" },
      { id: "s4_el3", type: "dialogue", character: "BHAVANA", text: "I don't like this, Alex. Avinash is quiet, but he's never done anything to you. Why are you so obsessed with breaking him?" },
      { id: "s4_el4", type: "action", text: "Alex leans forward, his face cutting into the warm amber light of the candle. His eyes are dead." },
      { id: "s4_el5", type: "dialogue", character: "ALEX", text: "Because he thinks he is above the mud, Bhavana. He thinks because his father was some honest railway worker and he gets top marks, he's clean. I want him dirty. Get close to him. Find his crack. Or I'll make sure your brother's sports scholarship paperwork... gets lost." },
      { id: "s4_el6", type: "action", text: "Bhavana looks down, swallowing hard. She nods slowly, a hostage to the trap." }
    ],
    writerNotes: "Alex establishes the emotional trap. He leverages Bhavana's vulnerability (her brother's scholarship) to target Avinash's loneliness. This highlights Alex's psychological malice: he doesn't just want to win; he wants to destroy Avinash's moral identity.",
    pageNumber: 35
  },
  {
    id: "scene_5",
    sceneNumber: 5,
    act: "Act 3: Break & Remembrance",
    slugline: "EXT. WET HIGHWAY - NIGHT",
    actionIntro: "A blinding flash of headlights. Tires screeching on wet asphalt. Avinash’s motorbike slips sideways, skidding out of control. Metal grinds against concrete. The world spins, dissolving into static and a dull, pulsing heartbeat.",
    elements: [
      { id: "s5_el1", type: "action", text: "FADE IN: INT. DISTRICT HOSPITAL - DAY. Clean, sterile white. The hum of a heart monitor. Avinash lies in bed, his leg heavily bandaged and elevated. He looks defeated, staring blankly at the acoustic tiles." },
      { id: "s5_el2", type: "action", text: "A young nurse in blue scrubs enters, holding a clipboard. It is RUKMINI (21). She keeps her head low, her hair partially covering her face. She reaches out to adjust his IV drip." },
      { id: "s5_el3", type: "dialogue", character: "AVINASH", text: "I don't need the pain meds. They slow down my cognitive processing." },
      { id: "s5_el4", type: "parenthetical", text: "softly, without looking up" },
      { id: "s5_el5", type: "dialogue", character: "RUKMINI", text: "Sometimes you need to slow down, Avinash. Otherwise, the body forces you to stop anyway." },
      { id: "s5_el6", type: "action", text: "Avinash frowns. Something about that voice—the slight lisp on the 's', the gentle cadence—sends a tremor through him. But he dismisses it. He is too tired to calculate." },
      { id: "s5_el7", type: "dialogue", character: "AVINASH", text: "I have a championship final in three weeks. I don't have time to slow down." }
    ],
    writerNotes: "Avinash's accident is a physical manifestation of his internal crash. Rukmini enters as his nurse, but she is actually Anjali. She speaks with a gentle wisdom that contrasts with the cold hospital room. This begins his mental and emotional healing process.",
    pageNumber: 55
  },
  {
    id: "scene_6",
    sceneNumber: 6,
    act: "Backstory: The Betrayal",
    slugline: "INT. 10TH STANDARD CLASSROOM - AFTERNOON (FLASHBACK)",
    actionIntro: "Sunlight streams through dusty windows. A group of rowdy boys has AVINASH (15, wearing thick glasses) cornered against the blackboard. They are passing his private journal around, reading his emotional, poetic confessions aloud, mocking his middle-class background.",
    elements: [
      { id: "s6_el1", type: "dialogue", character: "BOY 1", text: "Look at this! 'Your eyes are like the autumn lake, Anjali.' The nerd thinks he's a poet! Hey Anjali, did you write this together?" },
      { id: "s6_el2", type: "action", text: "Young ANJALI (15) stands near the door. She is wearing the school uniform, clutching her books. Young Avinash looks at her, his eyes pleading for a single word of support. He had given her his grandfather's silver chain just the day before." },
      { id: "s6_el3", type: "dialogue", character: "YOUNG AVINASH", text: "Anjali... please. Tell them." },
      { id: "s6_el4", type: "parenthetical", text: "flushed with embarrassment, looking away" },
      { id: "s6_el5", type: "dialogue", character: "YOUNG ANJALI", text: "I don't know why he wrote that. He's weird. He keeps following me around. I don't have anything to do with him!" },
      { id: "s6_el6", type: "action", text: "The classroom erupts in cruel laughter. Young Avinash's face drains of all color. He doesn't cry. His eyes turn to glass. He slowly takes off his glasses and folds them. Something inside him clicks shut, locked forever." }
    ],
    writerNotes: "The foundational trauma. Anjali's betrayal was not just a rejection; it was a public denial of his existence and feelings to protect her own social standing. This is why Avinash became 'thermodynamically efficient' and swore off emotional attachment.",
    pageNumber: 68
  },
  {
    id: "scene_7",
    sceneNumber: 7,
    act: "Family Arc: Grounded Truth",
    slugline: "INT. AVINASH'S HOME - VERANDA - EVENING",
    actionIntro: "The scent of filter coffee and jasmine. RAO (58) sits on a wooden swing, peeling a green orange with a pocket knife. Avinash sits on the steps, his cast resting on a stool, looking at the empty street.",
    elements: [
      { id: "s7_el1", type: "dialogue", character: "AVINASH", text: "I built everything on discipline, Nanna. I never let anyone in. I played the perfect game. And in ten seconds, Alex pulled me into his sewer and ruined it all." },
      { id: "s7_el2", type: "action", text: "Rao stops peeling. He cuts a slice of orange and offers it to Avinash. Avinash declines with a shake of his head. Rao eats it calmly." },
      { id: "s7_el3", type: "dialogue", character: "RAO", text: "A wall is very good at keeping the wind out, Avinash. But do you know what happens to a house with no wind? The air inside turns toxic. It rots the wooden pillars from the inside." },
      { id: "s7_el4", type: "parenthetical", text: "looking down, voice tight" },
      { id: "s7_el5", type: "dialogue", character: "AVINASH", text: "If I let them in, they tear me apart. You don't know what they did to me, Nanna." },
      { id: "s7_el6", type: "dialogue", character: "RAO", text: "I know. But holding onto that anger is like drinking poison and expecting your enemy to die. Alex didn't beat you, son. Your own fear of being hurt did. True victory isn't about never falling. It's about looking at your scars and realizing they are just maps of where you've been, not where you are going." }
    ],
    writerNotes: "The father provides the moral compass. He addresses the core metaphor of the house with closed windows (Avinash's emotional guard). He helps Avinash see that his rivalry with Alex is actually a battle with his own unresolved trauma.",
    pageNumber: 82
  },
  {
    id: "scene_8",
    sceneNumber: 8,
    act: "Act 4: Rise & Rebuilding",
    slugline: "EXT. SAND DUNES / UNIVERSITY GROUNDS - DAWN",
    actionIntro: "Avinash’s recovery montage. The cast is off. He is running on loose sand, his face twisted in physical agony but his eyes clear and focused. He falls, clutching his weak ankle. He breathes, remembers his father's words, and pushes himself back up. He is no longer training out of anger, but out of self-respect.",
    elements: [
      { id: "s8_el1", type: "action", text: "Rukmini stands on the edge of the dunes, holding a bottle of water. She watches him train. He jog-walks over, breathing heavily." },
      { id: "s8_el2", type: "dialogue", character: "AVINASH", text: "You don't have to follow me out here, Nurse Rukmini. My clinical rehab hours ended yesterday." },
      { id: "s8_el3", type: "parenthetical", text: "smiling gently, handing him the bottle" },
      { id: "s8_el4", type: "dialogue", character: "RUKMINI", text: "A good healer doesn't stop caring just because the paperwork is signed. You're running differently today, Avinash. You aren't stamping the ground like you want to break it." },
      { id: "s8_el5", type: "action", text: "Avinash takes a sip of water, looking out at the rising orange sun. A rare, genuine smile touches his lips." },
      { id: "s8_el6", type: "dialogue", character: "AVINASH", text: "I realized the ground isn't my enemy. It's just supporting me. I don't need to fight it anymore." }
    ],
    writerNotes: "The physical training reflects his emotional transition. He stops fighting his circumstances and starts accepting them. His relationship with Rukmini has softened his defensive walls, preparing him for the ultimate emotional revelation.",
    pageNumber: 95
  },
  {
    id: "scene_9",
    sceneNumber: 9,
    act: "Climax: Face the Mirror",
    slugline: "INT. UNIVERSITY SPORTS CLINIC - DAY",
    actionIntro: "The afternoon sun cuts a sharp golden diagonal across the training tables. Avinash is sitting, ice strapped to his ankle. Rukmini is leaning over him, gently adjusting the straps. She leans in close.",
    elements: [
      { id: "s9_el1", type: "action", text: "As she bends forward, her collar slips sideways. A delicate silver chain slides out, hanging in the light. Hanging from the chain is a small, distinctively scratched silver coin-pendant." },
      { id: "s9_el2", type: "action", text: "Avinash freezes. His entire body turns to stone. He knows that pendant. He spent three weeks of his pocket money in 10th grade to buy it. He reaches out, his hand trembling, and touches the silver coin." },
      { id: "s9_el3", type: "dialogue", character: "AVINASH", text: "Anjali..." },
      { id: "s9_el4", type: "action", text: "Rukmini gasps, pulling back, but his fingers are locked onto the metal. She looks at him, her eyes pooling with tears. The mask is shattered." },
      { id: "s9_el5", type: "dialogue", character: "RUKMINI", text: "Avi... I'm so sorry. I wanted to tell you. I changed my name, my life... I couldn't live with what I did to you. I saw you on the news, I saw how cold you became... I knew I was the one who built that cage around you." },
      { id: "s9_el6", type: "parenthetical", text: "voice quiet, cold, but shaking with ancient pain" },
      { id: "s9_el7", type: "dialogue", character: "AVINASH", text: "You spent three weeks pretending to nurse me... while being the very infection that ruined my life. Why? To watch me break again?" },
      { id: "s9_el8", type: "dialogue", character: "RUKMINI", text: "No! To help you heal! I kept the chain because I never stopped regretting that day. Please, Avinash. Look at me. I'm not that scared fifteen-year-old girl anymore." },
      { id: "s9_el9", type: "action", text: "Avinash slowly lets go of the chain. He stands up, his posture rigid. The emotional trap is fully sprung, but his face is strangely serene." },
      { id: "s9_el10", type: "dialogue", character: "AVINASH", text: "You're right, Rukmini. You aren't her. And I am no longer that boy who needed your validation to survive." }
    ],
    writerNotes: "The climax twist. The chain, which represents his past trauma, is revealed. Avinash confronts Anjali, but instead of exploding with anger (which is what his old self or Alex would expect), he achieves a level of calm finality, reclaiming his self-respect.",
    pageNumber: 108
  },
  {
    id: "scene_10",
    sceneNumber: 10,
    act: "Climax: Face the Mirror",
    slugline: "EXT. CHAMPIONSHIP STADIUM - FIELD - DAY",
    actionIntro: "The final match. 90th minute. Score is 1-1. The stadium is a roaring cauldron of noise. Avinash gets the ball at the edge of the box. Alex sprints toward him, slide-tackling with reckless aggression, trying to bait another red-card reaction.",
    elements: [
      { id: "s1_el1", type: "action", text: "Avinash doesn't dodge. With elegant, split-second foresight, he chips the ball lightly over Alex's outstretched leg. Alex crashes into the turf, eating grass. Avinash collects the ball, eyes locked on the goal." },
      { id: "s10_el2", type: "action", text: "The goalkeeper charges. Avinash calmly slots the ball into the top-right corner. The net bulges. The whistle blows: GOAL! THE MATCH IS WON." },
      { id: "s10_el3", type: "action", text: "The team erupts, mobbing Avinash. Alex sits on the grass, panting, staring at the sky in complete disbelief. His psychological trap has completely evaporated under the heat of Avinash's absolute composure." },
      { id: "s10_el4", type: "action", text: "Avinash walks over to Alex, extending a hand. Not in mock pity, but in genuine peace." },
      { id: "s10_el5", type: "dialogue", character: "AVINASH", text: "Good game, Alex. You played with intensity. But games are won on the grass, not in the mind." },
      { id: "s10_el6", type: "action", text: "Alex stares at the hand, then slowly looks away, defeated by a strength he cannot comprehend." }
    ],
    writerNotes: "The final sports climax. Avinash wins because he has conquered his emotional triggers. He doesn't mock Alex; he offers a handshake, showing he has transcended the petty rivalry. He is completely free.",
    pageNumber: 115
  },
  {
    id: "scene_11",
    sceneNumber: 11,
    act: "Ending: Self-Respect & Walking Away",
    slugline: "EXT. STADIUM EXIT - NIGHT",
    actionIntro: "The crowds have dispersed. A gentle, cooling breeze sweeps through the concrete pillars of the stadium. Avinash walks out carrying his kitbag. Standing by the iron gates is Rukmini. She is wearing the silver chain on the outside of her jacket now, looking at him with hopeful, tear-stained eyes.",
    elements: [
      { id: "s11_el1", type: "dialogue", character: "RUKMINI", text: "You did it, Avi. You won. And you did it with so much grace. Does this mean... is there a chance we can start over? Just as friends? No secrets." },
      { id: "s11_el2", type: "action", text: "Avinash stops. He looks at her—really looks at her. He sees the regret, the beauty, and the ghosts of his 10th-grade classroom. He feels no anger, only a profound, liberating clarity." },
      { id: "s11_el3", type: "dialogue", character: "AVINASH", text: "I forgive you, Anjali. Truly. You helped me survive these past few weeks, and for that, I am grateful." },
      { id: "s11_el4", type: "parenthetical", text: "smiling, a tear escaping her eye" },
      { id: "s11_el5", type: "dialogue", character: "RUKMINI", text: "So... can I walk with you?" },
      { id: "s11_el6", type: "action", text: "Avinash shakes his head gently. He takes a step back, drawing a clean line between his past and his future." },
      { id: "s11_el7", type: "dialogue", character: "AVINASH", text: "Forgiveness doesn't mean restoration, Rukmini. It just means I'm letting go of the weight. But some chapters are meant to end so that others can begin. Take care of yourself." },
      { id: "s11_el8", type: "action", text: "He turns. Walking toward him from the parking lot are his parents, Rao and Sumati, waving with proud, warm smiles. Avinash jogs over to them, throwing his arms around his father's shoulders." },
      { id: "s11_el9", type: "action", text: "Rukmini watches them walk away into the soft golden streetlights, clutching the silver chain. She is crying, but she is smiling. The cage is empty. Avinash is finally free." },
      { id: "s11_el10", type: "action", text: "FADE OUT. THE END." }
    ],
    writerNotes: "The ultimate resolution of the screenplay's theme. True strength is self-respect. Avinash forgives Anjali, releasing his own bitterness, but refuses to compromise his boundaries just for emotional comfort. He walks away with his true anchors—his family.",
    pageNumber: 120
  }
];
