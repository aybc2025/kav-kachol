// English quiz text, by question id. Option order matches the Hebrew source, so `answer` is shared.
const TF = ["True", "False"];
const GOAL = ["Goal", "No goal"];
const OFFSIDE = ["Offside", "Onside"];
const ICING = ["Icing", "No icing"];

export const QUIZ_EN = {
  // basics
  "basics-1": { prompt: "How many players does each team normally have on the ice?", options: ["5", "6", "7", "11"], explain: "Five skaters and a goalie." },
  "basics-2": { prompt: "How long is each period in the NHL?", options: ["15 minutes", "20 minutes", "30 minutes", "45 minutes"], explain: "Three periods of 20 minutes. The clock stops at every whistle." },
  "basics-3": { prompt: "Players may be changed without play stopping.", options: TF, explain: "Changes on the fly are a normal part of hockey." },
  "basics-4": { prompt: "What happens when a team has too many players on the ice?", options: ["Nothing", "A faceoff at center ice", "A 2-minute penalty", "The last goal is disallowed"], explain: "It's a minor penalty for “too many men”." },
  "basics-5": { prompt: "In the NHL you may hit a player who has the puck with your shoulder.", options: TF, explain: "A legal body check is allowed. A hit to the head or a push from behind is not." },
  "basics-6": { prompt: "Who makes up the three forwards?", options: ["A center and two wingers", "Three centers", "A center and two defensemen", "A goalie and two wingers"], explain: "A center in the middle and a winger on each side." },
  "basics-7": { prompt: "Who may catch the puck and hold it?", options: ["Only the goalie", "Only the center", "Any player", "Nobody"], explain: "A skater can catch it but must drop it right away. Only the goalie may hold it." },

  // rink
  "rink-1": { prompt: "What divides the rink into three zones?", options: ["The red line", "The two blue lines", "The goal lines", "The faceoff circles"], explain: "The blue lines separate the end zones from the neutral zone." },
  "rink-2": { prompt: "Which zone is the puck in? Blue attacks to the left.", options: ["Blue team's offensive zone", "The neutral zone", "Blue team's defensive zone"], explain: "The puck is between the left blue line and the left net — blue team's offensive zone." },
  "rink-3": { prompt: "How many faceoff dots are there on the ice?", options: ["5", "7", "9", "11"], explain: "One in the center, four in the neutral zone, and two in each end zone." },
  "rink-4": { prompt: "What is painted blue in front of the net?", options: ["The penalty box", "The crease", "The offensive zone", "The red line"], explain: "The crease — the goalie's protected area." },
  "rink-5": { prompt: "Which line matters most for the icing rule?", options: ["The blue line", "The red line", "The boards line", "The center circle"], explain: "Icing depends on whether the puck was shot from behind the red line." },
  "rink-6": { prompt: "You may play the puck behind the net.", options: TF, explain: "The puck is in play anywhere inside the boards." },
  "rink-7": { prompt: "When is the puck considered inside the offensive zone?", options: ["When it touches the blue line", "When it has completely crossed the blue line", "When it crosses the red line", "When an attacker touches it"], explain: "As long as it touches the line, it isn't inside yet." },

  // faceoff
  "faceoff-1": { prompt: "Where is the faceoff held after a goal?", options: ["At the center dot", "In the zone of the team that conceded", "In the zone of the team that scored", "By the net"], explain: "After every goal, play restarts at center ice." },
  "faceoff-2": { prompt: "Who is inside the faceoff circle when the puck is dropped?", options: ["All five skaters", "Only the two players taking the faceoff", "The centers and the goalies", "Anyone who wants"], explain: "Everyone else stands outside the circle, on their own side." },
  "faceoff-3": { prompt: "What happens to a player who moves too early on a faceoff?", options: ["A 2-minute penalty", "The player is replaced by a teammate", "The team loses the puck", "Nothing"], explain: "For the first violation the player is replaced. For the second there's a penalty." },
  "faceoff-4": { prompt: "Where is the faceoff held after icing?", options: ["At center ice", "In the defensive zone of the team that iced", "In the defensive zone of the other team", "In the neutral zone"], explain: "The team that iced the puck is “punished” with a faceoff near its own net." },
  "faceoff-5": { prompt: "Where is the faceoff held after a regular offside?", options: ["In the neutral zone", "In the offensive zone", "Always at center", "In the attackers' defensive zone"], explain: "At a dot in the neutral zone, near the blue line." },
  "faceoff-6": { prompt: "A second violation by the same team on the same faceoff leads to...", options: ["A warning", "A 2-minute penalty", "A penalty shot", "A goalie change"], explain: "A minor penalty for delay of game." },

  // offside
  "offside-1": { prompt: "Offside or not?", options: OFFSIDE, explain: "Number 22's skate is touching the blue line when the puck crosses — that's “on the line”, so no offside." },
  "offside-2": { prompt: "Offside or not?", options: OFFSIDE, explain: "Number 9 is already in the offensive zone before the puck crossed the line." },
  "offside-3": { prompt: "What decides whether a player is offside?", options: ["The position of the stick", "The position of the skates", "The position of the head", "The position of the body"], explain: "Only the skates. One skate on the line or behind it is enough." },
  "offside-4": { prompt: "Number 9 carries the puck with the stick and skates backwards. Offside or not?", options: OFFSIDE, explain: "A player who carries the puck in with the stick and under control is not offside." },
  "offside-5": { prompt: "On a delayed offside, what must the attackers do?", options: ["Wait for the whistle", "Leave the zone and touch the blue line", "Change players", "Touch the puck quickly"], explain: "Tag up: everyone leaves and touches the line, and only then does play carry on as normal." },
  "offside-6": { prompt: "A skate lifted in the air above the blue line counts as...", options: ["Inside the zone — offside", "On the line — not offside"], explain: "The skate doesn't have to touch the ice, it just can't cross the line." },
  "offside-7": { prompt: "A goal is scored after an offside the officials missed. What can the other team do?", options: ["Nothing", "Request a video review", "Get a penalty shot", "Demand a re-faceoff"], explain: "A Coach's Challenge — and if the review doesn't change the call, they get a penalty." },

  // icing
  "icing-1": { prompt: "Number 5 shoots the puck from the blue team's own half. Nobody touches it. Icing or not?", options: ICING, explain: "It was shot from behind the red line and crossed the goal line untouched." },
  "icing-2": { prompt: "This time number 5 is already past the red line. Icing or not?", options: ICING, explain: "The puck was shot from the opponent's half, so there's no icing." },
  "icing-3": { prompt: "A short-handed team shoots the puck the length of the ice. What happens?", options: ["Icing", "No icing — it's allowed", "A penalty", "A faceoff at center"], explain: "A short-handed team may ice the puck." },
  "icing-4": { prompt: "What is a team that iced the puck not allowed to do?", options: ["Change players", "Hold the stick in one hand", "Play with the goalie", "Score from the faceoff"], explain: "The tired players stay on the ice." },
  "icing-5": { prompt: "On hybrid icing, what does the linesman check?", options: ["Who will reach the faceoff-dot line first", "Who touched the puck last", "How fast the puck is moving", "Whether the goalie moved"], explain: "If the defender is ahead in the race — whistle. If the attacker is — play continues." },
  "icing-6": { prompt: "A puck shot from your own half goes into the opponent's net. What is it?", options: ["Icing", "A goal"], explain: "A goal is a goal, from anywhere on the ice." },
  "icing-7": { prompt: "Why does the icing rule exist?", options: ["So teams can't run down the clock by shooting the puck away", "To protect the goalie", "To shorten the game", "To prevent fights"], explain: "Without the rule, a leading team could just keep sending the puck down the ice." },

  // penalties
  "penalties-1": { prompt: "How long is a minor penalty?", options: ["1 minute", "2 minutes", "5 minutes", "10 minutes"], explain: "A minor penalty is 2 minutes in the penalty box." },
  "penalties-2": { prompt: "The opponent scores during a minor penalty. What happens to the penalty?", options: ["It runs to the end", "It ends immediately", "It is doubled", "It passes to another player"], explain: "A power-play goal ends a minor penalty." },
  "penalties-3": { prompt: "The opponent scores during a major penalty. What happens to the penalty?", options: ["It ends immediately", "It runs the full 5 minutes", "It's shortened to 2 minutes"], explain: "A major penalty doesn't end on a goal." },
  "penalties-4": { prompt: "During a 10-minute misconduct, the team plays...", options: ["Short-handed", "At full strength"], explain: "A misconduct is a personal penalty. Another player takes the place." },
  "penalties-5": { prompt: "The referee raises an arm but doesn't whistle. What does it mean?", options: ["Offside", "A delayed penalty", "A goal", "A timeout"], explain: "The referee will whistle when the offending team touches the puck." },
  "penalties-6": { prompt: "Two players from the same team are in the penalty box. How many skaters does it have left?", options: ["2", "3", "4", "5"], explain: "5 on 3. Never fewer than three." },
  "penalties-7": { prompt: "A player breaks in alone on the net and is tripped from behind. What can the referee call?", options: ["A faceoff", "A penalty shot", "A warning", "An automatic goal"], explain: "A penalty shot: alone against the goalie." },
  "penalties-8": { prompt: "A defenseman shoots the puck from the defensive zone straight over the glass. What's called?", options: ["Nothing", "Delay of game — 2 minutes", "Icing", "A misconduct"], explain: "It's a minor penalty for delay of game." },

  // goals
  "goals-1": { prompt: "The puck is still touching the goal line. Goal or not?", options: GOAL, explain: "The whole puck has to cross the line." },
  "goals-2": { prompt: "An attacker makes a clear kicking motion, and the puck goes in.", options: GOAL, explain: "A deliberate kick disallows the goal." },
  "goals-3": { prompt: "The puck hit the skate of an attacker who was standing still, and went in.", options: GOAL, explain: "Without a kicking motion, the goal counts." },
  "goals-4": { prompt: "Number 17 is standing in the crease and bumps the goalie as the shot is taken. Goal or not?", options: GOAL, explain: "Goaltender interference disallows the goal." },
  "goals-5": { prompt: "A coach requested a video review and the goal stood. What happens?", options: ["Nothing", "His team gets a 2-minute penalty", "The goal is disallowed anyway", "The coach is ejected"], explain: "A failed challenge costs a delay-of-game penalty." },
  "goals-6": { prompt: "You may pass the puck by hand to a teammate inside your team's defensive zone.", options: TF, explain: "Only there. Anywhere else a hand pass is whistled." },
  "goals-7": { prompt: "A goal scored with a stick above the height of the crossbar...", options: ["Counts", "Doesn't count"], explain: "A high stick disallows the goal." },

  // overtime
  "overtime-1": { prompt: "How many skaters does each team have in regular-season overtime?", options: ["3", "4", "5"], explain: "3 on 3, plus a goalie for each team." },
  "overtime-2": { prompt: "How long is overtime in the regular season?", options: ["5 minutes", "10 minutes", "20 minutes"], explain: "5 minutes of sudden death." },
  "overtime-3": { prompt: "What happens in the playoffs after 60 tied minutes?", options: ["A shootout", "20-minute overtimes, 5 on 5, until a goal", "5 minutes of 3 on 3", "The game ends in a tie"], explain: "In the playoffs they play until someone scores." },
  "overtime-4": { prompt: "How many points does a team get for losing a shootout?", options: ["0", "1", "2"], explain: "A loss in overtime or a shootout is worth one point." },
  "overtime-5": { prompt: "How many players from each team shoot in the first round of the shootout?", options: ["1", "3", "5"], explain: "Three, and then pair by pair." },
  "overtime-6": { prompt: "How many regular-season games does each team play from 2026-27?", options: ["82", "84", "88"], explain: "84 — the first increase since the 1990s." },
  "overtime-7": { prompt: "In the IIHF, a regulation win is worth...", options: ["2 points", "3 points"], explain: "In the IIHF: 3 for a regulation win, 2 for a win in overtime." },

  // signals
  "signals-1": { prompt: "What is this signal?", options: ["Delayed penalty", "Goal", "Timeout", "Offside"], explain: "A straight arm above the head — delayed penalty." },
  "signals-2": { prompt: "What is this signal?", options: ["Goal", "Washout", "Icing", "Fighting"], explain: "A “wiping” motion to the sides: no goal, or play on." },
  "signals-3": { prompt: "What is this signal?", options: ["Tripping", "High-sticking", "Holding", "Roughing"], explain: "A hand chop on the leg below the knee." },
  "signals-4": { prompt: "What is this signal?", options: ["Misconduct", "Hooking", "Delayed penalty", "Icing"], explain: "Hands on the hips — 10 minutes." },
  "signals-5": { prompt: "What is this signal?", options: ["Holding", "High-sticking", "Slashing", "Interference"], explain: "Two fists one above the other, near the head." },
  "signals-6": { prompt: "What is this signal?", options: ["Penalty shot", "Goal", "Washout", "Interference"], explain: "Arms crossed above the head." },
  "signals-7": { prompt: "What is this signal?", options: ["Interference", "Icing", "Holding", "Offside"], explain: "A linesman crossing the arms on the chest." },
};
