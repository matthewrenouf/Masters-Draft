"use client";

import { useState, useEffect, useCallback } from "react";

const MASTERS_PLAYERS = [
  { id: 1, name: "Jon Rahm", rank: 1 },
  { id: 2, name: "Ludvig Åberg", rank: 2 },
  { id: 3, name: "Scottie Scheffler", rank: 3 },
  { id: 4, name: "Cameron Young", rank: 4 },
  { id: 5, name: "Matt Fitzpatrick", rank: 5 },
  { id: 6, name: "Xander Schauffele", rank: 6 },
  { id: 7, name: "Bryson DeChambeau", rank: 7 },
  { id: 8, name: "Rory McIlroy", rank: 8 },
  { id: 9, name: "Min Woo Lee", rank: 9 },
  { id: 10, name: "Patrick Reed", rank: 10 },
  { id: 11, name: "Hideki Matsuyama", rank: 11 },
  { id: 12, name: "Akshay Bhatia", rank: 12 },
  { id: 13, name: "Collin Morikawa", rank: 13 },
  { id: 14, name: "Brooks Koepka", rank: 14 },
  { id: 15, name: "Jacob Bridgeman", rank: 15 },
  { id: 16, name: "Tommy Fleetwood", rank: 16 },
  { id: 17, name: "Chris Gotterup", rank: 17 },
  { id: 18, name: "Jordan Spieth", rank: 18 },
  { id: 19, name: "Nicolai Højgaard", rank: 19 },
  { id: 20, name: "Adam Scott", rank: 20 },
  { id: 21, name: "Justin Rose", rank: 21 },
  { id: 22, name: "Si Woo Kim", rank: 22 },
  { id: 23, name: "Jake Knapp", rank: 23 },
  { id: 24, name: "Russell Henley", rank: 24 },
  { id: 25, name: "Shane Lowry", rank: 25 },
  { id: 26, name: "Viktor Hovland", rank: 26 },
  { id: 27, name: "Corey Conners", rank: 27 },
  { id: 28, name: "Cameron Smith", rank: 28 },
  { id: 29, name: "Gary Woodland", rank: 29 },
  { id: 30, name: "Justin Thomas", rank: 30 },
  { id: 31, name: "Patrick Cantlay", rank: 31 },
  { id: 32, name: "Tony Finau", rank: 32 },
  { id: 33, name: "Sahith Theegala", rank: 33 },
  { id: 34, name: "Tom Kim", rank: 34 },
  { id: 35, name: "Ryan Gerard", rank: 35 },
  { id: 36, name: "Keegan Bradley", rank: 36 },
  { id: 37, name: "J.J. Spaun", rank: 37 },
  { id: 38, name: "Maverick McNealy", rank: 38 },
  { id: 39, name: "Denny McCarthy", rank: 39 },
  { id: 40, name: "Sepp Straka", rank: 40 },
  { id: 41, name: "Haotong Li", rank: 41 },
  { id: 42, name: "Sam Stevens", rank: 42 },
  { id: 43, name: "Nick Taylor", rank: 43 },
  { id: 44, name: "Ryan Fox", rank: 44 },
  { id: 45, name: "Ben Griffin", rank: 45 },
  { id: 46, name: "Tyrrell Hatton", rank: 46 },
  { id: 47, name: "Carlos Ortiz", rank: 47 },
  { id: 48, name: "Jason Day", rank: 48 },
  { id: 49, name: "Kurt Kitayama", rank: 49 },
  { id: 50, name: "Wyndham Clark", rank: 50 },
  { id: 51, name: "Alex Noren", rank: 51 },
  { id: 52, name: "Casey Jarvis", rank: 52 },
  { id: 53, name: "Sam Burns", rank: 53 },
  { id: 54, name: "Harris English", rank: 54 },
  { id: 55, name: "Sungjae Im", rank: 55 },
  { id: 56, name: "Max Homa", rank: 56 },
  { id: 57, name: "Johnny Keefer", rank: 57 },
  { id: 58, name: "Brian Harman", rank: 58 },
  { id: 59, name: "Max Greyserman", rank: 59 },
  { id: 60, name: "Michael Brennan", rank: 60 },
  { id: 61, name: "Marco Penge", rank: 61 },
  { id: 62, name: "Nico Echavarria", rank: 62 },
  { id: 63, name: "Bubba Watson", rank: 63 },
  { id: 64, name: "Dustin Johnson", rank: 64 },
  { id: 65, name: "Sergio Garcia", rank: 65 },
  { id: 66, name: "Danny Willett", rank: 66 },
  { id: 67, name: "Zach Johnson", rank: 67 },
  { id: 68, name: "Robert MacIntyre", rank: 68 },
  { id: 69, name: "Taylor Pendrith", rank: 69 },
  { id: 70, name: "Luke List", rank: 70 },
  { id: 71, name: "Matthieu Pavon", rank: 71 },
  { id: 72, name: "Davis Thompson", rank: 72 },
  { id: 73, name: "Eric Cole", rank: 73 },
  { id: 74, name: "Austin Eckroat", rank: 74 },
  { id: 75, name: "Naoyuki Kataoka", rank: 75 },
  { id: 76, name: "Angel Cabrera", rank: 76 },
  { id: 77, name: "Fred Couples", rank: 77 },
  { id: 78, name: "Jose Maria Olazabal", rank: 78 },
  { id: 79, name: "Vijay Singh", rank: 79 },
  { id: 80, name: "Mike Weir", rank: 80 },
  { id: 81, name: "Mason Howell (a)", rank: 81 },
  { id: 82, name: "Jackson Herrington (a)", rank: 82 },
  { id: 83, name: "Fifa Laopakdee (a)", rank: 83 },
  { id: 84, name: "Ethan Fang (a)", rank: 84 },
  { id: 85, name: "Brandon Holtz (a)", rank: 85 },
  { id: 86, name: "Mateo Pulcini (a)", rank: 86 },
  { id: 87, name: "Christiaan Bezuidenhout", rank: 87 },
  { id: 88, name: "Thomas Detry", rank: 88 },
  { id: 89, name: "Stephan Jaeger", rank: 89 },
  { id: 90, name: "Lee Hodges", rank: 90 },
  { id: 91, name: "Chan Kim", rank: 91 },
];

