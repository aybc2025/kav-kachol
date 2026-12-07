// English lesson text. Same unit ids and the same number of steps as content/lessons/*.js.
// Only text lives here: scene geometry stays in the Hebrew source files and is shared.
// `labels` replaces the text of the step's scene labels, in order; `figureLabel` the scoreboard caption.
export default {
  basics: {
    steps: [
      {
        heading: "One goal: get the puck in",
        body: "Two teams try to put a black rubber [[term:puck|puck]] into the other team's net, using a [[term:stick|stick]]. The team that scores more goals wins. In every diagram here the blue team attacks to the left.",
      },
      {
        heading: "Six on the ice",
        body: "Each team has five skaters and a [[term:goalie|goaltender]] on the ice: three forwards — a [[term:center|center]] and two [[term:winger|wingers]] — and two [[term:defenseman|defensemen]]. Only the goalie may catch the puck and hold it.",
        labels: ["Forwards", "Defense", "Goalie"],
      },
      {
        heading: "Three periods of 20 minutes",
        body: "The game has three 20-minute [[term:period|periods]], with a break between them. The clock stops at every whistle, so a real game takes about two and a half hours. The teams switch ends each period.",
      },
      {
        heading: "Changing on the fly",
        body: "Players swap every 40-60 seconds, even in the middle of play — that's a [[term:line-change|line change]]. The player coming off has to get close to the bench before the replacement steps on. If there are too many players on the ice, the team is penalised for [[term:too-many-men|too many men]].",
        labels: ["Benches"],
      },
      {
        heading: "Body contact is allowed — but not all of it",
        body: "In the NHL you may [[term:body-check|body-check]] the player who has the puck, with the shoulder or hip. Hits to the head, pushes from behind into the boards, and stick blows are not allowed — those draw penalties, which we cover in unit 6.",
      },
    ],
    iihfNote: "Most hockey rinks in Europe are wider than NHL rinks, so there is more room to play with the puck.",
  },

  rink: {
    steps: [
      {
        heading: "A rink with round corners",
        body: "An NHL [[term:rink|rink]] is 200 by 85 feet — about 61 by 26 metres — surrounded by [[term:boards|boards]] and glass. The corners are rounded, so the puck rolls around them. Play continues behind the net, too.",
        labels: ["200 ft (61 m)"],
      },
      {
        heading: "Three zones",
        body: "The two [[term:blue-line|blue lines]] divide the rink into three: the [[term:offensive-zone|offensive zone]] by the opponent's net, the [[term:neutral-zone|neutral zone]] in the middle, and the [[term:defensive-zone|defensive zone]] by your own net. The same zone is offence for one team and defence for the other.",
        labels: ["Blue team's attack", "Neutral", "Blue team's defence"],
      },
      {
        heading: "The red line",
        body: "The [[term:red-line|center red line]] runs across the middle of the rink. It matters mostly for the [[term:icing|icing]] rule: was the puck shot from your half or from the opponent's half?",
      },
      {
        heading: "The blue lines",
        body: "The blue lines are the entrance to the offensive zone. The [[term:offside|offside]] rule checks exactly what happened when the puck crossed the blue line. The puck counts as inside the zone only once all of it has crossed the line.",
      },
      {
        heading: "The goal line and the crease",
        body: "The thin red [[term:goal-line|goal line]] runs between the two goalposts. In front of it is the blue-painted [[term:crease|crease]] — the goalie's space. An attacker who interferes with the goalie in the crease can cause a goal to be disallowed.",
      },
      {
        heading: "Nine faceoff dots",
        body: "Nine [[term:faceoff-dot|faceoff dots]] are marked on the ice: one in the center, four in the neutral zone, and two in each end zone, inside the red circles. Whenever play stops, it restarts at one of them.",
      },
    ],
  },

  faceoff: {
    steps: [
      {
        heading: "How play starts",
        body: "Every period, and every restart after a goal, begins with a [[term:faceoff|faceoff]] at the center dot: the referee drops the puck between the sticks of the two [[term:center|centers]], and each tries to win it back to their teammates.",
      },
      {
        heading: "Only two in the circle",
        body: "During a faceoff only the two players taking it are inside the circle. Everyone else stands outside, on their own side. A player who moves too early is replaced by a teammate, and a second violation by the same team on the same faceoff is a 2-minute penalty.",
      },
      {
        heading: "Where play restarts",
        body: "After a stoppage, the faceoff is held at the dot nearest to where play stopped. Sometimes the rules decide where: after [[term:icing|icing]] — in the defensive zone of the team that iced the puck; after [[term:offside|offside]] — in the neutral zone; and after a penalty is called — usually in the defensive zone of the penalised team.",
      },
      {
        heading: "Why it matters",
        body: "The team that wins the faceoff gets the puck. A faceoff in the offensive zone is a chance for an immediate shot, which is why teams send their best faceoff taker there.",
      },
    ],
  },

  offside: {
    steps: [
      {
        heading: "The puck must enter first",
        body: "An attacking player can't enter the [[term:offensive-zone|offensive zone]] before the puck. Here number 9 is already inside and the puck hasn't yet crossed the [[term:blue-line|blue line]] — whistle.",
      },
      {
        heading: "The skates decide",
        body: "What counts is the position of the skates — not the body, not the stick. If even one skate is on the line or behind it when the puck fully crosses the line, it's not offside. A skate lifted in the air above the line still counts as “on the line”.",
      },
      {
        heading: "The player carrying the puck",
        body: "A player who carries the puck in with the stick, under control, is not offside even if the skates cross the line before the puck — for example when skating backwards. Since 2025-26 the rule explicitly requires possession and control with the stick, so kicking the puck forward with a skate isn't enough.",
      },
      {
        heading: "Delayed offside",
        body: "Sometimes the puck enters the zone while an attacker is already inside, but no attacker touches it. That's a [[term:delayed-offside|delayed offside]]: the linesman raises an arm, and all attackers must leave the zone and touch the blue line ([[term:tag-up|tag up]]). If one of them touches the puck before that — whistle.",
      },
      {
        heading: "After the whistle",
        body: "After a regular offside, the faceoff is in the neutral zone, near the blue line. If the officials think the attackers caused the offside on purpose, the faceoff moves to their defensive zone. And if a goal was scored after an offside the officials missed, the other team's coach can request a video review ([[term:coaches-challenge|Coach's Challenge]]).",
      },
    ],
  },

  icing: {
    steps: [
      {
        heading: "What is icing",
        body: "[[term:icing|Icing]] is when a team shoots the puck from its own half — from behind the [[term:red-line|center red line]] — and it crosses the opponent's [[term:goal-line|goal line]] without anyone touching it. The rule stops a team from simply sending the puck far away to run down the clock.",
      },
      {
        heading: "Hybrid icing",
        body: "In the NHL the linesman doesn't whistle right away. The linesman checks who would reach the line of the [[term:faceoff-dot|faceoff dots]] in the end zone first: if the other team's player is ahead, it's a whistle and icing. If the attacker is ahead, play continues. That's [[term:hybrid-icing|hybrid icing]], and it exists to prevent dangerous collisions near the boards.",
        labels: ["Faceoff dot line"],
      },
      {
        heading: "The penalty: no changes",
        body: "A team that iced the puck may not change players before the faceoff, which is held in its own defensive zone. The tired players stay on the ice against a fresh unit — that's the real penalty. The other team also chooses which of the two circles the faceoff is held in.",
      },
      {
        heading: "When it isn't icing",
        body: "A team playing [[term:short-handed|short-handed]] because of a penalty may shoot the puck down the ice — no icing. There is also no icing when the puck goes into the net (that's just a goal), when the linesman thinks the other team could have reached it, or when the goalie leaves the crease toward it.",
        labels: ["4 on 5"],
      },
    ],
  },

  penalties: {
    steps: [
      {
        heading: "Minor penalty — 2 minutes",
        body: "For most infractions the player goes to the [[term:penalty-box|penalty box]] for 2 minutes — a [[term:minor|minor penalty]]. His team plays [[term:short-handed|short-handed]], and the opponent has a [[term:power-play|power play]], 5 on 4. If the opponent scores on the power play, the penalty ends right away.",
        labels: ["5 on 4"],
      },
      {
        heading: "Double minor — 4 minutes",
        body: "A more serious infraction, such as [[term:high-sticking|high-sticking]] that causes an injury, earns a [[term:double-minor|double minor]]: two 2-minute penalties back to back. A power-play goal ends only the part that is running at that moment.",
        figureLabel: "Double minor",
      },
      {
        heading: "Major penalty — 5 minutes",
        body: "A [[term:major|major penalty]] is given for dangerous infractions and for [[term:fighting|fighting]]. The player serves the full 5 minutes, even if the opponent scores several goals in the meantime. For an especially dangerous infraction the player is also ejected from the game.",
        figureLabel: "Major penalty",
      },
      {
        heading: "10-minute misconduct",
        body: "A [[term:misconduct|misconduct]] is a personal penalty: the player sits for 10 minutes, but the team does not play short-handed — another player takes the place. A [[term:game-misconduct|game misconduct]] means the player doesn't return for the rest of the game.",
        figureLabel: "Misconduct",
      },
      {
        heading: "Delayed penalty",
        body: "When an infraction is committed against the team that has the puck, the referee raises an arm and doesn't whistle — a [[term:delayed-penalty|delayed penalty]]. Play continues until the offending team touches the puck. Meanwhile the other team pulls its goalie for an [[term:extra-attacker|extra attacker]], because it has nothing to lose.",
      },
      {
        heading: "Penalty shot",
        body: "A player who breaks in alone on the goal, with no defender ahead, and is fouled from behind gets a [[term:penalty-shot|penalty shot]]: the shooter starts from center ice with the puck and faces the goalie alone.",
      },
      {
        heading: "4 on 4, 5 on 3",
        body: "If two players, one from each team, are penalised together, play is 4 on 4. If one team gets two penalties, it's 5 on 3. A team never goes below three skaters; any further penalty waits in line.",
        labels: ["5 on 3"],
      },
      {
        heading: "The infractions you'll hear most",
        body: "[[term:tripping|Tripping]], [[term:hooking|hooking]], [[term:slashing|slashing]], [[term:holding|holding]], [[term:interference|interference]], [[term:cross-checking|cross-checking]], [[term:high-sticking|high-sticking]] and [[term:roughing|roughing]]. There are technical penalties too: [[term:too-many-men|too many men]] and [[term:delay-of-game|delay of game]] — for example when a defenseman shoots the puck from his defensive zone straight over the glass. Every term here opens an explanation.",
        figureLabel: "Most infractions",
      },
    ],
    iihfNote: "In the IIHF a fight ends in a game misconduct. In the NHL it is usually “only” a 5-minute major.",
  },

  goals: {
    steps: [
      {
        heading: "All of the puck over the line",
        body: "A goal counts only when the whole puck has crossed the [[term:goal-line|goal line]] — between the posts and under the crossbar. A puck that is still touching the line isn't a goal.",
      },
      {
        heading: "Kicking",
        body: "The puck may hit an attacker's skate and go in. But if the attacker makes a clear kicking motion and puts it in — no goal.",
      },
      {
        heading: "High stick",
        body: "An attacker who hits the puck out of the air with a stick above the height of the crossbar — about 4 feet (1.2 m) — can't score that way. The goal doesn't count.",
      },
      {
        heading: "Goaltender interference",
        body: "An attacker who enters the [[term:crease|crease]] and stops the goalie from moving or making a save commits [[term:goaltender-interference|goaltender interference]], and the goal is disallowed. If a defenseman pushed the attacker in, it isn't held against him.",
      },
      {
        heading: "Hand pass",
        body: "You may catch the puck or knock it down with your hand, but you may not pass it to a teammate by hand — except inside your own defensive zone. A goal put in by hand never counts. Since 2025-26, if the puck merely hits a hand by accident and gives no advantage, play isn't whistled.",
      },
      {
        heading: "Video review",
        body: "Every NHL goal is reviewed at the league's situation room in Toronto. In addition, a coach can request a [[term:coaches-challenge|video review]] of an opponent's goal if the coach thinks there was offside, goaltender interference or a stoppage the officials missed. But there's a risk: if the call stands, the coach's team gets a 2-minute penalty.",
        figureLabel: "Failed challenge",
      },
    ],
  },

  overtime: {
    steps: [
      {
        heading: "Tied after 60 minutes",
        body: "In the regular season, a tied game goes to a 5-minute [[term:overtime|overtime]] — 3 on 3 only, with [[term:sudden-death|sudden death]]: the first team to score wins and the game ends immediately.",
        labels: ["3 on 3"],
      },
      {
        heading: "Shootout",
        body: "If there's still no goal in overtime, it goes to a [[term:shootout|shootout]]. Three players from each team take turns going alone against the goalie. If it's still tied, they continue pair by pair until one scores and the other doesn't.",
      },
      {
        heading: "No shootout in the playoffs",
        body: "In the [[term:playoffs|playoffs]] there is no 3 on 3 and no shootout. Teams play full 20-minute overtime periods, 5 on 5, until the first goal. That's how games with five and six overtime periods happened.",
      },
      {
        heading: "Points in the standings",
        body: "A win is worth 2 points in the standings. A loss in overtime or a shootout is worth one point, and a regulation loss is zero. From 2026-27 each team plays 84 regular-season games, and 16 teams make the playoffs.",
      },
    ],
    iihfNote:
      "The IIHF standings work differently: 3 points for a regulation win, 2 for a win in overtime or a shootout, and 1 for a loss in either.",
  },

  signals: {
    steps: [
      {
        heading: "Two kinds of officials",
        body: "On the ice there are two referees, with an orange band on the sleeve, who call penalties and goals. Alongside them are two linesmen, who handle [[term:offside|offside]], [[term:icing|icing]] and most faceoffs. Every call comes with a set hand signal, so viewers at home know what was called.",
      },
      {
        heading: "The raised arm",
        body: "A straight arm above the head means a [[term:delayed-penalty|delayed penalty]]: the referee hasn't whistled yet. If you see the goalie skating to the bench at that moment — this is exactly why.",
      },
      {
        heading: "Goal or washout",
        body: "Pointing into the net confirms a goal. A “wiping” motion with both arms out to the sides is the opposite: no goal. Linesmen use the same motion to show there's no icing or offside and that play continues.",
      },
      {
        heading: "Tripping",
        body: "A hand chop on the leg below the knee — [[term:tripping|tripping]]. It's one of the most common infractions.",
      },
      {
        heading: "Hooking and slashing",
        body: "A pulling motion toward the stomach is [[term:hooking|hooking]] — “catching” an opponent with the stick blade. One hand “chopping” the other forearm is [[term:slashing|slashing]] — hitting with the stick.",
      },
      {
        heading: "High-sticking",
        body: "Two fists one above the other, by the head — [[term:high-sticking|high-sticking]]. If the opponent is injured, it's usually a double minor.",
      },
      {
        heading: "Holding and interference",
        body: "One hand gripping the other wrist is [[term:holding|holding]]. Arms crossed in an X in front of the chest is [[term:interference|interference]] — blocking a player who doesn't have the puck.",
      },
      {
        heading: "Icing",
        body: "A linesman who crosses the arms on the chest is signalling [[term:icing|icing]]. On the “Referees” screen in the menu you can see all the signals in one place.",
      },
    ],
  },
};
