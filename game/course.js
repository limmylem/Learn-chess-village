/* Pawn to King · the course.
   Ten villages on one road, from "what is a pawn?" to 2000 rapid.
   Lesson steps:
     {say, fen?, arrows?, marks?}            explanation (with an optional board)
     {stars:'Rd4', at:'d7 g7'}               move one piece to collect every star
     {click, fen?, ans:'e4 d5'}             click the right squares
     {quiz, opts:[...], a, why?, fen?}      multiple choice
     {task, fen, sol:'Nc7+ Kd7 Nxa8', ok?, mate?}  find the move(s); replies are played for you.
                                              ok: other first moves that also count; mate:1 = any checkmate counts
     {play, fen, goal:'mate'|'promote'|'hold', n, side?}  play it out against the computer
     {ex:'fork', n:3}                        real examples from the puzzle bank, at this village's level
   A lesson can end with drill:'theme' (themed puzzles at your level). */
window.VILLAGES = [
{
 id: 'pawnbrook', name: 'Pawnbrook', band: [0, 400], season: 'spring', exam: 450, champ: { name: 'Little Ben', elo: 400 },
 teacher: { name: 'Old Tom', role: 'the farmer who taught half the valley to play', look: { skin: '#f1c9a5', hair: '#d8d8d8', shirt: '#6e8f3a', pants: '#5a4630', hat: '#c9a25a' } },
 intro: 'Welcome to Pawnbrook! Here you learn how every piece moves, how to capture, check and checkmate. No experience needed.',
 lessons: [
  { id: 'board', title: 'The chessboard', steps: [
    { say: 'Chess is played on a board of 64 squares, 8 by 8. White sits at the bottom. The bottom-right square is always a light one: "light on the right".', fen: '8/8/8/8/8/8/8/8 w - - 0 1', marks: 'h1' },
    { say: 'The columns are called <b>files</b> and are named a to h. The rows are <b>ranks</b>, numbered 1 to 8. Every square is named by its file and rank, like <b>e4</b>.', fen: '8/8/8/8/8/8/8/8 w - - 0 1', marks: 'e4', coords: 1 },
    { click: 'Click the square <b>e4</b>.', fen: '8/8/8/8/8/8/8/8 w - - 0 1', ans: 'e4', coords: 1 },
    { click: 'Now click <b>d5</b>.', fen: '8/8/8/8/8/8/8/8 w - - 0 1', ans: 'd5', coords: 1 },
    { click: 'Click <b>a1</b>, the corner on White\'s left.', fen: '8/8/8/8/8/8/8/8 w - - 0 1', ans: 'a1', coords: 1 },
    { click: 'Click <b>g7</b>.', fen: '8/8/8/8/8/8/8/8 w - - 0 1', ans: 'g7', coords: 1 },
    { click: 'Click all eight squares of the <b>c-file</b>.', fen: '8/8/8/8/8/8/8/8 w - - 0 1', ans: 'c1 c2 c3 c4 c5 c6 c7 c8', coords: 1 },
    { say: 'This is how a game starts. Each side has 16 pieces: 8 pawns, 2 rooks, 2 knights, 2 bishops, a queen and a king. The queen starts on her own colour: the white queen on light d1, the black queen on dark d8.', fen: 'start', marks: 'd1 d8' },
    { quiz: 'Where does the white king start?', fen: 'start', opts: ['e1', 'd1', 'e8'], a: 0, why: 'The king starts on e1, next to his queen on d1. The black king faces him on e8.' },
    { say: 'In the Board Vision drills (in the School) you can practise finding squares as often as you like. Knowing the squares by heart makes everything else easier.' },
  ] },
  { id: 'rook', title: 'The rook', steps: [
    { say: 'The <b>rook</b> moves in straight lines: up, down, left or right, as many squares as it likes. It cannot jump over other pieces.', fen: '8/8/8/8/3R4/8/8/8 w - - 0 1', arrows: 'd4d8 d4d1 d4a4 d4h4' },
    { stars: 'Rd2', at: 'd7', say: 'Collect the star. Click the rook, then click where it should go.' },
    { stars: 'Ra1', at: 'a6 f6', say: 'Collect both stars.' },
    { stars: 'Rh1', at: 'b1 b8 g8 g3', say: 'Four stars. Try to use as few moves as you can.' },
    { say: 'A rook is worth about <b>5 points</b>. Rooks are strongest on open lines with no pawns in the way.' },
  ] },
  { id: 'bishop', title: 'The bishop', steps: [
    { say: 'The <b>bishop</b> moves diagonally, as far as it likes. It cannot jump either.', fen: '8/8/8/8/3B4/8/8/8 w - - 0 1', arrows: 'd4h8 d4a7 d4a1 d4g1' },
    { stars: 'Bc1', at: 'g5', say: 'Collect the star.' },
    { stars: 'Bf1', at: 'b5 e8 h5', say: 'Collect all three.' },
    { say: 'Notice something: a bishop on a light square stays on light squares all game. Each side has one light-squared and one dark-squared bishop. A bishop is worth about <b>3 points</b>.', fen: '8/8/8/8/8/8/8/2B2B2 w - - 0 1', marks: 'c1 f1' },
    { quiz: 'Your bishop is on c1 (a dark square). Can it ever reach e4?', opts: ['Yes', 'No, e4 is a light square'], a: 1, fen: '8/8/8/8/8/8/8/2B5 w - - 0 1', why: 'e4 is light, and a dark-squared bishop can only visit dark squares.' },
  ] },
  { id: 'queen', title: 'The queen', steps: [
    { say: 'The <b>queen</b> moves like a rook and a bishop together: any straight line or diagonal. She is the strongest piece, worth about <b>9 points</b>.', fen: '8/8/8/8/3Q4/8/8/8 w - - 0 1', arrows: 'd4d8 d4d1 d4a4 d4h4 d4h8 d4a7 d4a1 d4g1' },
    { stars: 'Qd1', at: 'h5 h8', say: 'Collect the stars.' },
    { stars: 'Qa1', at: 'a8 h1 e4 b7', say: 'Collect all four.' },
  ] },
  { id: 'king', title: 'The king', steps: [
    { say: 'The <b>king</b> moves one square in any direction. He is slow, but he is the most important piece: if your king is trapped, you lose.', fen: '8/8/8/8/3K4/8/8/8 w - - 0 1', arrows: 'd4d5 d4e5 d4e4 d4e3 d4d3 d4c3 d4c4 d4c5' },
    { stars: 'Ke1', at: 'e3 g4', say: 'Walk the king to the stars.' },
    { say: 'Kings can never move to a square where they would be attacked. So the two kings can never stand next to each other.' },
  ] },
  { id: 'knight', title: 'The knight', steps: [
    { say: 'The <b>knight</b> moves in an "L": two squares in a straight line, then one to the side. It is the only piece that can <b>jump</b> over others. Worth about <b>3 points</b>.', fen: '8/8/8/8/3N4/8/8/8 w - - 0 1', arrows: 'd4e6 d4f5 d4f3 d4e2 d4c2 d4b3 d4b5 d4c6' },
    { click: 'Click every square the knight on d4 can jump to. (There are 8.)', fen: '8/8/8/8/3N4/8/8/8 w - - 0 1', ans: 'b3 b5 c2 c6 e2 e6 f3 f5' },
    { say: 'A knight always lands on the opposite colour to the one it started on. From a corner it has only two squares: "a knight on the rim is dim".', fen: '8/8/8/8/8/8/8/N7 w - - 0 1', arrows: 'a1b3 a1c2' },
    { stars: 'Ng1', at: 'f3 e5', say: 'Collect the stars.' },
    { stars: 'Nb1', at: 'c3 d5 f6', say: 'Three stars.' },
    { stars: 'Na1', at: 'c2 e3 g4 h6', say: 'Knights take practice. Collect all four.' },
  ] },
  { id: 'pawn', title: 'The pawn', steps: [
    { say: 'The <b>pawn</b> moves straight forward one square. On its very first move it may go <b>two</b> squares. Pawns never move backwards. Worth <b>1 point</b>.', fen: '8/8/8/8/8/8/4P3/8 w - - 0 1', arrows: 'e2e3 e2e4' },
    { stars: 'Pe2', at: 'e4 e6', say: 'Walk the pawn to the stars.' },
    { say: 'Pawns capture differently from how they move: one square <b>diagonally forward</b>. A pawn that has a piece right in front of it is stuck.', fen: '8/8/8/2n1p3/4P3/8/8/8 w - - 0 1', arrows: 'e4d5 e4f5', marks: 'e5' },
    { task: 'Your pawn on e4 can capture something. Take it!', fen: 'k7/8/8/3np3/4P3/8/8/K7 w - - 0 1', sol: 'exd5' },
    { say: 'When a pawn reaches the far side of the board it <b>promotes</b>: it turns into a queen, rook, bishop or knight. Almost always you choose a queen.', fen: '8/4P3/8/8/8/8/8/8 w - - 0 1', arrows: 'e7e8' },
    { task: 'Promote your pawn to a queen.', fen: 'k7/4P3/8/8/8/8/8/K7 w - - 0 1', sol: 'e8=Q+' },
  ] },
  { id: 'capture', title: 'Capturing and piece values', steps: [
    { say: 'You capture by moving onto a square where an enemy piece stands. The enemy piece leaves the board. Points help you judge trades: pawn 1, knight 3, bishop 3, rook 5, queen 9. The king can never be captured.' },
    { task: 'Black\'s rook on d7 has no defender. Take it with your queen.', fen: 'k7/3r4/8/8/8/8/8/K2Q4 w - - 0 1', sol: 'Qxd7' },
    { task: 'Your queen is attacked by the bishop on g4! Can you capture the attacker?', fen: '6k1/5p1p/6p1/8/6b1/8/5PPP/3Q2K1 w - - 0 1', sol: 'Qxg4' },
    { quiz: 'Your rook could take the pawn on e5, but the pawn on d6 protects it. If you take, Black takes back. Is that a good trade?', fen: '4k3/8/3p4/4p3/8/8/8/4R1K1 w - - 0 1', opts: ['Yes, I win a pawn', 'No, I give a rook (5) for a pawn (1)'], a: 1, why: 'Rxe5 dxe5 loses 5 points for 1. Before every capture, check whether the piece is protected.' },
    { task: 'Two black pieces are free. Take the more valuable one.', fen: '6k1/8/8/2n5/8/8/r7/R5K1 w - - 0 1', sol: 'Rxa2' },
  ], drill: 'hangingPiece' },
  { id: 'check', title: 'Check', steps: [
    { say: 'When the king is attacked, he is <b>in check</b>. You must get out of check at once. There are three ways: <b>move</b> the king, <b>block</b> the attack, or <b>capture</b> the attacker.', fen: 'k3r3/8/8/8/8/8/8/4K3 w - - 0 1', arrows: 'e8e1' },
    { task: 'The rook gives check. Move your king out of the line.', fen: 'k3r3/8/8/8/8/8/8/4K3 w - - 0 1', sol: 'Kd2', ok: 'Kd1 Kf1 Kf2' },
    { task: 'Now block the check with your bishop. On e2 your king protects it.', fen: 'k3r3/8/8/8/8/3B4/8/4K3 w - - 0 1', sol: 'Be2', free: 1 },
    { task: 'Capture the piece that is giving check.', fen: 'k7/8/8/8/8/8/5N2/4K2r w - - 0 1', sol: 'Nxh1' },
    { task: 'Give check with your rook (any check that is safe).', fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', sol: 'Ra8+', free: 1 },
  ] },
  { id: 'mate', title: 'Checkmate', steps: [
    { say: '<b>Checkmate</b> means the king is in check and there is no way out: no escape square, no block, no capture. Checkmate wins the game.', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', arrows: 'd1d8' },
    { task: 'Checkmate in one move. The black king is stuck behind its own pawns.', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', sol: 'Rd8#', mate: 1 },
    { task: 'Your king guards a7 and b7. Checkmate with the rook.', fen: 'k7/8/1K6/8/8/8/8/7R w - - 0 1', sol: 'Rh8#', mate: 1 },
    { task: 'The queen and king work together. Checkmate!', fen: 'k7/8/2K5/8/8/8/8/1Q6 w - - 0 1', sol: 'Qb7#', mate: 1 },
    { task: 'You are Black now. Checkmate White.', fen: 'r5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', sol: 'Ra1#', mate: 1 },
    { task: 'The famous "Scholar\'s mate". Checkmate in one.', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', sol: 'Qxf7#', mate: 1 },
  ], drill: 'mateIn1' },
  { id: 'draws', title: 'Stalemate and draws', steps: [
    { say: 'If the player to move is <b>not</b> in check but has <b>no legal move</b>, it is <b>stalemate</b>, and the game is a draw. Here Black is to move: every king move walks into the queen, so it is stalemate.', fen: 'k7/8/1Q6/8/8/8/8/7K b - - 0 1', marks: 'a7 b7 b8' },
    { task: 'Careful! Qc7 would be stalemate. Find the checkmate instead.', fen: 'k7/8/1K6/8/8/8/2Q5/8 w - - 0 1', sol: 'Qc8#', mate: 1 },
    { say: 'Other draws: the same position three times (<b>repetition</b>), 50 moves each with no capture or pawn move (<b>fifty-move rule</b>), not enough pieces to mate (<b>insufficient material</b>), or both players <b>agree</b>.' },
    { quiz: 'Can a king and a single knight checkmate a lone king?', opts: ['Yes', 'No, it is a draw'], a: 1, why: 'King + knight, and king + bishop, cannot force or even reach checkmate. The game is drawn at once.' },
    { quiz: 'You are a queen up. What is the biggest danger?', opts: ['Stalemating the opponent by accident', 'Running out of time to think', 'Nothing'], a: 0, why: 'When you are winning, before each move check that your opponent still has a legal move.' },
  ] },
  { id: 'special', title: 'Castling, en passant, promotion', steps: [
    { say: '<b>Castling</b> moves the king two squares toward a rook, and the rook jumps over to the other side of the king. It tucks your king into safety and brings the rook out. Only allowed if neither piece has moved, the squares between are empty, and the king is not in check and does not pass through or land on an attacked square.', fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1', arrows: 'e1g1 h1f1' },
    { task: 'Castle on the kingside: move your king two squares to the right.', fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1', sol: 'O-O' },
    { task: 'As Black, castle on the queenside (long castling).', fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R4RK1 b kq - 1 1', sol: 'O-O-O' },
    { say: '<b>En passant</b>: if an enemy pawn jumps two squares and lands right beside your pawn, you may capture it as if it had moved only one square. Only on the very next move. Black has just played d7–d5.', fen: 'k7/8/8/3pP3/8/8/8/K7 w - d6 0 1', arrows: 'e5d6', marks: 'd5' },
    { task: 'Capture en passant.', fen: 'k7/8/8/3pP3/8/8/8/K7 w - d6 0 1', sol: 'exd6', free: 1 },
  ] },
  { id: 'firstgame', title: 'Your first game', steps: [
    { say: 'You know all the rules now! Three simple aims for your first games: <b>1.</b> If a piece of theirs is free, take it. <b>2.</b> Before you move, check that your piece will be safe on its new square. <b>3.</b> Look for checks: one of them may be checkmate.', fen: 'start' },
    { say: 'Start by moving a centre pawn (e4 or d4), then bring out your knights and bishops. Play the whole game against Pip, a beginner bot. Win or lose, you finish the lesson.' },
    { play: 'Play a game against Pip (about 250).', fen: 'start', goal: 'game', bot: 250 },
  ] },
 ] },

{
 id: 'knightsford', name: 'Knightsford', band: [400, 600], season: 'spring', exam: 650, champ: { name: 'Squire Hal', elo: 600 },
 teacher: { name: 'Sir Edda', role: 'a retired knight who hates losing pieces', look: { skin: '#e0ac7e', hair: '#8a5a2b', shirt: '#9aa3b5', pants: '#4a4f63', coat: '#7a1f2b' } },
 intro: 'Knightsford teaches you to stop giving pieces away, to spot free pieces, and to checkmate with a king and queen or rook.',
 lessons: [
  { id: 'defended', title: 'Attacked and defended', steps: [
    { say: 'A piece is <b>hanging</b> when it is attacked and not defended. Before every move, look at what your opponent attacks and count: how many of their pieces attack the square, and how many of yours defend it?' },
    { say: 'Here White\'s knight on e5 is attacked by the bishop on d6 and defended by the pawn on d4. If Black takes, White takes back: bishop for knight, a fair trade.', fen: 'r1bqk2r/ppp2ppp/2nb1n2/4N3/3P4/8/PPP2PPP/RNBQKB1R b KQkq - 0 6', arrows: 'd6e5 d4e5' },
    { task: 'One of Black\'s pieces is hanging. Win it.', fen: 'r4rk1/ppp1qppp/8/8/3n4/8/PPP2PPP/R2Q1RK1 w - - 0 1', sol: 'Qxd4' },
    { ex: 'hangingPiece', n: 3 },
  ], drill: 'hangingPiece' },
  { id: 'blundercheck', title: 'The blunder check', steps: [
    { say: 'Most games between beginners are decided by pieces left hanging. Build a habit for <b>every</b> move: <b>1.</b> What does my opponent\'s last move attack? <b>2.</b> After my move, can they take anything for free? <b>3.</b> Do they have a check?' },
    { task: 'Black\'s pawn just attacked your knight. Move it to a safe square.', fen: '4k3/8/8/8/4p3/5N2/8/4K3 w - - 0 1', sol: 'Nd4', ok: 'Ne5 Ng5 Nh4 Nh2 Ng1 Nd2' },
    { task: 'Your bishop on g5 is attacked by the pawn on h6. Save it: retreat to a safe square, or trade it for the knight. (Not f4: the e5 pawn guards it.)', fen: 'rnbqkb1r/pppp1pp1/5n1p/4p1B1/4P3/8/PPPP1PPP/RN1QKBNR w KQkq - 0 4', sol: 'Bh4', ok: 'Be3 Bxf6' },
    { quiz: 'You want to play Qh5 attacking f7. Black\'s knight on f6 attacks h5. What happens?', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 4 4', opts: ['Black takes the queen for free', 'It is a good attack'], a: 0, why: 'Nxh5 wins the queen. Always look at what attacks the square you are moving to.' },
  ] },
  { id: 'kqk', title: 'Mate with king and queen', steps: [
    { say: 'With a queen and king against a lone king, you can always force checkmate. <b>The method:</b> put your queen a knight\'s move away from their king to shrink its box, follow as it moves, and when it is on the edge, bring your king close and deliver mate.', fen: '8/8/8/3k4/8/8/8/4K1Q1 w - - 0 1' },
    { say: 'The box: with the queen on e3, the black king on d5 can\'t cross the 3rd rank or the e-file. Each move, make the box smaller without giving check.', fen: '8/8/8/3k4/8/4Q3/8/4K3 b - - 0 1', marks: 'a4 b4 c4 d4 a5 b5 c5 a6 b6 c6 d6 a7 b7 c7 d7 a8 b8 c8 d8' },
    { say: '<b>Stalemate warning!</b> When the king is in the corner, the queen must not take away its last square unless it is mate. Once the king is on the edge, stop chasing with the queen and walk your king over.' },
    { play: 'Checkmate the black king. You have 20 moves.', fen: '8/8/8/3k4/8/8/8/4K1Q1 w - - 0 1', goal: 'mate', n: 20 },
  ] },
  { id: 'rrk', title: 'Mate with two rooks: the ladder', steps: [
    { say: 'Two rooks mate on their own. One rook cuts the king off on a rank, the other gives check on the next rank; then they take turns climbing the "ladder" until the king is on the edge.', fen: '8/8/3k4/8/8/8/8/R5RK w - - 0 1', arrows: 'a1a5 g1g6' },
    { say: 'If the king comes close to a rook, move that rook far away along the same rank, to the other side of the board, and continue.' },
    { play: 'Checkmate with two rooks. 15 moves.', fen: '8/8/3k4/8/8/8/8/R5RK w - - 0 1', goal: 'mate', n: 15 },
  ] },
  { id: 'krk', title: 'Mate with king and rook', steps: [
    { say: 'A single rook needs the king\'s help. Use the rook to cut off the black king, bring your king in front of it (the kings face each other with one square between), then check from the side. Push the king back one rank at a time.', fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1' },
    { say: 'Final picture: the kings face each other, and the rook checks along the edge. The black king has nowhere to go.', fen: '4k3/R7/4K3/8/8/8/8/8 w - - 0 1', arrows: 'a7a8' },
    { play: 'Checkmate with king and rook. You have 35 moves.', fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', goal: 'mate', n: 35 },
  ] },
  { id: 'principles', title: 'How to start a game', steps: [
    { say: 'Three opening rules that win games: <b>1. Take the centre</b> with pawns (e4, d4). <b>2. Develop</b>: bring knights and bishops out, toward the centre. <b>3. Castle</b> early to keep your king safe and connect the rooks.', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4' },
    { say: 'Avoid: moving the same piece twice, bringing the queen out early (it gets chased), and moving many pawns. Knights before bishops is a good default.' },
    { quiz: 'After 1.e4 e5, which is the best second move?', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', opts: ['Nf3: develops and attacks e5', 'h4: pushes a side pawn', 'Qh5: brings the queen early'], a: 0, why: 'Nf3 develops a piece toward the centre and attacks the e5 pawn at the same time.' },
    { quiz: 'Which piece should usually move last of these?', opts: ['Knight', 'Bishop', 'Queen'], a: 2, why: 'The queen is valuable and easy to chase. Bring her out after the minor pieces.' },
  ] },
  { id: 'scholar', title: 'Stopping early queen attacks', steps: [
    { say: 'Beginners love to attack f7 with queen and bishop ("Scholar\'s mate"). It is easy to stop if you see it coming. f7 is only defended by the king.', fen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2', arrows: 'h5f7 h5e5' },
    { task: 'The queen attacks e5 and f7. Defend the e5 pawn and develop at the same time.', fen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2', sol: 'Nc6' },
    { task: 'Now Qxf7 would be mate! Stop it.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', sol: 'g6', ok: 'Qe7 Qf6' },
    { task: 'The queen comes back to f3, eyeing f7 again. Develop a piece that blocks it.', fen: 'r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 4', sol: 'Nf6' },
    { say: 'Now Black is developing with tempo, and the white queen will be chased again. Early queen attacks usually cost time.' },
  ] },
  { id: 'mates1', title: 'Mating patterns', steps: [
    { say: 'The <b>back-rank mate</b>: a king behind its own unmoved pawns is mated by a rook or queen on the last rank. Defend it by giving your king an escape square ("luft"), for example h3 or g3.', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', arrows: 'd1d8' },
    { say: 'The <b>queen kiss</b>: the queen right next to the king, protected by another piece. The king can\'t take her.', fen: '6k1/5pQp/6p1/8/8/2B5/5PPP/6K1 b - - 0 1', arrows: 'c3g7' },
    { ex: 'mateIn1', n: 4 },
    { ex: 'backRankMate', n: 2 },
  ], drill: 'mateIn1' },
 ] },

{
 id: 'hollow', name: 'Bishop\'s Hollow', band: [600, 800], season: 'summer', exam: 850, champ: { name: 'Abbot Crane', elo: 800 },
 teacher: { name: 'Brother Ansel', role: 'a monk who sees every diagonal', look: { skin: '#c68d62', hair: '#3a2a1c', shirt: '#7b6a4e', pants: '#5a4a34', coat: '#5e4f39' } },
 intro: 'Bishop\'s Hollow is where you learn tactics: forks, pins, skewers and trapped pieces, the tricks that win most games below 1500.',
 lessons: [
  { id: 'fork', title: 'Forks', steps: [
    { say: 'A <b>fork</b> is one piece attacking two (or more) enemy pieces at once. They can\'t both escape. Knights are the great forkers, because their attack can\'t be blocked.', fen: 'r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1', arrows: 'c7a8 c7e8' },
    { task: 'Fork the king and rook with your knight.', fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', sol: 'Nc7+ Kd7 Nxa8' },
    { task: 'A queen fork: check the king and attack the rook at the same time.', fen: '6k1/6pp/8/8/8/8/r7/3Q2K1 w - - 0 1', sol: 'Qd5+ Kh8 Qxa2', ok: 'Qb3+' },
    { task: 'Even a pawn can fork. Attack both knights.', fen: '4k3/8/8/2n1n3/8/2PP4/8/4K3 w - - 0 1', sol: 'd4' },
    { say: 'Look for forks whenever two enemy pieces are a knight\'s jump apart, or on the same line as the enemy king. Undefended pieces are the best targets: "loose pieces drop off".' },
    { ex: 'fork', n: 3 },
  ], drill: 'fork' },
  { id: 'pin', title: 'Pins', steps: [
    { say: 'A <b>pin</b>: a piece can\'t move because a more valuable piece stands behind it. If the piece behind is the king, the pin is <b>absolute</b>: the pinned piece may not move at all.', fen: 'r1bqk2r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 4', arrows: 'b5c6 c6e8' },
    { task: 'The knight on c6 is pinned to the king. Attack it with a pawn: it can\'t run away.', fen: 'r3k3/1p6/2n5/1B6/3P4/8/8/4K3 w - - 0 1', sol: 'd5' },
    { task: 'Pin the knight to the queen with your bishop.', fen: 'rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 4', sol: 'Bg5', free: 1 },
    { say: 'Pinned pieces are bad defenders: a pinned piece doesn\'t really protect anything. Pile up on a pinned piece with more attackers.' },
    { ex: 'pin', n: 3 },
  ], drill: 'pin' },
  { id: 'skewer', title: 'Skewers', steps: [
    { say: 'A <b>skewer</b> is a pin the other way round: the more valuable piece is in front. It must move, and the piece behind it is lost.', fen: '8/8/8/4k2q/8/8/8/RK6 w - - 0 1', arrows: 'a1a5 a5h5' },
    { task: 'Skewer the king and queen.', fen: '8/8/8/4k2q/8/8/8/RK6 w - - 0 1', sol: 'Ra5+ Kd4 Rxh5' },
    { ex: 'skewer', n: 3 },
  ], drill: 'skewer' },
  { id: 'trapped', title: 'Trapped pieces', steps: [
    { say: 'A piece with no safe squares is <b>trapped</b>. Attack it and it is lost. Watch out especially for bishops that grab pawns on a2/h7 and knights on the edge.', fen: 'rnbqk1nr/ppp2ppp/3p4/8/1b1PP3/8/PPP2PPP/RNBQKBNR w KQkq - 1 4' },
    { task: 'Black\'s bishop on b4 has few squares. Attack it and it is in trouble.', fen: 'rnbqk1nr/ppp2ppp/3p4/8/1b1PP3/8/PPP2PPP/RNBQKBNR w KQkq - 1 4', sol: 'c3' },
    { ex: 'trappedPiece', n: 2 },
  ], drill: 'trappedPiece' },
  { id: 'forcing', title: 'Checks, captures, threats', steps: [
    { say: 'Strong players look at <b>forcing moves</b> first, for both sides: <b>checks</b>, then <b>captures</b>, then <b>threats</b>. Forcing moves limit the opponent\'s replies, so you can calculate them.' },
    { say: 'A <b>mate in 2</b> is a first move (often a check or a sacrifice) that leaves the opponent only replies after which you mate. Try every check first.' },
    { ex: 'mateIn2', n: 4 },
  ], drill: 'mateIn2' },
  { id: 'firstrep', title: 'Your first openings', steps: [
    { say: 'Time to pick openings. As White you will play <b>1.e4</b> and the <b>Italian Game</b>: quick development, the bishop on c4 aiming at f7, and early castling.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', arrows: 'c4f7' },
    { say: 'As Black you answer 1.e4 with <b>1...e5</b> and 1.d4 with <b>1...d5</b> and the <b>Queen\'s Gambit Declined</b>: solid, classical setups that teach good habits.' },
    { say: 'Open the <b>Library</b> (in each village) to study and drill these lines. A few minutes a day is enough: the trainer brings back each line right before you would forget it.' },
  ] },
  { id: 'hanging', title: 'Free pieces', steps: [
    { say: 'The quickest way to win at this level: <b>take what is free</b>, and don\'t leave your own pieces hanging. Before every move, look at each enemy piece: is it defended? Is it attacked by something cheaper?' },
    { task: 'Black\'s knight has no defender. Take it.', fen: 'r5k1/5ppp/8/8/3n4/8/5PPP/3Q1RK1 w - - 0 1', sol: 'Qxd4' },
    { quiz: 'A piece is attacked twice and defended once. What happens if the opponent starts capturing?', opts: ['You lose material', 'It is safe', 'It depends on whose move it is only'], a: 0, why: 'Count attackers and defenders. More attackers than defenders means the piece falls (unless the attackers are worth more than it).' },
    { ex: 'hangingPiece', n: 3 },
  ], drill: 'hangingPiece' },
  { id: 'mate2', title: 'Mate in two', steps: [
    { say: 'A <b>mate in two</b> is often a sacrifice that forces the reply, then mate. Look at <b>checks first</b>, even ones that give away a piece: they leave the opponent the fewest answers.' },
    { task: 'Mate in two. Use both rooks!', fen: '3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1', sol: 'Re8+ Rxe8 Rxe8#', mate: 1 },
    { ex: 'mateIn2', n: 3 },
  ], drill: 'mateIn2' },
 ] },

{
 id: 'rookhaven', name: 'Rookhaven', band: [800, 1000], season: 'summer', exam: 1050, champ: { name: 'Bosun Pike', elo: 1000 },
 teacher: { name: 'Captain Marla', role: 'harbour master and endgame expert', look: { skin: '#a8714a', hair: '#1d1b22', shirt: '#2b5d8a', pants: '#24324a', hat: '#24324a' } },
 intro: 'Rookhaven adds deeper tactics (discovered attacks, double check, removing the defender) and your first endgame rules.',
 lessons: [
  { id: 'discovered', title: 'Discovered attacks', steps: [
    { say: 'In a <b>discovered attack</b> one piece moves out of the way and uncovers an attack by the piece behind it. The moving piece can make its own threat, so the opponent faces two at once.', fen: '4k3/8/8/8/8/4N3/8/4R1K1 w - - 0 1', arrows: 'e3d5 e1e8' },
    { task: 'Move the bishop with check, and your queen behind it attacks theirs.', fen: '3q2k1/5pp1/8/8/8/3B4/8/3Q2K1 w - - 0 1', sol: 'Bh7+ Kxh7 Qxd8' },
    { say: 'A <b>discovered check</b> is the strongest kind: the uncovered piece gives check, so the moving piece can go anywhere, even capture a queen.' },
    { ex: 'discoveredAttack', n: 3 },
  ], drill: 'discoveredAttack' },
  { id: 'doublecheck', title: 'Double check', steps: [
    { say: 'In a <b>double check</b> two pieces give check at once. Blocking or capturing can\'t stop both, so the king must move. Double checks often lead to mate.' },
    { task: 'Give a double check: move the knight so that it checks, and the rook behind it checks too.', fen: '4k3/8/8/8/4N3/8/8/4R1K1 w - - 0 1', sol: 'Nf6+', ok: 'Nd6+', free: 1 },
    { ex: 'doubleCheck', n: 3 },
  ], drill: 'doubleCheck' },
  { id: 'defender', title: 'Removing the defender', steps: [
    { say: 'If a piece is defended only once, <b>capture or chase away the defender</b>, then take the piece. Ask: "What is defending that?"' },
    { ex: 'capturingDefender', n: 3 },
  ], drill: 'capturingDefender' },
  { id: 'square', title: 'Pawn races: the rule of the square', steps: [
    { say: 'Can a king catch a passed pawn? Draw a square from the pawn to its promotion square. If the king can step into that square, it catches the pawn.', fen: '7k/8/8/p7/8/8/8/5K2 w - - 0 1', marks: 'a5 b5 c5 d5 e5 a4 b4 c4 d4 e4 a3 b3 c3 d3 e3 a2 b2 c2 d2 e2 a1 b1 c1 d1 e1' },
    { task: 'Step into the square and catch the pawn.', fen: '7k/8/8/p7/8/8/8/5K2 w - - 0 1', sol: 'Ke2', ok: 'Ke1' },
    { quiz: 'Black pawn on a5, your king on g1, White to move. Can you catch it?', fen: '7k/8/8/p7/8/8/8/6K1 w - - 0 1', opts: ['Yes', 'No'], a: 1, why: 'The square runs a5–e5–e1–a1. After Kf2 the pawn plays a4 and the square shrinks to a4–d4–d1–a1; the king is still outside.' },
  ] },
  { id: 'opposition', title: 'King and pawn: the opposition', steps: [
    { say: 'In king-and-pawn endings the kings fight for key squares. When the kings face each other with one square between them, the side that does <b>not</b> have to move has the <b>opposition</b>, and the other king must give way.', fen: '8/8/8/4k3/8/4K3/4P3/8 b - - 0 1', marks: 'e4' },
    { say: 'Rule of thumb: put your king <b>in front of</b> your pawn, not behind it. A king on the 6th rank in front of its pawn always wins (except with a rook pawn).' },
    { play: 'Black must give way. Win by promoting your pawn.', fen: '8/8/8/4k3/8/4K3/4P3/8 b - - 0 1', goal: 'promote', n: 25 },
    { play: 'Your king is already in front. Promote the pawn.', fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', goal: 'promote', n: 15 },
  ], drill: 'pawnEndgame' },
  { id: 'backrank', title: 'Back-rank danger', steps: [
    { say: 'When your king hides behind three unmoved pawns, any rook or queen check on the back rank may be mate. One move like h3 (or g3) gives it air. Watch for back-rank tricks for both sides.', fen: '6k1/5ppp/8/8/8/7P/5PP1/3R2K1 w - - 0 1', marks: 'h2' },
    { ex: 'backRankMate', n: 3 },
  ], drill: 'backRankMate' },
  { id: 'kingsafety', title: 'King safety', steps: [
    { say: 'A king left in the centre gets hit when the centre opens. <b>Castle early</b>, usually within the first ten moves, and keep the three pawns in front of your castled king where they are unless you have a good reason.' },
    { quiz: 'Your king is still on e1 and the e-file is about to open. What should you do?', opts: ['Castle now', 'Push the f-pawn to make room', 'Bring the queen out to defend'], a: 0, why: 'Castling takes the king off the file that is opening and brings a rook towards the centre.' },
    { say: 'When the <b>opponent</b> hasn\'t castled, open the centre: pawn breaks and rooks to the e- and d-files. Checks on an uncastled king often win material or the game.' },
    { ex: 'exposedKing', n: 2 },
    { ex: 'castling', n: 1 },
  ], drill: 'exposedKing' },
  { id: 'trades', title: 'Good and bad trades', steps: [
    { say: 'Every trade changes the position. <b>Trade when you are ahead</b> in material: it makes your extra piece count more. <b>Avoid trades when you are behind</b>, or when you are attacking.' },
    { say: 'Trade your <b>bad pieces</b> for their <b>good ones</b>: your passive bishop for their active knight, your idle rook for their rook on the open file. Keep the pieces that do a job.' },
    { quiz: 'You are a rook up. Your opponent offers a queen trade. Should you take it?', opts: ['Yes: trades help the side that is ahead', 'No: keep queens to attack', 'Only if you can also win a pawn'], a: 0, why: 'With the queens off, there is less danger to your king and your extra rook decides.' },
    { quiz: 'You are attacking the enemy king. They offer to trade queens. Usually you should:', opts: ['Avoid the trade and keep attacking', 'Trade at once', 'Trade and then trade the rooks too'], a: 0, why: 'The queen is your best attacker. Trading it is what the defender wants.' },
    { ex: 'endgame', n: 2 },
  ] },
 ] },

{
 id: 'queensmere', name: 'Queensmere', band: [1000, 1200], season: 'summer', exam: 1250, champ: { name: 'Lady Wren', elo: 1200 },
 teacher: { name: 'Lady Wren', role: 'the lakeside club champion', look: { skin: '#f0c8a0', hair: '#b04a2a', shirt: '#6a3d8f', pants: '#3a2a50', long: true } },
 intro: 'Queensmere is about combinations: luring, deflecting and overloading pieces, and the classic checkmate patterns.',
 lessons: [
  { id: 'deflection', title: 'Deflection', steps: [
    { say: '<b>Deflection</b> forces a defender away from its job, often with a check or a capture it must answer. Then what it was guarding falls.' },
    { ex: 'deflection', n: 3 },
  ], drill: 'deflection' },
  { id: 'attraction', title: 'Attraction (decoy)', steps: [
    { say: '<b>Attraction</b> lures a piece, usually the king, onto a bad square with a sacrifice. Then a fork or mate follows.' },
    { ex: 'attraction', n: 3 },
  ], drill: 'attraction' },
  { id: 'overload', title: 'Overloaded defenders', steps: [
    { say: 'A piece that defends two things at once is <b>overloaded</b>. Take one, and when it recaptures, the other is undefended. Count what each enemy piece is guarding.' },
    { ex: 'capturingDefender', n: 2 },
    { ex: 'deflection', n: 2 },
  ], drill: 'deflection' },
  { id: 'patterns', title: 'Classic mating patterns', steps: [
    { say: '<b>Smothered mate</b>: a knight mates a king boxed in by its own pieces.', fen: '6rk/6pp/7N/8/8/8/8/6K1 b - - 0 1', arrows: 'h6f7' },
    { say: '<b>Arabian mate</b>: rook and knight. The rook checks next to the cornered king and the knight guards it.', fen: '7k/7R/5N2/8/8/8/8/6K1 b - - 0 1' },
    { say: '<b>Anastasia\'s mate</b>: a knight cuts the king off from the side, and a rook or queen mates on the edge file.', fen: '8/4N1pk/8/7R/8/8/8/6K1 b - - 0 1' },
    { say: '<b>Boden\'s mate</b>: two bishops on crossing diagonals mate a king castled long.', fen: '2kr4/3p4/B7/8/5B2/8/8/6K1 b - - 0 1', arrows: 'a6b7 f4b8' },
    { ex: 'smotheredMate', n: 2 },
    { ex: 'arabianMate', n: 1 },
    { ex: 'anastasiaMate', n: 1 },
  ], drill: 'mateIn2' },
  { id: 'cct', title: 'Calculating forcing lines', steps: [
    { say: 'In every position spend a few seconds on a checklist: <b>my checks, my captures, my threats</b>, then <b>their</b> checks, captures and threats. Most tactics come from that scan.' },
    { say: 'When you find a good move, <b>look for a better one</b>. And before you play it, do the blunder check one last time.' },
    { ex: 'mateIn3', n: 2 },
    { ex: 'sacrifice', n: 2 },
  ], drill: 'mateIn3' },
  { id: 'promotion', title: 'Promotion tactics', steps: [
    { say: 'Passed pawns near promotion create tactics: deflect the blocker, sacrifice to clear the path, or promote with check. Sometimes the right promotion is to a knight (an <b>underpromotion</b>), when it gives a fork or mate.' },
    { ex: 'promotion', n: 2 },
    { ex: 'advancedPawn', n: 2 },
  ], drill: 'advancedPawn' },
  { id: 'traps', title: 'Opening traps', steps: [
    { say: 'Some opening mistakes lose at once. The best defence is to <b>know the famous traps</b> and to ask, every move, "why did they play that?". A free piece in the opening is sometimes bait.' },
    { say: '<b>Légal\'s mate</b>: Black has pinned the knight with ...Bg4 and then wasted a move. White breaks the pin by sacrificing the queen.', fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5', arrows: 'f3e5' },
    { task: 'Spring Légal\'s trap: give up your queen and mate!', fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5', sol: 'Nxe5 Bxd1 Bxf7+ Ke7 Nd5#', mate: 1 },
    { quiz: 'In Légal\'s trap, what should Black have done after Nxe5?', opts: ['Not take the queen: play ...dxe5 and accept losing a pawn', 'Take the queen anyway', 'Resign'], a: 0, why: 'After ...dxe5 Qxg4 White has won a pawn, but Black is still in the game. Taking the queen gets mated.' },
    { ex: 'opening', n: 3 },
  ], drill: 'opening' },
  { id: 'counting', title: 'Pawn endings: count it out', steps: [
    { say: 'Pawn endings are the most concrete of all: you can <b>count</b>. How many moves does my pawn need to promote? How many does their king need to catch it? Can I stop their pawn in time?' },
    { say: 'Before you trade the last pieces into a pawn ending, count it out to the end. A pawn ending is either won, drawn or lost, and there\'s no going back.' },
    { quiz: 'Your pawn needs 4 moves to promote. The enemy king needs 5 moves to catch it, and it is your move. What happens?', opts: ['You promote', 'The king catches it', 'It is a draw by repetition'], a: 0, why: 'You need fewer moves, and you move first. Use the rule of the square to check it quickly on the board.' },
    { ex: 'pawnEndgame', n: 3 },
  ], drill: 'pawnEndgame' },
 ] },

{
 id: 'gambit', name: 'Gambit Green', band: [1200, 1400], season: 'autumn', exam: 1450, champ: { name: 'Fen the Gambler', elo: 1400 },
 teacher: { name: 'Pip Hollis', role: 'gardener and positional player', look: { skin: '#e8b88f', hair: '#c9a25a', shirt: '#3f7a4a', pants: '#5a4630', hat: '#6e8f3a' } },
 intro: 'Gambit Green is where strategy starts: pawn structure, good and bad pieces, open files, and the two most important rook endgames.',
 lessons: [
  { id: 'structure', title: 'Pawn structure', steps: [
    { say: 'Pawns can\'t move back, so pawn weaknesses are permanent. <b>Isolated</b> pawns (no friendly pawn on a neighbouring file) need pieces to defend them. <b>Doubled</b> pawns are clumsy. A <b>backward</b> pawn sits behind its neighbours on a half-open file.', fen: '4k3/pp3ppp/8/3p4/8/8/PP3PPP/4K3 w - - 0 1', marks: 'd5' },
    { say: 'A <b>passed pawn</b> has no enemy pawns in front or on the files beside it. "Passed pawns must be pushed". Blockade an enemy passed pawn with a knight, right in front of it.', fen: '4k3/p4ppp/8/3P4/8/8/P4PPP/4K3 w - - 0 1', marks: 'd5' },
    { quiz: 'Which white pawn is isolated?', fen: '4k3/pp3ppp/8/8/3P4/8/PP3PPP/4K3 w - - 0 1', opts: ['a2', 'd4', 'g2'], a: 1, why: 'There are no white pawns on the c- or e-files, so the d4 pawn has no neighbour to protect it.' },
  ] },
  { id: 'pieces', title: 'Good and bad pieces', steps: [
    { say: 'A <b>bad bishop</b> is blocked by its own pawns on its colour. A <b>good bishop</b> has its pawns on the other colour. Put your pawns on the opposite colour to your bishop.', fen: '4k3/8/4p3/3pPp2/3P1P2/2B5/8/4K3 w - - 0 1' },
    { say: 'Knights love <b>outposts</b>: squares in the enemy half that no enemy pawn can attack, protected by your pawn. A knight on d5 or e5 like this can be stronger than a rook.', fen: 'r4rk1/pp3ppp/3p4/3Np3/4P3/8/PPP2PPP/R4RK1 w - - 0 1', marks: 'd5' },
    { say: '<b>Improve your worst piece.</b> When there\'s no tactic, find your least active piece and give it a better square.' },
  ] },
  { id: 'files', title: 'Open files and the 7th rank', steps: [
    { say: 'Rooks belong on <b>open files</b> (no pawns) or half-open files. Doubling rooks on an open file and invading the <b>7th rank</b> attacks pawns and traps the king.', fen: '6k1/1R3ppp/p7/8/8/8/5PPP/6K1 w - - 0 1', arrows: 'b7f7' },
    { say: 'Rooks go <b>behind passed pawns</b>, yours or the enemy\'s. From behind, the rook gets stronger as the pawn advances.' },
    { ex: 'rookEndgame', n: 3 },
  ], drill: 'rookEndgame' },
  { id: 'lucena', title: 'Lucena: the winning rook ending', steps: [
    { say: 'The <b>Lucena position</b>: your pawn is on the 7th, your king in front of it, their king cut off. You win by <b>building a bridge</b>: bring your rook to the 4th rank to block the checks.', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1' },
    { say: 'Plan: 1. Rd1+ to push their king further away. 2. Rd4! (the bridge). 3. Walk your king out; when the checks come, block with the rook.' },
    { play: 'Win: promote the pawn.', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', goal: 'promote', n: 25 },
  ] },
  { id: 'philidor', title: 'Philidor: the drawing rook ending', steps: [
    { say: 'Defending rook against rook and pawn? The <b>Philidor</b> method: keep your king in front of the pawn and your rook on your <b>3rd rank</b> (the 6th for Black), stopping the enemy king from coming forward.', fen: '4k3/8/r7/4PK2/8/8/8/7R b - - 0 1', arrows: 'a6h6' },
    { say: 'When the pawn steps forward to the 6th, the enemy king loses its shelter. Then drop your rook to the <b>back rank</b> of the board and check from behind forever.' },
    { play: 'Hold the draw for 25 moves.', fen: '4k3/8/r7/4PK2/8/8/8/7R b - - 0 1', goal: 'hold', n: 25, side: 'b' },
  ] },
  { id: 'quiet', title: 'Quiet moves and plans', steps: [
    { say: 'Not every strong move is a check or capture. A <b>quiet move</b> creates a threat the opponent can\'t meet. In puzzles, if forcing moves don\'t work, look for a quiet killer.' },
    { ex: 'quietMove', n: 3 },
  ], drill: 'quietMove' },
  { id: 'outposts', title: 'Outposts and weak squares', steps: [
    { say: 'A <b>weak square</b> (or <b>hole</b>) is a square that the enemy can no longer cover with a pawn. Pawns only move forward, so once the pawns that guarded it have gone past, the hole is there for good.', fen: 'r4rk1/pp3ppp/3p4/4p3/4P3/8/PPP2PPP/R4RK1 w - - 0 1', marks: 'd5' },
    { quiz: 'Which square is a hole in Black\'s position, a perfect home for a white knight?', fen: 'r4rk1/pp3ppp/3p4/4p3/4P3/8/PPP2PPP/R4RK1 w - - 0 1', opts: ['d5', 'f5', 'c5'], a: 0, why: 'No black pawn can ever attack d5: there is no c-pawn, and the e-pawn has gone past. f5 can still be hit by ...g6, and c5 by ...b6 or ...d6.' },
    { say: 'Steer your knights towards holes. Here the knight walks b1–c3–d5. On d5, protected by the e4 pawn, it attacks c7, e7, f6 and b6, and it can never be chased away. Only a piece can be traded for it.', fen: 'r4rk1/pp3ppp/3p4/4p3/4P3/8/PPP2PPP/RN3RK1 w - - 0 1', arrows: 'b1c3 c3d5' },
    { say: 'The defender\'s best answer is often to <b>trade off the piece that can reach the hole</b>, or the bishop of the same colour. Before you push a pawn, ask: which squares will I never be able to cover again?' },
    { quiz: 'You are Black. Pushing which pawn would leave a permanent hole on f6 and h6 next to your castled king?', opts: ['...g5', '...h6', '...a6'], a: 0, why: 'Once the g-pawn has gone to g5, nothing guards f6 and h6. ...h6 weakens g6 a little, but the g-pawn still covers f6 and h6.' },
  ] },
  { id: 'breaks', title: 'Pawn breaks', steps: [
    { say: 'A <b>pawn break</b> attacks the enemy pawns to open lines for your pieces. In the French Advance the pawns are locked, and Black breaks with ...c5 (and later ...f6).', fen: 'rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4', arrows: 'c5d4 f7f6' },
    { quiz: 'In a pawn chain, which pawn is usually best to attack?', opts: ['The base of the chain (the back pawn)', 'The head of the chain (the front pawn)', 'Neither: never attack a chain'], a: 0, why: 'Knock out the base and the whole chain loses its support. Here ...c5 hits d4, the base of White\'s d4–e5 chain.' },
    { say: 'Prepare a break before you play it: put a rook on the file it will open, and make sure the pawn is supported, so the break comes with force.' },
    { task: 'A pawn break can win material. Find it.', fen: 'r1bqk2r/ppp2ppp/3b1n2/8/3PP3/2N5/PP3PPP/R1BQKBNR w KQkq - 0 1', sol: 'e5' },
    { ex: 'advancedPawn', n: 2 },
  ], drill: 'middlegame' },
  { id: 'kingactive', title: 'The king in the endgame', steps: [
    { say: 'In the middlegame the king hides. In the endgame it is a strong piece: <b>centralise it</b> as soon as the queens are off. A king in the centre can attack pawns, support your own and stop enemy ones.' },
    { say: 'An <b>outside passed pawn</b>, far from the other pawns, is a decoy. Push it: the enemy king must run after it, and your king eats the pawns it left behind.', fen: '8/6pp/4k3/8/P3K3/8/6PP/8 w - - 0 1', marks: 'a4' },
    { play: 'Use your outside passed pawn and your king to win. Promote a pawn.', fen: '8/6pp/4k3/8/P3K3/8/6PP/8 w - - 0 1', goal: 'promote', n: 40 },
    { ex: 'pawnEndgame', n: 3 },
  ], drill: 'pawnEndgame' },
 ] },

{
 id: 'elderwood', name: 'Elderwood', band: [1400, 1600], season: 'autumn', exam: 1650, champ: { name: 'Hermit Rook', elo: 1600 },
 teacher: { name: 'Old Maud', role: 'the forest calculator', look: { skin: '#e8c4a8', hair: '#f0f0f0', shirt: '#7a3a2a', pants: '#3a2a20', long: true } },
 intro: 'Elderwood trains calculation: candidate moves, in-between moves, and the tactics that hide behind other pieces.',
 lessons: [
  { id: 'candidates', title: 'Candidate moves', steps: [
    { say: 'Before you calculate, list your <b>candidate moves</b>: 2 to 4 serious options, forcing moves first. Then calculate each one to a calm position and compare. This stops you from falling in love with the first idea.' },
    { quiz: 'Which candidate moves should you look at first?', opts: ['Checks, captures and threats', 'Moves that improve your pawn structure', 'The first move you saw'], a: 0, why: 'Forcing moves limit the opponent\'s replies, so they are the quickest to calculate, and tactics hide among them.' },
    { say: 'Calculate in <b>short, clear lines</b>: "I go here, they must go there, then I...". Stop when the position is quiet and judge it: material, king safety, activity.' },
    { ex: 'long', n: 3 },
  ], drill: 'long' },
  { id: 'intermezzo', title: 'The in-between move', steps: [
    { say: 'An <b>intermezzo</b> (zwischenzug): instead of the expected recapture, first play a stronger forcing move, a check or a bigger threat, and recapture later.' },
    { ex: 'intermezzo', n: 3 },
  ], drill: 'intermezzo' },
  { id: 'clearance', title: 'Clearance and interference', steps: [
    { say: '<b>Clearance</b>: move a piece out of the way, often with tempo, so another piece can use its square or line. <b>Interference</b>: put a piece between an enemy piece and what it defends.' },
    { ex: 'clearance', n: 2 },
    { ex: 'interference', n: 2 },
  ], drill: 'clearance' },
  { id: 'xray', title: 'X-rays', steps: [
    { say: 'An <b>x-ray</b>: a piece attacks or defends through another piece. A rook behind a rook, or a queen behind a bishop, still counts once the front piece moves or is captured.' },
    { ex: 'xRayAttack', n: 3 },
  ], drill: 'xRayAttack' },
  { id: 'defence', title: 'Finding the only defence', steps: [
    { say: 'Strong players are also stubborn defenders. When you are attacked, look for every resource: counter-threats, checks, giving back material, or a <b>defensive move</b> that stops everything at once.' },
    { ex: 'defensiveMove', n: 3 },
  ], drill: 'defensiveMove' },
  { id: 'zugzwang', title: 'Zugzwang', steps: [
    { say: '<b>Zugzwang</b>: every move makes the position worse, but you must move. It is the heart of king-and-pawn endings, and sometimes decides middlegames too.' },
    { ex: 'zugzwang', n: 3 },
  ], drill: 'zugzwang' },
  { id: 'keysquares', title: 'King and pawn: key squares', steps: [
    { say: 'Every pawn has <b>key squares</b>: if your king reaches one, the pawn promotes whatever the other king does. For a pawn on the 2nd, 3rd or 4th rank, they are the three squares two ranks in front of it.', fen: '8/8/8/8/8/3P4/8/8 w - - 0 1', marks: 'c5 d5 e5' },
    { click: 'Click the three key squares of this pawn on e4.', fen: '8/8/8/8/4P3/8/8/8 w - - 0 1', ans: 'd6 e6 f6' },
    { say: 'Once the pawn reaches the 5th rank, the squares <b>one</b> rank in front of it become key squares too. So the attacking king should <b>go first</b> and let the pawn follow: king in front, pawn behind.' },
    { play: 'Get your king to a key square, then promote.', fen: '8/3k4/8/8/4K3/3P4/8/8 w - - 0 1', goal: 'promote', n: 25 },
  ] },
  { id: 'triangle', title: 'Triangulation and the spare move', steps: [
    { say: 'Sometimes a king-and-pawn ending is won with the <b>other side</b> to move, but you have the move yourself. Then you <b>lose a move on purpose</b>.' },
    { say: 'Here, with Black to move, Black is in zugzwang: the king must step back from f5 and g6 and White\'s king walks in. With White to move, White plays <b>Ke4–e3–f3–e4</b>, a triangle of three moves. Black\'s king can only shuffle between two squares, so the same position comes back <b>with Black to move</b>.', fen: '8/8/4p1k1/4P3/4KP2/8/8/8 w - - 0 1', arrows: 'e4e3 e3f3 f3e4' },
    { quiz: 'Why does triangulation work?', opts: ['Your king can take three moves to get back where it was, while the enemy king can only go back and forth in two', 'It wins a pawn by force', 'It stops the enemy king from moving at all'], a: 0, why: 'Three moves against two: the triangle hands the move to the opponent, who is in zugzwang.' },
    { say: 'Spare pawn moves do the same job. In a king-and-pawn ending, <b>count your spare tempi</b> (pawn moves that change nothing) before you push: the side with more of them wins the battle of zugzwang.' },
    { ex: 'zugzwang', n: 2 },
    { ex: 'pawnEndgame', n: 2 },
  ], drill: 'pawnEndgame' },
  { id: 'breakthrough', title: 'Pawn breakthroughs', steps: [
    { say: 'Three pawns against three, each pair facing the other. It looks blocked, but the side to move can break through with a sacrifice and make a queen.', fen: '8/ppp5/8/PPP5/8/8/6k1/4K3 w - - 0 1' },
    { task: 'White to move. Break through and make a queen!', fen: '8/ppp5/8/PPP5/8/8/6k1/4K3 w - - 0 1', sol: 'b6 axb6 c6 bxc6 a6' },
    { say: 'The idea: the middle pawn sacrifices itself, then one outside pawn sacrifices itself, and the last one runs. Before pushing pawns in an ending, always check the enemy breakthroughs too.' },
    { ex: 'advancedPawn', n: 2 },
  ], drill: 'advancedPawn' },
 ] },

{
 id: 'fell', name: 'Fianchetto Fell', band: [1600, 1800], season: 'autumn', exam: 1850, champ: { name: 'Ragnar', elo: 1800 },
 teacher: { name: 'Ragnar', role: 'mountain guide and attacking player', look: { skin: '#e4b48c', hair: '#d8a040', shirt: '#8a2a2a', pants: '#3a3a3a', coat: '#5a4630' } },
 intro: 'Fianchetto Fell is about attack and defence: sacrifices against the king, pawn storms, and prophylaxis.',
 lessons: [
  { id: 'greek', title: 'The Greek gift', steps: [
    { say: 'The classic <b>bishop sacrifice on h7</b>: Bxh7+ Kxh7, Ng5+ and Qh5 (or Qd3). It works when a knight can reach g5 safely (here no black bishop guards g5), the queen can join, and Black has no knight on f6 to defend h7.', fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 1', arrows: 'd3h7' },
    { say: 'Check these conditions before sacrificing: can the black king escape to f6 or g6 safely? Can Black block the attack with ...f5 or ...Bf5? Calculate the main lines first.' },
    { task: 'All the conditions are there. Start the Greek gift!', fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 1', sol: 'Bxh7+ Kxh7 Ng5+', free: 1 }, // a deep sacrifice: a 12 s search confirms Bxh7+ (+5.4), the 1.5 s test search is too short
    { quiz: 'Which black piece most often stops the Greek gift?', opts: ['A knight on f6', 'A pawn on a6', 'A rook on a8'], a: 0, why: 'A knight on f6 guards h7 and can go to h5 or g4 to block the attack, so the sacrifice usually fails.' },
    { ex: 'kingsideAttack', n: 3 },
  ], drill: 'kingsideAttack' },
  { id: 'storm', title: 'Pawn storms and opposite castling', steps: [
    { say: 'When the kings castle on <b>opposite sides</b>, it\'s a race: push the pawns in front of the enemy king to open lines, and speed matters more than material.' },
    { say: 'When kings are on the <b>same side</b>, pawn storms weaken your own king. Attack with pieces first.' },
    { quiz: 'Kings are castled on opposite sides. What matters most?', opts: ['The speed of your attack', 'Keeping every pawn', 'Trading queens at once'], a: 0, why: 'Both sides storm the other king. A pawn or even a piece is worth less than a tempo.' },
    { ex: 'exposedKing', n: 3 },
  ], drill: 'exposedKing' },
  { id: 'sacrifice', title: 'Sacrifices', steps: [
    { say: 'A <b>sacrifice</b> gives material for something bigger: mate, a decisive attack, or winning more back. Calculate the forcing lines to the end; if you can\'t, judge what you get: open king, lead in development, initiative.' },
    { ex: 'sacrifice', n: 3 },
  ], drill: 'sacrifice' },
  { id: 'prophylaxis', title: 'Prophylaxis', steps: [
    { say: 'Every move, ask: <b>"What does my opponent want to do?"</b> If their plan is dangerous, stop it before it starts. This habit, more than anything else, separates 1800 from 1500.' },
    { say: 'Typical prophylactic moves: a3/h3 to stop pins and piece jumps, putting a rook on a file before it opens, moving your king off a dangerous diagonal before the tactic exists.' },
    { quiz: 'Your opponent wants to play ...Ng4, hitting your bishop on e3. What is the simple prophylactic move?', opts: ['h3', 'g3', 'Qd2'], a: 0, why: 'h3 takes the g4 square away from the knight (and the bishop) for good.' },
    { ex: 'defensiveMove', n: 2 },
  ] },
  { id: 'minors', title: 'Minor piece endings', steps: [
    { say: 'Bishops love open boards and pawns on both wings. Knights love closed positions and pawns on one wing. <b>Wrong rook pawn</b>: a bishop and rook pawn can\'t win if the bishop doesn\'t control the promotion square and the defending king reaches the corner.', fen: '7k/8/8/8/8/8/6KP/5B2 b - - 0 1', marks: 'h8' },
    { play: 'Hold the draw with your king in the corner for 20 moves.', fen: '7k/8/8/8/8/8/6KP/5B2 b - - 0 1', goal: 'hold', n: 20, side: 'b' },
    { ex: 'bishopEndgame', n: 2 },
    { ex: 'knightEndgame', n: 2 },
  ], drill: 'endgame' },
  { id: 'mates2', title: 'More mating patterns', steps: [
    { say: '<b>Hook mate</b>: a rook protected by a knight, which is itself protected by a pawn, mates next to the king. <b>Dovetail mate</b>: the queen mates from a diagonal square while the king\'s own pieces block its escape. <b>Double bishop mate</b>: two bishops on neighbouring diagonals.' },
    { ex: 'hookMate', n: 1 },
    { ex: 'dovetailMate', n: 1 },
    { ex: 'doubleBishopMate', n: 1 },
    { say: 'When you attack a king, picture these shapes. Many combinations are just a way of forcing one of them.' },
    { ex: 'mateIn3', n: 2 },
  ], drill: 'mateIn3' },
  { id: 'twoweak', title: 'The principle of two weaknesses', steps: [
    { say: 'One weakness can usually be defended. So strong players create a <b>second weakness</b> far from the first: the defender\'s pieces cannot cover both, and something gives.' },
    { say: 'In practice: tie the opponent down to the first target (a weak pawn, a back rank), then switch to the other side of the board and open a second front. Patience is part of the plan.' },
    { quiz: 'Your opponent defends a weak pawn on d5 perfectly. What is the best plan?', opts: ['Open a second front on the other wing', 'Keep piling up on d5 until they slip', 'Offer a draw'], a: 0, why: 'Their pieces are tied to d5. Attacking elsewhere stretches the defence until it breaks.' },
    { ex: 'endgame', n: 2 },
  ] },
  { id: 'drawing', title: 'Saving lost positions', steps: [
    { say: 'Some positions that look lost are draws if you know the trick. Queen against a pawn on the 7th is usually a win, but with a <b>c- or f-pawn</b> (or a rook pawn) and the attacking king far away, the defender draws by stalemate tricks.', fen: '6K1/8/8/8/8/8/1kp5/7Q w - - 0 1' },
    { say: 'The trick with the c-pawn: when the queen forces your king in front of the pawn, go to the corner instead. If the queen takes the pawn, it is stalemate.' },
    { play: 'You are Black. Hold the draw for 20 moves.', fen: '6K1/8/8/8/8/8/1kp5/7Q w - - 0 1', goal: 'hold', n: 20, side: 'b' },
    { say: 'Rook against bishop is also a draw: keep your king in the corner that is <b>not</b> the bishop\'s colour, and the bishop shields it from checks.', fen: '7k/R7/5K2/8/4b3/8/8/8 b - - 0 1', marks: 'h8' },
    { play: 'Rook against bishop. Hold the draw for 25 moves.', fen: '7k/R7/5K2/8/4b3/8/8/8 b - - 0 1', goal: 'hold', n: 25, side: 'b' },
  ] },
 ] },

{
 id: 'grandmoor', name: 'Grandmoor', band: [1800, 1900], season: 'winter', exam: 2050, champ: { name: 'Grandmaster Ilse', elo: 1900 },
 teacher: { name: 'Grandmaster Ilse', role: 'retired champion on the moor', look: { skin: '#f2d0b4', hair: '#7a7a8a', shirt: '#2a3a5a', pants: '#1d1b22', coat: '#4a5a7a', long: true } },
 intro: 'Grandmoor is deep strategy and technique: positional sacrifices, typical structures and converting an advantage.',
 lessons: [
  { id: 'exchange', title: 'Exchange sacrifices', steps: [
    { say: 'Giving a rook for a minor piece (the <b>exchange</b>) can be worth it: to destroy the pawns around a king, to win a dominant square for your knight, or to kill the opponent\'s only active piece.' },
    { ex: 'sacrifice', n: 2 },
    { ex: 'queensideAttack', n: 2 },
  ], drill: 'sacrifice' },
  { id: 'iqp', title: 'Typical structures', steps: [
    { say: 'The <b>isolated queen pawn</b> (IQP): the side with it wants activity and a kingside attack (pieces on e5, rook lift); the other side wants trades and to blockade on d5. ', fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1', marks: 'd4 d5' },
    { quiz: 'You have an isolated d-pawn. Which plan suits you?', opts: ['Keep pieces on and attack', 'Trade queens and head for an endgame', 'Push all your pawns on the queenside'], a: 0, why: 'The isolated pawn gives your pieces space and open lines. In an endgame it becomes a weakness.' },
    { say: 'The <b>minority attack</b> (Carlsbad structure): White pushes b4–b5 against Black\'s c6 pawn to create a weakness on the queenside.', fen: 'r1bq1rk1/pp1nbppp/2p2n2/3p2B1/3P4/2NBPN2/PP3PPP/R2QK2R w KQ - 0 1', arrows: 'b2b4 b4b5' },
  ] },
  { id: 'convert', title: 'Converting an advantage', steps: [
    { say: 'Ahead in material? <b>Trade pieces, not pawns.</b> Every trade makes your extra material count for more. Keep your king safe, take away counterplay, and don\'t hurry.' },
    { say: 'Ahead in development? <b>Open the position</b> before the opponent catches up. Behind? Keep it closed and trade attackers.' },
    { quiz: 'You are a knight up with all the other pieces still on. What usually makes the win easiest?', opts: ['Trade pieces', 'Trade pawns', 'Launch an attack at any cost'], a: 0, why: 'Every piece trade makes your extra knight a bigger share of the army. Trading pawns gives the opponent drawing chances.' },
    { ex: 'endgame', n: 3 },
  ], drill: 'endgame' },
  { id: 'queenend', title: 'Queen endings', steps: [
    { say: 'Queen endings are about checks. Keep your king sheltered from perpetual check, centralise your queen, and push the passed pawn with the queen in front or beside it.' },
    { ex: 'queenEndgame', n: 2 },
    { ex: 'queenRookEndgame', n: 2 },
  ], drill: 'queenEndgame' },
  { id: 'clock', title: 'Playing rapid well', steps: [
    { say: 'In rapid (10 to 15 minutes) the clock is part of the game. A simple plan: play the opening you know quickly, spend real time at the moments that decide the game (sacrifices, pawn breaks, trades into endgames), and keep at least a minute or two for the end.' },
    { quiz: 'You have 2 minutes left and your opponent has 6. What should you do?', opts: ['Play safe, simple moves and keep pieces protected', 'Start a long, complicated sacrifice', 'Spend a whole minute on the next move to be sure'], a: 0, why: 'Short on time, avoid complications and blunders. Make the opponent find the win.' },
    { say: 'After every game, <b>review it</b>. Find the moment where the evaluation changed most. Your own mistakes are your best teacher: the review adds them to your mistakes deck automatically.' },
  ] },
  { id: 'rookend', title: 'Rook endings you must know', steps: [
    { say: '"All rook endings are drawn" is a joke, but it holds a truth: the defender has many resources. Three rules: <b>keep your rook active</b>, put rooks <b>behind passed pawns</b>, and <b>cut the enemy king off</b>.' },
    { say: 'The <b>Vancura</b> defence against a rook pawn: your rook attacks the pawn <b>from the side</b>, along the 6th rank. White\'s rook is stuck in front of the pawn, and if White\'s king comes to protect the pawn, your rook checks it away from behind.', fen: 'R7/6k1/P4r2/1K6/8/8/8/8 b - - 0 1', arrows: 'f6a6' },
    { play: 'Vancura position. Hold the draw for 25 moves.', fen: 'R7/6k1/P4r2/1K6/8/8/8/8 b - - 0 1', goal: 'hold', n: 25, side: 'b' },
    { quiz: 'In a rook ending your rook can passively defend a pawn or actively attack theirs at the cost of your pawn. Which is usually right?', opts: ['Activate the rook, even for a pawn', 'Stay passive and keep the pawn', 'Trade rooks at once'], a: 0, why: 'A passive rook is a lost rook. An active rook often draws even a pawn down.' },
    { ex: 'rookEndgame', n: 3 },
  ], drill: 'rookEndgame' },
  { id: 'bishops', title: 'The bishop pair and opposite bishops', steps: [
    { say: 'Two bishops together are strong in open positions: they cover both colours and work across the whole board. Keep them, and open the position when you have them.' },
    { say: '<b>Opposite-coloured bishops</b> (one light, one dark) favour the <b>attacker</b> in the middlegame, because each bishop attacks squares the other can\'t defend. In the endgame they favour the <b>defender</b>: even two pawns down is often a draw.' },
    { say: 'Here White is a pawn up, but Black\'s king blocks the e-pawn and the bishop watches the h-pawn. Put your pawns where the enemy bishop can\'t attack them, and blockade on your bishop\'s colour.', fen: '3b4/4k3/8/4P2p/2BK3P/8/8/8 b - - 0 1' },
    { play: 'Opposite-coloured bishops, a pawn down. Hold the draw for 20 moves.', fen: '3b4/4k3/8/4P2p/2BK3P/8/8/8 b - - 0 1', goal: 'hold', n: 20, side: 'b' },
    { ex: 'bishopEndgame', n: 2 },
  ] },
  { id: 'think', title: 'A thinking routine', steps: [
    { say: 'Most games at this level are lost by one oversight, not by a lack of knowledge. Use the same routine every move: <b>1.</b> What did their last move change? What does it threaten? <b>2.</b> Checks, captures and threats for both sides. <b>3.</b> Candidate moves. <b>4.</b> Calculate. <b>5.</b> Blunder check before you let go of the piece.' },
    { quiz: 'Your opponent just made a quiet-looking move. What is the first question to ask?', opts: ['What does it threaten, and what has it changed?', 'Which of my pieces is worst?', 'How can I attack their king?'], a: 0, why: 'Their threat comes first. Only then do you look for your own plans.' },
    { say: 'When there is no tactic, use a plan: improve your worst piece, fix a weakness, or prepare a pawn break. When you are better, ask "how can they fight back?" and stop it first.' },
    { ex: 'crushing', n: 2 },
    { ex: 'defensiveMove', n: 2 },
  ], drill: 'advantage' },
 ] },

{
 id: 'kingspire', name: 'Kingspire', band: [1900, 2000], season: 'winter', exam: 2300, champ: { name: 'The King\'s Champion', elo: 2000 },
 teacher: { name: 'Aurelio', role: 'the King\'s champion', look: { skin: '#c89070', hair: '#1d1b22', shirt: '#c9a227', pants: '#2a2a40', coat: '#6a1f2a' } },
 intro: 'Kingspire is the final climb: long calculation, endgame mastery, and the last exam: puzzles at 2300 and a win against the 2000 champion.',
 lessons: [
  { id: 'deep', title: 'Long calculation', steps: [
    { say: 'At 2000 you must see four or five moves deep in forcing lines and visualise the board without moving pieces. Practise with long puzzles: <b>solve the whole line in your head before you touch a piece</b>.' },
    { ex: 'veryLong', n: 3 },
  ], drill: 'veryLong' },
  { id: 'kbn', title: 'Bishop and knight mate', steps: [
    { say: 'The hardest basic mate: king, bishop and knight. Mate only happens in a corner of the <b>bishop\'s colour</b>. Drive the king to the edge, then walk it to the right corner with the "W" knight manoeuvre.' },
    { play: 'Checkmate with bishop and knight. 50 moves. (Master challenge)', fen: '8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1', goal: 'mate', n: 50 },
  ] },
  { id: 'study', title: 'Endgame studies', steps: [
    { say: 'Composed studies show the most surprising ideas in chess: underpromotion, stalemate tricks, zugzwang. They train imagination.' },
    { ex: 'underPromotion', n: 2 },
    { ex: 'zugzwang', n: 2 },
  ], drill: 'endgame' },
  { id: 'improve', title: 'How to keep improving', steps: [
    { say: 'Your formula from here: tactics every day (puzzles at your level and a little above), one or two serious rapid games, a careful review of each, and steady work on openings and endgames.' },
    { say: 'Play humans too. Bots are honest practice, but real rapid games against people are the true test of your rating. When you can beat the King\'s Champion and solve 2300 puzzles, you are ready for 2000.' },
  ] },
  { id: 'cutoff', title: 'Winning rook endings: cut the king off', steps: [
    { say: 'Rook and pawn against rook is usually a draw if the defending king stands in front of the pawn. But if the king is <b>cut off</b> by your rook, two or more files away, you win: march the pawn with your king, and build the Lucena bridge at the end.', fen: 'r7/8/6k1/8/3P4/3K4/8/4R3 w - - 0 1', arrows: 'e1e8' },
    { say: 'Keep the cut-off rook where it is. Walk your king forward in front of the pawn, shielding it from checks, and push the pawn when it is safe.' },
    { play: 'Win: promote the pawn. 40 moves.', fen: 'r7/8/6k1/8/3P4/3K4/8/4R3 w - - 0 1', goal: 'promote', n: 40 },
  ] },
  { id: 'longmates', title: 'Long mating attacks', steps: [
    { say: 'At 2000, attacks are rarely mate in two. You must see <b>mate in four or five</b>, keeping track of every square the enemy king can reach. Calculate the checks first: they leave the defender the fewest choices.' },
    { ex: 'mateIn4', n: 3 },
    { ex: 'mateIn5', n: 1 },
  ], drill: 'mateIn4' },
  { id: 'practical', title: 'Practical play', steps: [
    { say: '<b>When you are winning</b>, keep it simple: take away counterplay, trade pieces, and don\'t look for the prettiest finish. <b>When you are losing</b>, make it hard: keep pieces on, set problems, and create chaos the opponent has to solve.' },
    { quiz: 'You are a pawn down in a quiet position. Which is usually the best practical choice?', opts: ['Keep pieces on and create problems', 'Trade everything and hope for a draw', 'Resign'], a: 0, why: 'Trades help the side with more material. Complications give your opponent chances to go wrong.' },
    { say: 'Strong players are also stubborn. Look for a fortress, a perpetual check or a stalemate trick before you give up. Many points are won by the player who keeps fighting.' },
    { ex: 'advantage', n: 2 },
    { ex: 'defensiveMove', n: 2 },
  ], drill: 'crushing' },
 ] },
];

/* ---------- endgame garden: play these out against the computer ---------- */
window.ENDGAMES = [
 { id: 'kqk', v: 2, title: 'Queen mate', fen: '8/8/8/3k4/8/8/8/4K1Q1 w - - 0 1', goal: 'mate', n: 20, tip: 'Queen a knight\'s move from the king, shrink the box, then bring your king.' },
 { id: 'rrk', v: 2, title: 'Two-rook ladder', fen: '8/8/3k4/8/8/8/8/R5RK w - - 0 1', goal: 'mate', n: 15, tip: 'Alternate rook checks; if the king attacks a rook, swing it far away.' },
 { id: 'krk', v: 2, title: 'Rook mate', fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', goal: 'mate', n: 35, tip: 'Cut the king off, use opposition, check from the side.' },
 { id: 'rookpawn', v: 4, title: 'Rook pawn (defend)', fen: '7k/8/8/7P/8/6K1/8/8 b - - 0 1', goal: 'hold', n: 15, side: 'b', tip: 'A rook pawn can\'t win if your king reaches the corner in front of it.' },
 { id: 'opp1', v: 4, title: 'Opposition win', fen: '8/8/8/4k3/8/4K3/4P3/8 b - - 0 1', goal: 'promote', n: 25, tip: 'King in front of the pawn. Take the opposition.' },
 { id: 'opp2', v: 4, title: 'King on the 6th', fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', goal: 'promote', n: 15, tip: 'With the king on the 6th in front of the pawn you always win.' },
 { id: 'kpk3', v: 4, title: 'Outflank', fen: '8/8/3k4/8/3K4/3P4/8/8 w - - 0 1', goal: 'promote', n: 30, tip: 'Use the spare pawn move to win the opposition.' },
 { id: 'lucena', v: 6, title: 'Lucena', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', goal: 'promote', n: 25, tip: 'Check the king away, then build a bridge on the 4th rank.' },
 { id: 'philidor', v: 6, title: 'Philidor (defend)', fen: '4k3/8/r7/4PK2/8/8/8/7R b - - 0 1', goal: 'hold', n: 25, side: 'b', tip: 'Rook on the 6th; when the pawn reaches the 6th, check from behind.' },
 { id: 'outside', v: 6, title: 'Outside passed pawn', fen: '8/6pp/4k3/8/P3K3/8/6PP/8 w - - 0 1', goal: 'promote', n: 40, tip: 'Push the a-pawn to drag Black\'s king away, then eat the kingside pawns.' },
 { id: 'keysq', v: 7, title: 'Key squares', fen: '8/3k4/8/8/4K3/3P4/8/8 w - - 0 1', goal: 'promote', n: 25, tip: 'Get your king to c5, d5 or e5 first, then the pawn walks home.' },
 { id: 'breakthrough', v: 7, title: 'Breakthrough', fen: '8/ppp5/8/PPP5/8/8/6k1/4K3 w - - 0 1', goal: 'promote', n: 6, tip: 'Sacrifice the middle pawn, then an outside one.' },
 { id: 'wrongb', v: 8, title: 'Wrong bishop (defend)', fen: '7k/8/8/8/8/8/6KP/5B2 b - - 0 1', goal: 'hold', n: 20, side: 'b', tip: 'Stay in the corner. The bishop can\'t control h8.' },
 { id: 'qvp', v: 8, title: 'Queen vs pawn', fen: '8/8/8/8/8/8/2kp4/K6Q w - - 0 1', goal: 'mate', n: 30, tip: 'Check and pin to force the king in front of the pawn, then bring your king one step.' },
 { id: 'rvp', v: 8, title: 'Rook vs pawn', fen: '8/8/8/8/1k6/8/1p6/K1R5 w - - 0 1', goal: 'hold', n: 15, tip: 'Stop the pawn; don\'t let it promote.' },
 { id: 'qvcp', v: 8, title: 'Queen vs c-pawn (defend)', fen: '6K1/8/8/8/8/8/1kp5/7Q w - - 0 1', goal: 'hold', n: 20, side: 'b', tip: 'When forced in front of the pawn, go to the corner: taking the pawn would be stalemate.' },
 { id: 'rvb', v: 8, title: 'Rook vs bishop (defend)', fen: '7k/R7/5K2/8/4b3/8/8/8 b - - 0 1', goal: 'hold', n: 25, side: 'b', tip: 'Stay in the corner that is not your bishop\'s colour; block checks with the bishop.' },
 { id: 'vancura', v: 9, title: 'Vancura (defend)', fen: 'R7/6k1/P4r2/1K6/8/8/8/8 b - - 0 1', goal: 'hold', n: 25, side: 'b', tip: 'Attack the a-pawn from the side; check from behind when the king comes close.' },
 { id: 'ocb', v: 9, title: 'Opposite bishops (defend)', fen: '3b4/4k3/8/4P2p/2BK3P/8/8/8 b - - 0 1', goal: 'hold', n: 20, side: 'b', tip: 'Blockade the e-pawn with your king; your bishop guards h4 and the dark squares.' },
 { id: 'kbn', v: 10, title: 'Bishop + knight mate', fen: '8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1', goal: 'mate', n: 50, tip: 'Mate happens in the corner of the bishop\'s colour.' },
 { id: 'cutoff', v: 10, title: 'Rook ending: king cut off', fen: 'r7/8/6k1/8/3P4/3K4/8/4R3 w - - 0 1', goal: 'promote', n: 40, tip: 'Keep Black\'s king cut off on the e-file. King in front of the pawn, then build a bridge.' },
];

/* ---------- opening library ----------
   Each line: moves in SAN with {comments}. side = the colour you play. */
window.OPENINGS = [
 { id: 'italian', side: 'w', v: 2, name: 'Italian Game', about: 'You play 1.e4 and Bc4: quick development, castle, then a slow build-up with c3 and d3 (later d4).', lines: [
  { name: 'Giuoco Pianissimo', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 {The bishop aims at f7, the weakest point near the black king.} Bc5 4.c3 {Preparing d4 one day.} Nf6 5.d3 d6 6.O-O O-O 7.Re1 a6 8.a4 {Keeps your bishop from being chased by ...b5.}' },
  { name: 'Two Knights, quiet', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.d3 {Simply protects e4.} Be7 5.O-O O-O 6.Re1 d6 7.c3 {Room for the bishop on c2 and a later d4.}' },
  { name: 'Two Knights with ...Bc5', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.d3 Bc5 5.c3 d6 6.O-O O-O 7.Re1 a6 8.Bb3 {Tucking the bishop away from ...b5 and ...Na5.}' },
  { name: 'Philidor Defence', pgn: '1.e4 e5 2.Nf3 d6 {Solid but passive.} 3.d4 {Take the centre.} exd4 4.Nxd4 Nf6 5.Nc3 Be7 6.Be2 O-O 7.O-O {More space for White.}' },
  { name: 'Petrov Defence', pgn: '1.e4 e5 2.Nf3 Nf6 3.Nxe5 d6 {Not 3...Nxe4? 4.Qe2! and Black is in trouble.} 4.Nf3 Nxe4 5.d4 d5 6.Bd3 Nc6 7.O-O Be7 8.c4' },
  { name: 'Hungarian Defence', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Be7 4.d4 exd4 5.Nxd4 Nf6 6.Nc3 O-O 7.O-O d6 8.h3 {Comfortable space advantage.}' },
 ] },
 { id: 'anti-sicilian', side: 'w', v: 3, name: 'Alapin vs the Sicilian', about: 'Against 1...c5 you play 2.c3 and d4: a big centre without memorising the main-line Sicilian.', lines: [
  { name: '2...d5', pgn: '1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 e6 6.Be2 Nc6 7.O-O {Simple development; White hopes to use the d4 pawn as a space gainer.}' },
  { name: '2...Nf6', pgn: '1.e4 c5 2.c3 Nf6 3.e5 Nd5 4.d4 cxd4 5.Nf3 Nc6 6.cxd4 d6 7.Bc4 {Hitting the knight on d5.} Nb6 8.Bb5' },
  { name: '2...e6', pgn: '1.e4 c5 2.c3 e6 3.d4 d5 4.exd5 exd5 5.Nf3 Nc6 6.Be2 Nf6 7.O-O Be7 8.dxc5 Bxc5 {Black has an isolated pawn.}' },
  { name: '2...Nc6', pgn: '1.e4 c5 2.c3 Nc6 3.d4 cxd4 4.cxd4 d5 5.exd5 Qxd5 6.Nf3 e5 7.Nc3 Bb4 8.Bd2' },
 ] },
 { id: 'vs-french-caro', side: 'w', v: 4, name: 'Advance vs French and Caro-Kann', about: 'Against 1...e6 and 1...c6 you push e5 and grab space.', lines: [
  { name: 'French Advance', pgn: '1.e4 e6 2.d4 d5 3.e5 {Space on the kingside.} c5 4.c3 Nc6 5.Nf3 Qb6 6.a3 {Preparing b4.} c4 7.Nbd2 Na5 8.Rb1' },
  { name: 'French Advance ...Bd7', pgn: '1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Bd7 6.Be2 Nge7 7.O-O Ng6 8.g3' },
  { name: 'Caro-Kann Advance', pgn: '1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 c5 6.Be3 {Pressure on c5.} Nd7 7.O-O Ne7 8.c4' },
  { name: 'Caro-Kann ...c5', pgn: '1.e4 c6 2.d4 d5 3.e5 c5 4.dxc5 e6 5.Be3 Nd7 6.Bb5 Qc7 7.Nf3' },
 ] },
 { id: 'vs-other', side: 'w', v: 4, name: '1.e4 vs everything else', about: 'Scandinavian, Pirc, Alekhine and Modern: simple, central setups.', lines: [
  { name: 'Scandinavian ...Qxd5', pgn: '1.e4 d5 2.exd5 Qxd5 3.Nc3 {Developing with tempo.} Qa5 4.d4 Nf6 5.Nf3 c6 6.Bc4 Bf5 7.Bd2 e6 8.Qe2' },
  { name: 'Scandinavian ...Nf6', pgn: '1.e4 d5 2.exd5 Nf6 3.d4 Nxd5 4.Nf3 Bg4 5.Be2 e6 6.O-O Be7 7.c4 Nb6 8.Nc3' },
  { name: 'Pirc', pgn: '1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 {Plan: f3, O-O-O, h4: attack!} O-O 6.f3 c6 7.Nge2' },
  { name: 'Alekhine', pgn: '1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Bg4 5.Be2 e6 6.O-O Be7 7.c4 Nb6 8.h3' },
 ] },
 { id: 'e5', side: 'b', v: 2, name: '1...e5 for Black', about: 'Against 1.e4 you play 1...e5 and develop quickly. These lines cover the moves you will meet most.', lines: [
  { name: 'Italian: ...Bc5', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 {Mirror White\'s bishop.} 4.c3 Nf6 5.d3 d6 6.O-O O-O 7.Re1 a6 {A hole for the bishop on a7.}' },
  { name: 'Italian: early Ng5?', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.Ng5 {Attacking f7, but nothing defends the knight.} Qxg5 {Just take it: Black is a piece up.} 5.d4 Qxg2 {And a pawn, hitting the rook.} 6.Qf3 Qxf3 {Trade queens and enjoy the extra piece.}' },
  { name: 'Evans Gambit', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 exd4 7.O-O Nge7 {The knight protects f5 and c6, and ...d5 is coming.} 8.cxd4 d5 {Give back the pawn to free your game.} 9.exd5 Nxd5 10.Ba3 Be6' },
  { name: 'Ruy Lopez', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Bb7' },
  { name: 'Ruy Lopez Exchange', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6 {Recapture toward the centre? Here ...dxc6 opens your bishop.} 5.O-O f6 6.d4 exd4 7.Nxd4 c5 8.Nb3 Qxd1 9.Rxd1' },
  { name: 'Scotch', pgn: '1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Nf6 5.Nxc6 bxc6 6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6' },
  { name: 'Four Knights', pgn: '1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 Bb4 5.O-O O-O 6.d3 d6 7.Bg5 Bxc3 8.bxc3' },
  { name: 'Early queen (Qh5)', pgn: '1.e4 e5 2.Qh5 {Attacks e5 and f7.} Nc6 3.Bc4 g6 {Blocks the queen.} 4.Qf3 Nf6 {Defends f7 and develops.} 5.Ne2 Bg7 6.d3 O-O' },
  { name: 'Vienna', pgn: '1.e4 e5 2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5 5.f4 d6 6.Nf3 Ng4 7.Ng5 O-O' },
  { name: 'King\'s Gambit', pgn: '1.e4 e5 2.f4 exf4 3.Nf3 d5 {Strike back in the centre.} 4.exd5 Nf6 5.c4 c6 6.d4 Bb4+ 7.Nc3 O-O' },
  { name: 'Bishop\'s Opening', pgn: '1.e4 e5 2.Bc4 Nf6 3.d3 Bc5 4.Nf3 d6 5.c3 O-O 6.O-O a6' },
  { name: 'Centre Game', pgn: '1.e4 e5 2.d4 exd4 3.Qxd4 Nc6 {Develop with tempo.} 4.Qe3 Nf6 5.Nc3 Bb4 6.Bd2 O-O 7.O-O-O Re8' },
 ] },
 { id: 'qgd', side: 'b', v: 3, name: 'Queen\'s Gambit Declined for Black', about: 'Against 1.d4 you play 1...d5 and ...e6: a solid centre and easy development.', lines: [
  { name: 'Classical', pgn: '1.d4 d5 2.c4 e6 {Keep the d5 pawn protected.} 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 h6 7.Bh4 b6 {The bishop will come to b7.}' },
  { name: 'Exchange', pgn: '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 Be7 6.e3 c6 7.Bd3 O-O 8.Qc2 Nbd7 9.Nf3 Re8' },
  { name: '5.Bf4', pgn: '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Nf3 Be7 5.Bf4 O-O 6.e3 c5 {Strike at the centre.} 7.dxc5 Bxc5' },
  { name: 'Catalan', pgn: '1.d4 d5 2.c4 e6 3.Nf3 Nf6 4.g3 Be7 5.Bg2 O-O 6.O-O dxc4 7.Qc2 a6 8.Qxc4 b5' },
  { name: 'London System', pgn: '1.d4 d5 2.Bf4 Nf6 3.e3 c5 {The best answer: hit d4 at once.} 4.c3 Nc6 5.Nd2 e6 6.Ngf3 Bd6 7.Bg3 O-O 8.Bd3' },
  { name: 'Colle', pgn: '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.b3 Nc6 6.O-O Bd6 7.Bb2 O-O' },
  { name: 'Queen\'s Gambit Accepted? No: declined vs 3.Nf3', pgn: '1.d4 d5 2.c4 e6 3.Nf3 Nf6 4.Nc3 Be7 5.Bg5 O-O 6.e3 h6 7.Bh4 b6 8.cxd5 Nxd5' },
 ] },
 { id: 'd4-sidelines', side: 'b', v: 5, name: 'Black vs 1.d4 sidelines', about: 'Answers to the systems club players love: 2.Bg5, the Jobava London, the Stonewall and the Blackmar-Diemer Gambit.', lines: [
  { name: '2.Bg5', pgn: '1.d4 d5 2.Bg5 c6 {Prepares ...Qb6, hitting b2.} 3.e3 Qb6 4.Qc1 Bf5 5.c4 e6 6.Nc3 Nd7 {Solid: the bishop got out before ...e6.}' },
  { name: 'Jobava London', pgn: '1.d4 d5 2.Nc3 Nf6 3.Bf4 e6 4.e3 Bb4 {Pin the knight; ...Ne4 may follow.} 5.Bd3 c5 6.Nf3 Nc6 7.O-O O-O' },
  { name: 'Stonewall', pgn: '1.d4 d5 2.e3 Nf6 3.Bd3 c5 4.c3 Nc6 5.f4 Bg4 {Develop the bishop before ...e6 locks it in.} 6.Nf3 e6 7.O-O Bd6' },
  { name: 'Blackmar-Diemer', pgn: '1.d4 d5 2.e4 dxe4 3.Nc3 Nf6 4.f3 exf3 5.Nxf3 e6 {Calm development: keep the pawn and finish your setup.} 6.Bg5 Be7 7.Bd3 Nbd7 8.O-O c5' },
 ] },
 { id: 'italian-deep', side: 'w', v: 6, name: 'Italian Game: plans', about: 'The slow Italian in depth: the knight\'s journey to g3, and the sharp d4 line when Black allows it.', lines: [
  { name: 'Nbd2–f1–g3', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3 d6 6.O-O O-O 7.Re1 a6 8.a4 Ba7 9.h3 h6 10.Nbd2 Re8 11.Nf1 {The knight heads for g3, eyeing f5.} Be6 12.Bxe6 Rxe6 13.Ng3' },
  { name: 'Two Knights: d3 and Bb5', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.d3 Be7 5.O-O O-O 6.Re1 d6 7.c3 Na5 {Chasing the bishop.} 8.Bb5 a6 9.Ba4 b5 10.Bc2 c5 11.Nbd2 {A Ruy Lopez setup: Nf1 and d4 are next.}' },
  { name: 'The d4 break', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 {The direct way.} exd4 6.e5 d5 {Black\'s best: hit back in the centre.} 7.Bb5 Ne4 8.cxd4 Bb6 9.Nc3 O-O 10.Be3' },
 ] },
 { id: 'e5-deep', side: 'b', v: 6, name: '1...e5: the Italian in depth', about: 'What to do when White plays the sharp d4 lines of the Italian, or gambits on b4.', lines: [
  { name: 'Italian: 6.e5', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.e5 d5 {Counter in the centre.} 7.Bb5 Ne4 8.cxd4 Bb6 9.Nc3 O-O 10.Be3 Bg4' },
  { name: 'Italian: 6.cxd4', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Nbxd2 d5 {Break up White\'s centre.} 9.exd5 Nxd5 10.Qb3 Nce7 11.O-O O-O' },
  { name: 'Italian: quiet 4.O-O', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.O-O Nf6 5.d3 d6 6.c3 O-O 7.Re1 a6 8.a4 Ba7 9.h3 h6' },
 ] },
 { id: 'alapin-deep', side: 'w', v: 7, name: 'Alapin: the isolated pawn', about: 'Many Alapin lines give White an isolated d-pawn. Use the activity: pieces up, attack on the kingside.', lines: [
  { name: '2...d5 IQP', pgn: '1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 e6 6.Be2 Nc6 7.O-O cxd4 8.cxd4 Be7 9.Nc3 {Gaining time on the queen.} Qd6 10.Nb5 Qd8 11.Bf4 {Active pieces make up for the isolated pawn.}' },
  { name: '2...e6: into a French', pgn: '1.e4 c5 2.c3 e6 3.d4 d5 4.e5 {A French Advance where Black has spent a move on ...c5.} Nc6 5.Nf3 Qb6 6.a3 c4 7.Nbd2' },
  { name: '2...g6', pgn: '1.e4 c5 2.c3 g6 3.d4 cxd4 4.cxd4 d5 5.e5 {Shut out the g7 bishop.} Nc6 6.Nc3 Bg7 7.Bb5' },
 ] },
 { id: 'ruy-deep', side: 'b', v: 7, name: 'Ruy Lopez: the closed lines', about: 'The Spanish main lines for Black: ...b5, ...d6, ...O-O and a choice of plans against d4.', lines: [
  { name: 'Zaitsev setup', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Bb7 10.d4 Re8 {Pressure on e4.} 11.Nbd2 Bf8 12.a3 h6 13.Bc2 Nb8 14.b4 Nbd7' },
  { name: '9.d4 Bg4', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.d4 Bg4 {Pin the knight that guards d4.} 10.Be3 exd4 11.cxd4 Na5 12.Bc2 Nc4 13.Bc1 c5' },
  { name: 'Anti-Marshall 8.a4', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 O-O 8.a4 Bb7 9.d3 d6 10.Nc3 Na5 11.Ba2 b4 12.Ne2 c5' },
  { name: '5.d3', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.d3 b5 6.Bb3 Be7 7.O-O O-O 8.a4 b4 {Gain space instead of allowing axb5.} 9.a5 d6 10.Nbd2 Bb7' },
 ] },
 { id: 'advance-deep', side: 'w', v: 8, name: 'Advance French and Caro: plans', about: 'Deeper Advance lines: hold the e5 pawn, gain space on the queenside, and attack where you have space.', lines: [
  { name: 'French: 6.a3 c4 plan', pgn: '1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Qb6 6.a3 c4 7.Nbd2 Na5 8.Rb1 Bd7 9.Be2 Ne7 10.O-O Nf5 {Black aims at d4; keep it protected.} 11.g4 Ne7 12.Nh4' },
  { name: 'Caro: Short system', pgn: '1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 c5 6.Be3 cxd4 7.Nxd4 Ne7 8.c4 Nbc6 9.Qa4 {Pinning the knight and pressing on d5.}' },
 ] },
 { id: 'qgd-deep', side: 'b', v: 8, name: 'QGD: Tartakower and Carlsbad', about: 'The QGD main lines for Black: the Tartakower with ...b6, and the Carlsbad structure after the exchange.', lines: [
  { name: 'Tartakower', pgn: '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 h6 7.Bh4 b6 8.cxd5 Nxd5 9.Bxe7 Qxe7 10.Nxd5 exd5 11.Rc1 Be6 12.Qa4 c5 {Hanging pawns: active and dynamic.} 13.Qa3 Rc8' },
  { name: 'Exchange: Nge2 plan', pgn: '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 Be7 6.e3 c6 7.Bd3 Nbd7 8.Qc2 O-O 9.Nge2 Re8 10.O-O Nf8 11.f3 Be6 {White wants e4; keep d5 strong.}' },
  { name: 'Exchange: minority attack', pgn: '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 Be7 6.e3 c6 7.Bd3 Nbd7 8.Qc2 O-O 9.Nf3 Re8 10.O-O Nf8 11.Rab1 Ne4 {Trade pieces and look for play on the kingside.} 12.Bxe7 Qxe7' },
  { name: '5.Bf4 main line', pgn: '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Nf3 Be7 5.Bf4 O-O 6.e3 c5 7.dxc5 Bxc5 8.Qc2 Nc6 9.a3 Qa5 10.Rd1 Re8' },
 ] },
 { id: 'flank', side: 'b', v: 4, name: 'Black vs 1.c4 and 1.Nf3', about: 'Simple central replies to the flank openings.', lines: [
  { name: 'English', pgn: '1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.g3 d5 5.cxd5 Nxd5 6.Bg2 Nb6 7.O-O Be7' },
  { name: 'Réti', pgn: '1.Nf3 d5 2.g3 Nf6 3.Bg2 e6 4.O-O Be7 5.d3 O-O 6.Nbd2 c5' },
  { name: 'Réti with c4', pgn: '1.Nf3 d5 2.c4 e6 3.g3 Nf6 4.Bg2 Be7 5.O-O O-O 6.b3 c5' },
 ] },
];