const DEFAULT_DRAFT_USERS = [
  "Player 1", "Player 2", "Player 3", "Player 4", "Player 5", "Player 6", "Player 7"
];

const TIER_COLORS = {
  elite: { bg: "#1a472a", text: "#ffd700", border: "#ffd700" },
  contender: { bg: "#1a472a", text: "#c0c0c0", border: "#8b9862" },
  mid: { bg: "#234430", text: "#e8dcc8", border: "#4a6741" },
  long: { bg: "#2d553b", text: "#c4b99a", border: "#3d6b4e" },
  outside: { bg: "#366644", text: "#a89b7e", border: "#4a8059" },
};

function getTier(rank) {
  if (rank <= 10) return { label: "ELITE", ...TIER_COLORS.elite };
  if (rank <= 25) return { label: "CONTENDER", ...TIER_COLORS.contender };
  if (rank <= 50) return { label: "MID-TIER", ...TIER_COLORS.mid };
  if (rank <= 75) return { label: "LONG SHOT", ...TIER_COLORS.long };
  return { label: "OUTSIDER", ...TIER_COLORS.outside };
}

const STORAGE_KEY = "masters-draft-2026-state";

export default function MastersDraft() {
  const [view, setView] = useState("setup");
  const [draftUsers, setDraftUsers] = useState(DEFAULT_DRAFT_USERS);
  const [assignments, setAssignments] = useState({});
  const [scores, setScores] = useState({});
  const [currentPick, setCurrentPick] = useState(0);
  const [draftOrder, setDraftOrder] = useState([]);
  const [draftMode, setDraftMode] = useState("snake");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingScores, setEditingScores] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.draftUsers) setDraftUsers(parsed.draftUsers);
        if (parsed.assignments) setAssignments(parsed.assignments);
        if (parsed.scores) setScores(parsed.scores);
        if (parsed.currentPick !== undefined) setCurrentPick(parsed.currentPick);
        if (parsed.draftOrder) setDraftOrder(parsed.draftOrder);
        if (parsed.draftMode) setDraftMode(parsed.draftMode);
        if (parsed.view && parsed.view !== "setup") setView(parsed.view);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      // Don't use localStorage - store in memory only
    } catch {}
  }, [draftUsers, assignments, scores, currentPick, draftOrder, draftMode, view]);

  const saveState = useCallback(() => {
    // Intentionally empty - persistent storage handled by React state
  }, []);

  const PLAYERS_PER_USER = Math.floor(MASTERS_PLAYERS.length / draftUsers.length);
  const TOTAL_PICKS = PLAYERS_PER_USER * draftUsers.length;

  function generateDraftOrder() {
    const order = [];
    const rounds = PLAYERS_PER_USER;
    for (let r = 0; r < rounds; r++) {
      if (draftMode === "snake" && r % 2 === 1) {
        for (let u = draftUsers.length - 1; u >= 0; u--) order.push(u);
      } else {
        for (let u = 0; u < draftUsers.length; u++) order.push(u);
      }
    }
    return order;
  }

  function startDraft() {
    const order = generateDraftOrder();
    setDraftOrder(order);
    setCurrentPick(0);
    setAssignments({});
    setScores({});
    setView("draft");
  }

  function assignPlayer(playerId) {
    if (currentPick >= TOTAL_PICKS) return;
    const userIdx = draftOrder[currentPick];
    setAssignments(prev => ({ ...prev, [playerId]: userIdx }));
    setCurrentPick(prev => prev + 1);
    if (currentPick + 1 >= TOTAL_PICKS) {
      setTimeout(() => setView("tracker"), 600);
    }
  }

  function unassignLastPick() {
    if (currentPick <= 0) return;
    const lastPick = currentPick - 1;
    const assignedPlayers = Object.entries(assignments);
    const lastAssigned = assignedPlayers[assignedPlayers.length - 1];
    if (lastAssigned) {
      setAssignments(prev => {
        const copy = { ...prev };
        delete copy[lastAssigned[0]];
        return copy;
      });
      setCurrentPick(lastPick);
    }
  }

  function updateScore(playerId, score) {
    setScores(prev => ({ ...prev, [playerId]: score }));
  }

  function getUserPlayers(userIdx) {
    return MASTERS_PLAYERS.filter(p => assignments[p.id] === userIdx);
  }

  function getUserScore(userIdx) {
    const players = getUserPlayers(userIdx);
    let total = 0;
    let allScored = players.length > 0;
    let activeCount = 0;
    players.forEach(p => {
      const s = scores[p.id];
      if (s !== undefined && s !== "" && s !== "MC" && s !== "WD" && s !== "DQ") {
        total += parseInt(s);
        activeCount++;
      } else if (s === "MC" || s === "WD" || s === "DQ") {
        // Don't count these
      } else {
        allScored = false;
      }
    });
    return { total, activeCount, allScored };
  }

  function getLeaderboard() {
    return draftUsers.map((name, idx) => ({
      name,
      idx,
      ...getUserScore(idx),
      playerCount: getUserPlayers(idx).length,
    })).sort((a, b) => {
      if (a.activeCount === 0 && b.activeCount === 0) return 0;
      if (a.activeCount === 0) return 1;
      if (b.activeCount === 0) return -1;
      return a.total - b.total;
    });
  }

  const assignedIds = new Set(Object.keys(assignments).map(Number));
  const availablePlayers = MASTERS_PLAYERS.filter(
    p => !assignedIds.has(p.id) && p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentDrafter = currentPick < TOTAL_PICKS ? draftOrder[currentPick] : null;
  const currentRound = currentPick < TOTAL_PICKS ? Math.floor(currentPick / draftUsers.length) + 1 : PLAYERS_PER_USER;
  const pickInRound = currentPick < TOTAL_PICKS ? (currentPick % draftUsers.length) + 1 : 0;

  function resetAll() {
    if (confirm("Reset everything? This will clear all draft picks and scores.")) {
      setAssignments({});
      setScores({});
      setCurrentPick(0);
      setDraftOrder([]);
      setView("setup");
      setSearchTerm("");
      setSelectedUser(null);
    }
  }

  // ─── SETUP VIEW ───
  if (view === "setup") {
    return (
      <div style={styles.page}>
        <div style={styles.headerBar}>
          <div style={styles.logoMark}>⛳</div>
          <div>
            <h1 style={styles.title}>THE MASTERS 2026</h1>
            <p style={styles.subtitle}>DRAFT GAME · AUGUSTA NATIONAL</p>
          </div>
        </div>

        <div style={styles.setupCard}>
          <h2 style={styles.cardTitle}>DRAFT SETUP</h2>
          <p style={styles.cardDesc}>
            {MASTERS_PLAYERS.length} golfers · {draftUsers.length} players · {PLAYERS_PER_USER} picks each
            {MASTERS_PLAYERS.length % draftUsers.length > 0 && (
              <span style={{ color: "#c4956a" }}>
                {" "}· {MASTERS_PLAYERS.length % draftUsers.length} golfers unallocated
              </span>
            )}
          </p>

          <div style={{ marginTop: 20 }}>
            <label style={styles.label}>DRAFT FORMAT</label>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {["snake", "linear"].map(mode => (
                <button
                  key={mode}
                  onClick={() => setDraftMode(mode)}
                  style={{
                    ...styles.modeBtn,
                    ...(draftMode === mode ? styles.modeBtnActive : {}),
                  }}
                >
                  {mode === "snake" ? "🐍 Snake Draft" : "🔄 Linear Draft"}
                </button>
              ))}
            </div>
          </div>

          <label style={styles.label}>PLAYER NAMES</label>
          <div style={styles.nameGrid}>
            {draftUsers.map((name, i) => (
              <div key={i} style={styles.nameInputWrap}>
                <span style={{ ...styles.nameNum, backgroundColor: userColors[i] }}>{i + 1}</span>
                <input
                  style={styles.nameInput}
                  value={name}
                  onChange={e => {
                    const copy = [...draftUsers];
                    copy[i] = e.target.value;
                    setDraftUsers(copy);
                  }}
                  placeholder={`Player ${i + 1}`}
                />
              </div>
            ))}
          </div>

          <button style={styles.startBtn} onClick={startDraft}>
            START DRAFT →
          </button>
        </div>

        <div style={styles.setupCard}>
          <h2 style={styles.cardTitle}>FULL FIELD — {MASTERS_PLAYERS.length} GOLFERS</h2>
          <div style={styles.fieldGrid}>
            {MASTERS_PLAYERS.map(p => {
              const tier = getTier(p.rank);
              return (
                <div key={p.id} style={{ ...styles.fieldChip, borderLeft: `3px solid ${tier.border}` }}>
                  <span style={styles.fieldRank}>#{p.rank}</span>
                  <span style={styles.fieldName}>{p.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ─── DRAFT VIEW ───
  if (view === "draft") {
    const draftComplete = currentPick >= TOTAL_PICKS;
    return (
      <div style={styles.page}>
        <div style={styles.headerBar}>
          <div style={styles.logoMark}>⛳</div>
          <div style={{ flex: 1 }}>
            <h1 style={styles.title}>THE MASTERS 2026</h1>
            <p style={styles.subtitle}>LIVE DRAFT</p>
          </div>
          <button style={styles.undoBtn} onClick={unassignLastPick} disabled={currentPick === 0}>
            ↩ UNDO
          </button>
        </div>

        {!draftComplete && (
          <div style={styles.pickBanner}>
            <div style={styles.pickRound}>RD {currentRound} · PICK {pickInRound}</div>
            <div style={styles.pickUser}>
              <span style={{ ...styles.pickDot, backgroundColor: userColors[currentDrafter] }} />
              {draftUsers[currentDrafter]} is on the clock
            </div>
            <div style={styles.pickCount}>{currentPick}/{TOTAL_PICKS} picks made</div>
          </div>
        )}

        {draftComplete && (
          <div style={{ ...styles.pickBanner, background: "linear-gradient(135deg, #1a472a 0%, #2d6b3f 100%)" }}>
            <div style={styles.pickUser}>✅ DRAFT COMPLETE</div>
            <button style={styles.viewTrackerBtn} onClick={() => setView("tracker")}>
              VIEW LEADERBOARD →
            </button>
          </div>
        )}

        {/* Draft board summary */}
        <div style={styles.draftBoardWrap}>
          {draftUsers.map((name, idx) => {
            const userPlayers = getUserPlayers(idx);
            const isActive = currentDrafter === idx && !draftComplete;
            return (
              <div key={idx} style={{ ...styles.draftCol, ...(isActive ? styles.draftColActive : {}) }}>
                <div style={{ ...styles.draftColHeader, backgroundColor: userColors[idx] }}>
                  {name} <span style={styles.draftColCount}>({userPlayers.length}/{PLAYERS_PER_USER})</span>
                </div>
                <div style={styles.draftColBody}>
                  {userPlayers.map(p => (
                    <div key={p.id} style={styles.draftColPick}>
                      <span style={{ fontSize: 10, color: "#8b9862", marginRight: 4 }}>#{p.rank}</span>
                      {p.name}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Player pool */}
        {!draftComplete && (
          <div style={styles.poolSection}>
            <div style={styles.poolHeader}>
              <h3 style={styles.poolTitle}>AVAILABLE GOLFERS ({availablePlayers.length})</h3>
              <input
                style={styles.searchInput}
                placeholder="Search golfers..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <div style={styles.poolGrid}>
              {availablePlayers.map(p => {
                const tier = getTier(p.rank);
                return (
                  <button
                    key={p.id}
                    style={{ ...styles.poolCard, borderLeft: `3px solid ${tier.border}` }}
                    onClick={() => assignPlayer(p.id)}
                  >
                    <div style={styles.poolCardTop}>
                      <span style={styles.poolRank}>#{p.rank}</span>
                      <span style={{ ...styles.poolTier, color: tier.text, backgroundColor: tier.bg }}>{tier.label}</span>
                    </div>
                    <div style={styles.poolName}>{p.name}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ─── TRACKER VIEW ───
  if (view === "tracker") {
    const leaderboard = getLeaderboard();

    return (
      <div style={styles.page}>
        <div style={styles.headerBar}>
          <div style={styles.logoMark}>⛳</div>
          <div style={{ flex: 1 }}>
            <h1 style={styles.title}>THE MASTERS 2026</h1>
            <p style={styles.subtitle}>LEADERBOARD</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={styles.scoreToggle} onClick={() => setEditingScores(!editingScores)}>
              {editingScores ? "✓ DONE" : "✏️ SCORES"}
            </button>
            <button style={styles.resetBtn} onClick={resetAll}>↻</button>
          </div>
        </div>

        {/* Leaderboard */}
        <div style={styles.leaderboardWrap}>
          {leaderboard.map((entry, pos) => {
            const isExpanded = selectedUser === entry.idx;
            const players = getUserPlayers(entry.idx);
            return (
              <div key={entry.idx}>
                <button
                  style={{
                    ...styles.lbRow,
                    ...(pos === 0 && entry.activeCount > 0 ? styles.lbRowLeader : {}),
                  }}
                  onClick={() => setSelectedUser(isExpanded ? null : entry.idx)}
                >
                  <span style={styles.lbPos}>
                    {entry.activeCount > 0 ? pos + 1 : "-"}
                  </span>
                  <span style={{ ...styles.lbDot, backgroundColor: userColors[entry.idx] }} />
                  <span style={styles.lbName}>{entry.name}</span>
                  <span style={styles.lbActive}>{entry.activeCount} active</span>
                  <span style={styles.lbScore}>
                    {entry.activeCount > 0
                      ? (entry.total > 0 ? `+${entry.total}` : entry.total === 0 ? "E" : entry.total)
                      : "—"}
                  </span>
                  <span style={styles.lbArrow}>{isExpanded ? "▲" : "▼"}</span>
                </button>

                {isExpanded && (
                  <div style={styles.expandedPanel}>
                    {players.map(p => {
                      const tier = getTier(p.rank);
                      const score = scores[p.id];
                      const displayScore =
                        score === undefined || score === ""
                          ? "—"
                          : score === "MC" || score === "WD" || score === "DQ"
                          ? score
                          : parseInt(score) > 0
                          ? `+${score}`
                          : parseInt(score) === 0
                          ? "E"
                          : score;
                      return (
                        <div key={p.id} style={styles.expandedRow}>
                          <span style={{ ...styles.expTier, color: tier.text, backgroundColor: tier.bg }}>
                            #{p.rank}
                          </span>
                          <span style={styles.expName}>{p.name}</span>
                          {editingScores ? (
                            <input
                              style={styles.scoreInput}
                              placeholder="E / +2 / MC"
                              value={score === undefined ? "" : score}
                              onChange={e => updateScore(p.id, e.target.value)}
                            />
                          ) : (
                            <span style={{
                              ...styles.expScore,
                              color: score && parseInt(score) < 0 ? "#ff4444" :
                                     score === "MC" || score === "WD" || score === "DQ" ? "#666" : "#e8dcc8"
                            }}>
                              {displayScore}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Scoring Guide */}
        <div style={styles.scoringGuide}>
          <h4 style={styles.guideTitle}>SCORING</h4>
          <p style={styles.guideText}>
            Enter each golfer's score relative to par (e.g. <strong>-5</strong>, <strong>+3</strong>, <strong>0</strong> for even).
            Use <strong>MC</strong> for missed cut, <strong>WD</strong> for withdrawal, <strong>DQ</strong> for disqualification.
            Lowest combined total wins.
          </p>
        </div>
      </div>
    );
  }
}

const userColors = [
  "#e63946", "#457b9d", "#f4a261", "#2a9d8f",
  "#9b5de5", "#f15bb5", "#00bbf9"
];

const styles = {
  page: {
    fontFamily: "'Georgia', 'Times New Roman', serif",
    maxWidth: 900,
    margin: "0 auto",
    padding: "12px",
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0a1f12 0%, #0d2818 30%, #0a1f12 100%)",
    color: "#e8dcc8",
  },
  headerBar: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "16px 0",
    borderBottom: "2px solid #1a472a",
    marginBottom: 20,
  },
  logoMark: {
    fontSize: 32,
    width: 48,
    height: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "#1a472a",
    border: "2px solid #ffd700",
    flexShrink: 0,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffd700",
    margin: 0,
    letterSpacing: 3,
    fontFamily: "'Georgia', serif",
  },
  subtitle: {
    fontSize: 11,
    color: "#8b9862",
    letterSpacing: 4,
    margin: 0,
    textTransform: "uppercase",
  },

  // Setup
  setupCard: {
    background: "rgba(26, 71, 42, 0.3)",
    border: "1px solid #1a472a",
    borderRadius: 8,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 14,
    letterSpacing: 3,
    color: "#ffd700",
    margin: "0 0 4px 0",
  },
  cardDesc: {
    fontSize: 13,
    color: "#8b9862",
    margin: "0 0 12px 0",
  },
  label: {
    display: "block",
    fontSize: 11,
    letterSpacing: 2,
    color: "#8b9862",
    marginBottom: 8,
  },
  modeBtn: {
    flex: 1,
    padding: "10px 16px",
    background: "rgba(26, 71, 42, 0.4)",
    border: "1px solid #1a472a",
    borderRadius: 6,
    color: "#8b9862",
    cursor: "pointer",
    fontSize: 13,
    fontFamily: "'Georgia', serif",
    transition: "all 0.2s",
  },
  modeBtnActive: {
    background: "#1a472a",
    borderColor: "#ffd700",
    color: "#ffd700",
  },
  nameGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 8,
    marginBottom: 20,
  },
  nameInputWrap: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  nameNum: {
    width: 24,
    height: 24,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: "bold",
    color: "white",
    flexShrink: 0,
  },
  nameInput: {
    flex: 1,
    padding: "8px 12px",
    background: "rgba(0,0,0,0.3)",
    border: "1px solid #1a472a",
    borderRadius: 4,
    color: "#e8dcc8",
    fontSize: 14,
    fontFamily: "'Georgia', serif",
    outline: "none",
  },
  startBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #1a472a, #2d6b3f)",
    border: "2px solid #ffd700",
    borderRadius: 8,
    color: "#ffd700",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 3,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
  },
  fieldGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: 4,
    maxHeight: 300,
    overflowY: "auto",
  },
  fieldChip: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "4px 8px",
    background: "rgba(0,0,0,0.2)",
    borderRadius: 3,
    fontSize: 12,
  },
  fieldRank: {
    fontSize: 10,
    color: "#8b9862",
    minWidth: 24,
  },
  fieldName: {
    color: "#e8dcc8",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },

  // Draft
  undoBtn: {
    padding: "6px 14px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid #4a6741",
    borderRadius: 4,
    color: "#8b9862",
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
  },
  pickBanner: {
    background: "linear-gradient(135deg, #1a472a 0%, #0d2818 100%)",
    border: "1px solid #ffd700",
    borderRadius: 8,
    padding: 16,
    textAlign: "center",
    marginBottom: 16,
  },
  pickRound: {
    fontSize: 11,
    letterSpacing: 3,
    color: "#8b9862",
    marginBottom: 4,
  },
  pickUser: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffd700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  pickDot: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    display: "inline-block",
  },
  pickCount: {
    fontSize: 12,
    color: "#8b9862",
    marginTop: 4,
  },
  viewTrackerBtn: {
    marginTop: 12,
    padding: "10px 24px",
    background: "#ffd700",
    color: "#0d2818",
    border: "none",
    borderRadius: 6,
    fontWeight: "bold",
    fontSize: 14,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
    letterSpacing: 1,
  },
  draftBoardWrap: {
    display: "flex",
    gap: 4,
    marginBottom: 16,
    overflowX: "auto",
    paddingBottom: 8,
  },
  draftCol: {
    flex: 1,
    minWidth: 110,
    background: "rgba(26,71,42,0.2)",
    borderRadius: 6,
    overflow: "hidden",
    border: "1px solid transparent",
    transition: "border-color 0.3s",
  },
  draftColActive: {
    borderColor: "#ffd700",
  },
  draftColHeader: {
    padding: "6px 8px",
    fontSize: 11,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  draftColCount: {
    fontWeight: "normal",
    opacity: 0.7,
    fontSize: 10,
  },
  draftColBody: {
    padding: 4,
    minHeight: 60,
  },
  draftColPick: {
    fontSize: 11,
    padding: "3px 4px",
    borderBottom: "1px solid rgba(139,152,98,0.15)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    color: "#e8dcc8",
  },

  // Pool
  poolSection: {
    marginTop: 8,
  },
  poolHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    flexWrap: "wrap",
    gap: 8,
  },
  poolTitle: {
    fontSize: 13,
    letterSpacing: 2,
    color: "#ffd700",
    margin: 0,
  },
  searchInput: {
    padding: "6px 12px",
    background: "rgba(0,0,0,0.3)",
    border: "1px solid #1a472a",
    borderRadius: 4,
    color: "#e8dcc8",
    fontSize: 13,
    fontFamily: "'Georgia', serif",
    outline: "none",
    width: 180,
  },
  poolGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: 6,
  },
  poolCard: {
    background: "rgba(26,71,42,0.3)",
    border: "1px solid #1a472a",
    borderRadius: 4,
    padding: "8px 10px",
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.15s",
    fontFamily: "'Georgia', serif",
  },
  poolCardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  poolRank: {
    fontSize: 10,
    color: "#8b9862",
  },
  poolTier: {
    fontSize: 8,
    letterSpacing: 1,
    padding: "1px 5px",
    borderRadius: 2,
    fontWeight: "bold",
  },
  poolName: {
    fontSize: 13,
    color: "#e8dcc8",
    fontWeight: "bold",
  },

  // Tracker
  scoreToggle: {
    padding: "6px 14px",
    background: "rgba(255,215,0,0.15)",
    border: "1px solid #ffd700",
    borderRadius: 4,
    color: "#ffd700",
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
  },
  resetBtn: {
    padding: "6px 10px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid #4a6741",
    borderRadius: 4,
    color: "#8b9862",
    fontSize: 14,
    cursor: "pointer",
  },
  leaderboardWrap: {
    marginBottom: 16,
  },
  lbRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "12px 12px",
    background: "rgba(26,71,42,0.25)",
    border: "1px solid #1a472a",
    borderRadius: 6,
    marginBottom: 4,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
    textAlign: "left",
    transition: "all 0.15s",
  },
  lbRowLeader: {
    background: "rgba(255,215,0,0.08)",
    borderColor: "#ffd700",
  },
  lbPos: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffd700",
    minWidth: 28,
    textAlign: "center",
  },
  lbDot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    flexShrink: 0,
  },
  lbName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "bold",
    color: "#e8dcc8",
  },
  lbActive: {
    fontSize: 11,
    color: "#8b9862",
    marginRight: 8,
  },
  lbScore: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#e8dcc8",
    minWidth: 50,
    textAlign: "right",
  },
  lbArrow: {
    fontSize: 10,
    color: "#8b9862",
  },
  expandedPanel: {
    background: "rgba(0,0,0,0.2)",
    borderRadius: "0 0 6px 6px",
    padding: "4px 8px",
    marginTop: -4,
    marginBottom: 4,
  },
  expandedRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 4px",
    borderBottom: "1px solid rgba(139,152,98,0.1)",
  },
  expTier: {
    fontSize: 9,
    padding: "2px 6px",
    borderRadius: 3,
    minWidth: 30,
    textAlign: "center",
    fontWeight: "bold",
  },
  expName: {
    flex: 1,
    fontSize: 13,
    color: "#e8dcc8",
  },
  expScore: {
    fontSize: 14,
    fontWeight: "bold",
    minWidth: 40,
    textAlign: "right",
  },
  scoreInput: {
    width: 60,
    padding: "4px 6px",
    background: "rgba(0,0,0,0.4)",
    border: "1px solid #4a6741",
    borderRadius: 3,
    color: "#ffd700",
    fontSize: 13,
    textAlign: "center",
    fontFamily: "'Georgia', serif",
    outline: "none",
  },
  scoringGuide: {
    background: "rgba(26,71,42,0.2)",
    border: "1px solid #1a472a",
    borderRadius: 6,
    padding: 14,
  },
  guideTitle: {
    fontSize: 11,
    letterSpacing: 2,
    color: "#ffd700",
    margin: "0 0 6px 0",
  },
  guideText: {
    fontSize: 12,
    color: "#8b9862",
    margin: 0,
    lineHeight: 1.5,
  },
};
