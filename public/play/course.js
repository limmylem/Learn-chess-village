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
 ] },

{
 id: 'elderwood', name: 'Elderwood', band: [1400, 1600], season: 'autumn', exam: 1650, champ: { name: 'Hermit Rook', elo: 1600 },
 teacher: { name: 'Old Maud', role: 'the forest calculator', look: { skin: '#e8c4a8', hair: '#f0f0f0', shirt: '#7a3a2a', pants: '#3a2a20', long: true } },
 intro: 'Elderwood trains calculation: candidate moves, in-between moves, and the tactics that hide behind other pieces.',
 lessons: [
  { id: 'candidates', title: 'Candidate moves', steps: [
    { say: 'Before you calculate, list your <b>candidate moves</b>: 2 to 4 serious options, forcing moves first. Then calculate each one to a calm position and compare. This stops you from falling in love with the first idea.' },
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
 ] },

{
 id: 'fell', name: 'Fianchetto Fell', band: [1600, 1800], season: 'autumn', exam: 1850, champ: { name: 'Ragnar', elo: 1800 },
 teacher: { name: 'Ragnar', role: 'mountain guide and attacking player', look: { skin: '#e4b48c', hair: '#d8a040', shirt: '#8a2a2a', pants: '#3a3a3a', coat: '#5a4630' } },
 intro: 'Fianchetto Fell is about attack and defence: sacrifices against the king, pawn storms, and prophylaxis.',
 lessons: [
  { id: 'greek', title: 'The Greek gift', steps: [
    { say: 'The classic <b>bishop sacrifice on h7</b>: Bxh7+ Kxh7, Ng5+ and Qh5 (or Qd3). It works when a knight can reach g5, the queen can join, and Black has no knight on f6 to defend h7.', fen: 'r1bq1rk1/pppnbppp/4p3/3pP3/3P4/3B1N2/PPP2PPP/RNBQK2R w KQ - 0 1', arrows: 'd3h7' },
    { say: 'Check these conditions before sacrificing: can the black king escape to f6 or g6 safely? Can Black block the attack with ...f5 or ...Bf5? Calculate the main lines first.' },
    { ex: 'kingsideAttack', n: 3 },
  ], drill: 'kingsideAttack' },
  { id: 'storm', title: 'Pawn storms and opposite castling', steps: [
    { say: 'When the kings castle on <b>opposite sides</b>, it\'s a race: push the pawns in front of the enemy king to open lines, and speed matters more than material.' },
    { say: 'When kings are on the <b>same side</b>, pawn storms weaken your own king. Attack with pieces first.' },
    { ex: 'exposedKing', n: 3 },
  ], drill: 'exposedKing' },
  { id: 'sacrifice', title: 'Sacrifices', steps: [
    { say: 'A <b>sacrifice</b> gives material for something bigger: mate, a decisive attack, or winning more back. Calculate the forcing lines to the end; if you can\'t, judge what you get: open king, lead in development, initiative.' },
    { ex: 'sacrifice', n: 3 },
  ], drill: 'sacrifice' },
  { id: 'prophylaxis', title: 'Prophylaxis', steps: [
    { say: 'Every move, ask: <b>"What does my opponent want to do?"</b> If their plan is dangerous, stop it before it starts. This habit, more than anything else, separates 1800 from 1500.' },
    { say: 'Typical prophylactic moves: a3/h3 to stop pins and piece jumps, putting a rook on a file before it opens, moving your king off a dangerous diagonal before the tactic exists.' },
    { ex: 'defensiveMove', n: 2 },
  ] },
  { id: 'minors', title: 'Minor piece endings', steps: [
    { say: 'Bishops love open boards and pawns on both wings. Knights love closed positions and pawns on one wing. <b>Wrong rook pawn</b>: a bishop and rook pawn can\'t win if the bishop doesn\'t control the promotion square and the defending king reaches the corner.', fen: '7k/8/8/8/8/8/6KP/5B2 b - - 0 1', marks: 'h8' },
    { play: 'Hold the draw with your king in the corner for 20 moves.', fen: '7k/8/8/8/8/8/6KP/5B2 b - - 0 1', goal: 'hold', n: 20, side: 'b' },
    { ex: 'bishopEndgame', n: 2 },
    { ex: 'knightEndgame', n: 2 },
  ], drill: 'endgame' },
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
    { say: 'The <b>minority attack</b> (Carlsbad structure): White pushes b4–b5 against Black\'s c6 pawn to create a weakness on the queenside.', fen: 'r1bq1rk1/pp1nbppp/2p2n2/3p2B1/3P4/2NBPN2/PP3PPP/R2QK2R w KQ - 0 1', arrows: 'b2b4 b4b5' },
  ] },
  { id: 'convert', title: 'Converting an advantage', steps: [
    { say: 'Ahead in material? <b>Trade pieces, not pawns.</b> Every trade makes your extra material count for more. Keep your king safe, take away counterplay, and don\'t hurry.' },
    { say: 'Ahead in development? <b>Open the position</b> before the opponent catches up. Behind? Keep it closed and trade attackers.' },
    { ex: 'endgame', n: 3 },
  ], drill: 'endgame' },
  { id: 'queenend', title: 'Queen endings', steps: [
    { say: 'Queen endings are about checks. Keep your king sheltered from perpetual check, centralise your queen, and push the passed pawn with the queen in front or beside it.' },
    { ex: 'queenEndgame', n: 2 },
    { ex: 'queenRookEndgame', n: 2 },
  ], drill: 'queenEndgame' },
  { id: 'clock', title: 'Playing rapid well', steps: [
    { say: 'In rapid (10 to 15 minutes) the clock is part of the game. A simple plan: play the opening you know quickly, spend real time at the moments that decide the game (sacrifices, pawn breaks, trades into endgames), and keep at least a minute or two for the end.' },
    { say: 'After every game, <b>review it</b>. Find the moment where the evaluation changed most. Your own mistakes are your best teacher: the review adds them to your mistakes deck automatically.' },
  ] },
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
 ] },
];

/* ---------- endgame garden: play these out against the computer ---------- */
window.ENDGAMES = [
 { id: 'kqk', v: 1, title: 'Queen mate', fen: '8/8/8/3k4/8/8/8/4K1Q1 w - - 0 1', goal: 'mate', n: 20, tip: 'Queen a knight\'s move from the king, shrink the box, then bring your king.' },
 { id: 'rrk', v: 1, title: 'Two-rook ladder', fen: '8/8/3k4/8/8/8/8/R5RK w - - 0 1', goal: 'mate', n: 15, tip: 'Alternate rook checks; if the king attacks a rook, swing it far away.' },
 { id: 'krk', v: 1, title: 'Rook mate', fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', goal: 'mate', n: 35, tip: 'Cut the king off, use opposition, check from the side.' },
 { id: 'opp1', v: 3, title: 'Opposition win', fen: '8/8/8/4k3/8/4K3/4P3/8 b - - 0 1', goal: 'promote', n: 25, tip: 'King in front of the pawn. Take the opposition.' },
 { id: 'opp2', v: 3, title: 'King on the 6th', fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', goal: 'promote', n: 15, tip: 'With the king on the 6th in front of the pawn you always win.' },
 { id: 'kpk3', v: 3, title: 'Outflank', fen: '8/8/3k4/8/3K4/3P4/8/8 w - - 0 1', goal: 'promote', n: 30, tip: 'Use the spare pawn move to win the opposition.' },
 { id: 'lucena', v: 5, title: 'Lucena', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', goal: 'promote', n: 25, tip: 'Check the king away, then build a bridge on the 4th rank.' },
 { id: 'philidor', v: 5, title: 'Philidor (defend)', fen: '4k3/8/r7/4PK2/8/8/8/7R b - - 0 1', goal: 'hold', n: 25, side: 'b', tip: 'Rook on the 6th; when the pawn reaches the 6th, check from behind.' },
 { id: 'wrongb', v: 7, title: 'Wrong bishop (defend)', fen: '7k/8/8/8/8/8/6KP/5B2 b - - 0 1', goal: 'hold', n: 20, side: 'b', tip: 'Stay in the corner. The bishop can\'t control h8.' },
 { id: 'qvp', v: 8, title: 'Queen vs pawn', fen: '8/8/8/8/8/8/2kp4/K6Q w - - 0 1', goal: 'mate', n: 30, tip: 'Check and pin to force the king in front of the pawn, then bring your king one step.' },
 { id: 'rvp', v: 8, title: 'Rook vs pawn', fen: '8/8/8/8/1k6/8/1p6/K1R5 w - - 0 1', goal: 'hold', n: 15, tip: 'Stop the pawn; don\'t let it promote.' },
 { id: 'kbn', v: 9, title: 'Bishop + knight mate', fen: '8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1', goal: 'mate', n: 50, tip: 'Mate happens in the corner of the bishop\'s colour.' },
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
  { name: 'Italian: early Ng5?', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.Ng5 {Attacking f7, but it\'s easily defended.} Nh6 5.d3 d6 6.h3 O-O {Calmly castled.}' },
  { name: 'Evans Gambit', pgn: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 d6 {Hold the centre.} 7.Qb3 Qd7 8.dxe5 Bb6' },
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
 { id: 'flank', side: 'b', v: 4, name: 'Black vs 1.c4 and 1.Nf3', about: 'Simple central replies to the flank openings.', lines: [
  { name: 'English', pgn: '1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.g3 d5 5.cxd5 Nxd5 6.Bg2 Nb6 7.O-O Be7' },
  { name: 'Réti', pgn: '1.Nf3 d5 2.g3 Nf6 3.Bg2 e6 4.O-O Be7 5.d3 O-O 6.Nbd2 c5' },
  { name: 'Réti with c4', pgn: '1.Nf3 d5 2.c4 e6 3.g3 Nf6 4.Bg2 Be7 5.O-O O-O 6.b3 c5' },
 ] },
];
