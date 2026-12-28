/* 어~흐가 쓰는 그림과 소리의 목록, 그리고 모델이에요.

   바꾸는 법
   1. 같은 이름으로 덮어쓰기: assets/images나 assets/sounds에 있는 파일을 새 파일로 바꾸면 끝이에요.
   2. 새 파일 넣기: 파일을 폴더에 넣고, 아래에 그 주소를 적어요. 소리는 여러 개를 적으면 돌아가며 나요.
      예) wax: ['assets/sounds/wax1.mp3', 'assets/sounds/wax2.mp3'],
   3. 빼기: 주소를 지우고 빈 칸([])으로 두면, 앱이 스스로 만든 소리가 나요.
   4. 모델: 맨 아래 models에 들어 있어요. 이름과 등급, 색은 그 안의 skins에서 바꿔요.
      묶음 하나({ id: 'plush' ... })를 통째로 지우면 그것만 빠져요. 모아 둔 기록은 남아 있어서, 다시 넣으면 그대로 돌아와요.

   파일이 없거나 주소가 틀려도 앱은 멈추지 않아요. 그 그림과 소리만 빠져요.
   다만 쉼표나 괄호가 틀리면 이 파일을 통째로 못 읽어서 그림과 소리, 모델이 다 빠져요. 고치기 전에 하나 복사해 두세요.
   파일을 새것으로 바꿨는데 예전 것이 나오면, 주소 뒤의 v= 번호를 하나 올려요. */
window.ASSETS = {
  images: {
    thumbs: 'assets/images/thumbs.webp?v=8', // 고르는 화면에 나오는 말랑이와 친구의 작은 그림을 한 장에 모은 것. 칸의 차례를 바꾸면 안 돼요. 뒤의 v=8은 바뀐 그림을 바로 받게 하는 번호예요
    clouds: 'assets/images/clouds.webp', // 타워 하늘의 구름과 온천의 김
  },
  sounds: {
    // 녹음을 그대로 쓰는 소리. 한 번 나는 짧은 소리(1초 안팎)를 넣어요
    jelly: ['assets/sounds/jelly.mp3'], // 타워의 곰젤리, 푸딩, 과일젤리 발판과 트램펄린
    pop: ['assets/sounds/pop.mp3'], // 타워의 뽁젤리 발판
    plop: ['assets/sounds/plop.mp3'], // 타워의 연잎 발판
    wrap: [], // 뽁뽁이 방울 하나가 터지는 소리
    leaf: [], // 낙엽을 밟는 소리
    mallow: [ // 마시멜로를 밟는 소리
      'assets/sounds/mallow-1.mp3', 'assets/sounds/mallow-2.mp3', 'assets/sounds/mallow-3.mp3', 'assets/sounds/mallow-4.mp3',
      'assets/sounds/mallow-5.mp3', 'assets/sounds/mallow-6.mp3', 'assets/sounds/mallow-7.mp3', 'assets/sounds/mallow-8.mp3',
    ],
    puffy: [ // 마시멜로를 꾹 누르고 있거나 발을 뗄 때 나는 작은 소리
      'assets/sounds/puffy-1.mp3', 'assets/sounds/puffy-2.mp3', 'assets/sounds/puffy-3.mp3', 'assets/sounds/puffy-4.mp3',
      'assets/sounds/puffy-5.mp3', 'assets/sounds/puffy-6.mp3', 'assets/sounds/puffy-7.mp3',
    ],
    boing: [], // 트램펄린이 튕기는 소리
    splash: [], // 온천에 풍덩 들어가는 소리
    // 눈밭에 깔리는 바람. 30초가 넘는 긴 녹음을 넣으면 끝과 처음을 알아서 이어 붙여 계속 돌려요. 눈밭에 들어갈 때만 읽어요
    wind: ['assets/sounds/snow-wind.mp3'],
    // 몽돌 해변의 파도. 파도 한 번이 밀려오며 자갈을 굴리는 소리(2~3초)를 넣어요. 화면의 물결에 맞춰 하나씩 돌아가며 나요. 해변에 들어갈 때만 읽어요
    surf: ['assets/sounds/surf-1.mp3', 'assets/sounds/surf-2.mp3', 'assets/sounds/surf-3.mp3'],
    // 길게 녹음해도 되는 소리. 한 번 난 소리마다 알아서 잘라 섞어 써요
    wax: [], // 왁스가 깨지는 소리
    dough: [], // 말랑이 속을 주무르는 소리
    choco: [], // 초콜릿을 부러뜨리는 소리
    snow: [], // 눈을 밟는 소리
    sigh: [], // 온천에서 나는 "어~흐" 목소리
  },
  // 키보드 스위치마다 누르는 소리와 떼는 소리. 한 파일에 여러 번 친 소리를 이어서 녹음해도 한 번씩 잘라 써요
  // 예) topre: { down: ['assets/sounds/topre-down.mp3'], up: ['assets/sounds/topre-up.mp3'] },
  keys: {
  },
  /* ───────── 모델 ─────────
     여기 있는 것을 index.html이 읽어서 말랑이, 타워 친구, 뽑기, 도감에 넣는다.

     고칠 때
     - 이름, 등급, 색은 skins에서 바꾼다. grade 0 일반, 1 레어, 2 에픽, 3 어~흐
     - id는 바꾸지 않는다. 모은 기록이 id로 저장된다. id에는 꼭 밑줄(_)을 넣는다
     - 무늬 번호(pat)는 61~70을 쓴다(69는 비어 있다). 새 묶음을 만들면 72부터 쓴다
     - shapes는 글자 그대로 백그라운드 일꾼(Worker)에 넘어가서 돈다. 괄호로 받은 연장과 그 안에서 만든 것만 쓸 수 있다
     - 색을 칠하는 범위(paints)는 모양(shapes)과 같은 자리와 크기를 쓴다. 모양을 옮기면 함께 고친다
     - 부적, 도끼, 꽃, 리본처럼 얇거나 모난 것은 몸에 빚어 넣지 않고 props에 소품으로 따로 만든다. 왁스 바깥에 붙어 살을 따라 움직인다
     - 생김새를 바꾸면 작은 그림(assets/images/thumbs.webp의 73번째 칸부터 아홉 칸)도 다시 찍는다 */
  models: [{
  id: 'plush',
  kind: '친구', // 고르는 판에서 들어갈 묶음

  /* ── 말랑이 ── SKINS.squish와 같은 글이다. 더 있는 것:
     inkLine 손그림처럼 두르는 검은 테두리의 굵기, ps 타워 친구일 때의 크기
     friend 타워 친구일 때만 쓰는 것: grade 타워 친구의 등급(적지 않으면 말랑이와 같다), towel 온천에서 머리에 얹는 수건의 자리(발밑에서 잰 [오른쪽, 위, 뒤]. 귀나 장식이 있어 얹을 데가 없으면 적지 않는다), dip 온천에 잠기는 깊이 */
  skins: [
    { id: 'plush_bunny',        name: '토끼',             grade: 1, shape: 'plush_bunny',        inkLine: 0.032, wax: ['#f9edc8', '#f2e0ac'], clay: ['#f9edc8', '#f9edc8', '#f6bec5'], pat: 61, see: 0, bg: '#f5d48a', ps: 0.32 },
    { id: 'plush_cub',          name: '돼지햄',           grade: 1, shape: 'plush_cub',          inkLine: 0.032, wax: ['#ffffff', '#f5f2ed'], clay: ['#ffffff', '#ffffff', '#f5bec6'], pat: 62, see: 0, bg: '#f2b8c6', ps: 0.34, friend: { towel: [0, 0.62, 0] } },
    { id: 'plush_kitty',        name: '파랑 가르마',      grade: 1, shape: 'plush_kitty',        inkLine: 0.032, wax: ['#ffffff', '#d8e7ee'], clay: ['#ffffff', '#75a1b6', '#f6bec6'], pat: 63, see: 0, bg: '#8abce0', ps: 0.34, friend: { towel: [0, 0.62, 0] } },
    { id: 'plush_hat_kitty',    name: '강시 고양이',      grade: 3, shape: 'plush_hat_kitty',    wax: ['#f54539', '#5196c8'], clay: ['#ffffff', '#f54539', '#0e69b0'], pat: 64, see: 0, bg: '#d98a7c', ps: 0.33 },
    { id: 'plush_bread_bunny',  name: '초코소라빵 토끼',  grade: 2, shape: 'plush_bread_bunny',  wax: ['#c87c36', '#e6b26a'], clay: ['#f6e4d5', '#c87c36', '#4b2817'], pat: 65, see: 0, bg: '#e4c69c', turn: -0.45, mat: 'cookie', ps: 0.36, friend: { dip: 0.10 } },
    { id: 'plush_cup_bunny',    name: '찻잔 토끼',        grade: 3, shape: 'plush_cup_bunny',    wax: ['#fa9eaa', '#edf0f7'], clay: ['#fa9eaa', '#7ab546', '#72b4df'], pat: 66, see: 0, bg: '#9ec8de', ps: 0.31 },
    { id: 'plush_gourd_bunny',  name: '호박 토끼',        grade: 2, shape: 'plush_gourd_bunny',  wax: ['#f79704', '#fbc83c'], clay: ['#f79704', '#fbc83c', '#f6d8a8'], pat: 67, see: 0, bg: '#e8b97c', ps: 0.30 },
    { id: 'plush_cake_cub',     name: '롤케이크 돼지햄',  grade: 2, shape: 'plush_cake_cub',     wax: ['#ecd0a8', '#c68352'], clay: ['#ffffff', '#ecd0a8', '#e22828'], pat: 68, see: 0, bg: '#dec6a4', turn: -0.26, mat: 'cookie', ps: 0.36, friend: { dip: 0.12 } },
    { id: 'plush_floral_bunny', name: '갸루 토끼',        grade: 2, shape: 'plush_floral_bunny', wax: ['#edb56d', '#f5e6c6'], clay: ['#edb56d', '#f3d262', '#6b6e72'], pat: 70, see: 0, bg: '#ecd298', ps: 0.31 },
  ],
  // 모양마다 다루는 법(FORMS의 이름)
  form: {
    plush_bunny: 'tall', plush_cub: 'buddy', plush_kitty: 'buddy',
    plush_hat_kitty: 'buddyw', plush_bread_bunny: 'buddy', plush_cup_bunny: 'tall',
    plush_gourd_bunny: 'tallw', plush_cake_cub: 'buddy',
    plush_floral_bunny: 'tall',
  },
  // 화면에 담는 크기 [세로 화면의 반폭, 가로 화면의 반폭, 반높이, 바라보는 높이]. 작을수록 크게 보인다. 다른 말랑이와 비슷한 크기로, 머리글과 아래 단추 사이의 가운데에 오게 맞췄다
  fit: {
    plush_bunny: [1.08, 1.2, 1.42, 1.20], plush_cub: [1.08, 1.15, 1.28, 0.98], plush_kitty: [1.08, 1.15, 1.28, 0.98],
    plush_hat_kitty: [1.34, 1.42, 1.36, 1.00], plush_bread_bunny: [1.00, 1.1, 1.16, 0.74], plush_cup_bunny: [1.10, 1.2, 1.42, 1.16],
    plush_gourd_bunny: [1.48, 1.46, 1.48, 1.12], plush_cake_cub: [1.00, 1.1, 1.22, 0.92],
    plush_floral_bunny: [1.10, 1.2, 1.42, 1.18],
  },
  // 앞을 보고 서 있는 모양
  facing: {
    plush_bunny: 1, plush_cub: 1, plush_kitty: 1, plush_hat_kitty: 1, plush_bread_bunny: 1,
    plush_cup_bunny: 1, plush_gourd_bunny: 1, plush_cake_cub: 1,
    plush_floral_bunny: 1,
  },

  /* ── 모양 ── 거리 함수(안쪽이 음수)로 빚는다. y 위쪽, +z 보는 사람 쪽 */
  shapes: ({ SD, SHAPES, THICK, clamp, lerp, smooth, len2, len3, netMesh }) => {
    const Sx = SD.both;
    const Rz = (a, f) => { const c = Math.cos(a), s = Math.sin(a), b = f.b; return SD.hull((x, y, z) => f(x * c + y * s, -x * s + y * c, z), [b[0] * c - b[1] * s, b[0] * s + b[1] * c, b[2]], b[3], 1 / b[4], b[5]); };
    const flatZ = (k, f) => { const b = f.b; return SD.hull((x, y, z) => f(x, y, z * k) / k, [b[0], b[1], b[2] / k], b[3], 1 / b[4] / k, b[5] / k); };
    const PF = {};

    // 1) 토끼 (pat 61): 긴 두 귀 + 양발 간격 + 둥근 꼬리
    PF.plush_bunny = (() => {
      const body = Rz(-0.06, SD.join(0.26, SD.egg([-0.02, 0.25, 0], [0.835, 0.675, 0.65]), SD.egg([0.04, -0.25, 0], [0.62, 0.55, 0.56])));
      const ears = flatZ(1.38, SD.join(0.03, SD.pill([-0.19, 0.80, -0.02], [-0.36, 1.43, -0.04], 0.130, 0.105), SD.pill([-0.01, 0.82, -0.02], [-0.16, 1.49, -0.04], 0.130, 0.102)));
      const armL = SD.join(0.04, SD.pill([-0.48, -0.28, 0.04], [-0.62, -0.37, 0.12], 0.100, 0.090), SD.pill([-0.62, -0.37, 0.12], [-0.54, -0.44, 0.20], 0.090, 0.082));
      const armR = SD.join(0.04, SD.pill([0.52, -0.26, 0.04], [0.69, -0.35, 0.12], 0.098, 0.088), SD.pill([0.69, -0.35, 0.12], [0.64, -0.43, 0.16], 0.088, 0.082));
      const feet = SD.join(0.03, SD.pill([-0.18, -0.68, 0.04], [-0.20, -0.86, 0.08], 0.098, 0.086), SD.pill([0.22, -0.68, 0.04], [0.25, -0.85, 0.08], 0.098, 0.086));
      return SD.join(0.05, body, ears, armL, armR, feet, SD.ball([0.02, -0.44, -0.50], 0.155));
    })();

    // 2) 돼지햄 (pat 62): 둥근 양 귀 + 한 걸음 내디딘 포즈
    PF.plush_cub = (() => {
      const body = Rz(-0.06, SD.join(0.26, SD.egg([-0.01, 0.25, 0], [0.835, 0.675, 0.65]), SD.egg([0.02, -0.24, 0], [0.60, 0.54, 0.55])));
      const ears = SD.join(0.02, SD.egg([-0.41, 0.87, -0.02], [0.130, 0.138, 0.098]), SD.egg([0.37, 0.91, -0.02], [0.130, 0.138, 0.098]));
      const armL = SD.pill([-0.48, -0.24, 0.05], [-0.69, -0.30, 0.12], 0.098, 0.086);
      const armR = SD.pill([0.50, -0.20, 0.05], [0.73, -0.24, 0.12], 0.098, 0.086);
      const feet = SD.join(0.03, SD.pill([-0.22, -0.66, 0.08], [-0.24, -0.78, 0.22], 0.095, 0.084), SD.pill([0.20, -0.68, 0.02], [0.22, -0.85, 0.06], 0.096, 0.084));
      return SD.join(0.05, body, ears, armL, armR, feet, SD.ball([0.02, -0.44, -0.49], 0.130));
    })();

    // 3) 파랑 가르마 (pat 63): 뾰족한 고양이 귀 + 앞으로 뻗은 오른손 + 긴 꼬리
    PF.plush_kitty = (() => {
      const body = Rz(0.07, SD.join(0.26, SD.egg([0.02, 0.26, 0], [0.835, 0.67, 0.65]), SD.egg([0.01, -0.24, 0], [0.60, 0.52, 0.55])));
      const earL = flatZ(1.30, SD.join(0.05, SD.pill([-0.32, 0.72, -0.02], [-0.21, 1.03, -0.02], 0.21, 0.102), SD.pill([-0.06, 0.76, -0.02], [-0.20, 1.03, -0.02], 0.17, 0.095)));
      const earR = flatZ(1.30, SD.join(0.05, SD.pill([0.49, 0.63, -0.02], [0.51, 0.92, -0.02], 0.20, 0.102), SD.pill([0.25, 0.71, -0.02], [0.49, 0.92, -0.02], 0.165, 0.095)));
      const armL = SD.pill([-0.50, -0.22, 0.05], [-0.73, -0.26, 0.12], 0.098, 0.086);
      const armR = SD.pill([0.48, -0.24, 0.08], [0.62, -0.18, 0.36], 0.098, 0.088);
      const feet = SD.join(0.03, SD.pill([-0.24, -0.62, 0.06], [-0.36, -0.74, 0.14], 0.096, 0.085), SD.pill([0.19, -0.66, 0.03], [0.21, -0.84, 0.07], 0.095, 0.084));
      const tail = SD.join(0.04, SD.pill([0.22, -0.50, -0.36], [0.54, -0.54, -0.18], 0.090, 0.085), SD.pill([0.54, -0.54, -0.18], [0.69, -0.50, -0.04], 0.085, 0.082));
      return SD.join(0.05, body, SD.join(0.06, earL, earR), armL, armR, feet, tail);
    })();

    // 4) 강시 고양이 (pat 64): 방울 달린 전통 모자 + 넓은 소매 의상. 모자에 붙은 부적은 소품(props)
    PF.plush_hat_kitty = (() => {
      const head = SD.egg([0, 0.26, 0], [0.77, 0.60, 0.61]);
      const ears = Sx(flatZ(1.28, SD.join(0.04, SD.pill([0.46, 0.72, -0.02], [0.58, 1.00, -0.02], 0.18, 0.085), SD.pill([0.28, 0.74, -0.02], [0.55, 1.00, -0.02], 0.15, 0.08))));
      const hat = SD.join(0.04, SD.egg([0, 0.72, 0], [0.52, 0.34, 0.48]), SD.torus([0, 0.65, 0.01], 0.54, 0.085, 0.85), SD.ball([0, 1.09, 0], 0.125));
      const robe = SD.join(0.08, SD.egg([0, -0.38, 0], [0.60, 0.42, 0.52]), SD.egg([0, -0.66, 0], [0.58, 0.15, 0.48]));
      const sleeves = Sx(SD.pill([0.44, -0.34, 0.04], [0.88, -0.50, 0.10], 0.145, 0.195));
      const feet = Sx(SD.pill([0.21, -0.70, 0.04], [0.22, -0.92, 0.07], 0.102, 0.088));
      const tail = SD.pill([0.04, -0.58, -0.40], [0.26, -0.54, -0.72], 0.090, 0.080);
      return SD.join(0.045, head, ears, hat, robe, sleeves, feet, tail);
    })();

    // 5) 초코소라빵 토끼 (pat 65): 5단 소라빵 속에 얼굴을 내민 토끼
    PF.plush_bread_bunny = (() => {
      const head = SD.egg([0, -0.02, 0.56], [0.56, 0.48, 0.44]);
      const ears = Sx(flatZ(1.3, SD.pill([0.13, 0.36, 0.60 * 1.3], [0.14, 0.84, 0.58 * 1.3], 0.112, 0.092)));
      const bread = SD.join(0.065,
        SD.egg([0,  0.03,  0.22], [0.75, 0.64, 0.34]),
        SD.egg([0,  0.02, -0.10], [0.71, 0.61, 0.32]),
        SD.egg([0,  0.00, -0.42], [0.60, 0.52, 0.29]),
        SD.egg([0, -0.03, -0.72], [0.44, 0.39, 0.25]),
        SD.egg([0, -0.06, -0.96], [0.26, 0.23, 0.20]));
      return SD.join(0.04, bread, head, ears);
    })();

    // 6) 찻잔 토끼 (pat 66): 도자기 찻잔에 몸을 담그고 테두리에 양손을 얹은 토끼
    PF.plush_cup_bunny = (() => {
      const head = SD.egg([0, 0.30, 0], [0.68, 0.55, 0.58]);
      const ears = Sx(flatZ(1.35, SD.pill([0.15, 0.78, -0.02], [0.17, 1.32, -0.02], 0.12, 0.098)));
      const hands = Sx(SD.pill([0.46, -0.02, 0.10], [0.67, -0.09, 0.14], 0.095, 0.082));
      const cup = (x, y, z) => { const r = len2(x, z), t = clamp((y + 0.96) / 0.82, 0, 1); return SD.max(r - (0.46 + 0.21 * Math.pow(t, 0.75)), Math.abs(y + 0.55) - 0.41, 0.08); };
      const foot = (x, y, z) => SD.max(len2(x, z) - 0.42, Math.abs(y + 0.96) - 0.08, 0.075); // 굽의 모서리가 둥글어야 가장자리에 톱니가 지지 않는다
      const tea = SD.egg([0, -0.14, 0], [0.65, 0.11, 0.65]);
      return SD.join(0.035, SD.join(0.065, head, hands), ears, SD.join(0.04, cup, foot, tea)); // 머리와 손 사이의 좁은 틈은 메워 구멍이 나지 않게 한다
    })();

    // 7) 호박 토끼 (pat 67): 6쪽 호박 탈 + 붙은 토끼 귀 + 멜빵바지. 손에 든 도끼는 소품(props)
    PF.plush_gourd_bunny = (() => {
      const phead = SD.join(0.035,
        SD.egg([ 0.00, 0.28,  0.14], [0.54, 0.58, 0.56]),
        SD.egg([ 0.52, 0.28,  0.06], [0.42, 0.56, 0.52]),
        SD.egg([-0.52, 0.28,  0.06], [0.42, 0.56, 0.52]),
        SD.egg([ 0.42, 0.28, -0.26], [0.42, 0.55, 0.44]),
        SD.egg([-0.42, 0.28, -0.26], [0.42, 0.55, 0.44]),
        SD.egg([ 0.00, 0.28, -0.34], [0.48, 0.56, 0.42])
      );
      const ears = flatZ(1.38, Sx(SD.pill([0.115, 0.78, 0.0], [0.135, 1.38, 0.0], 0.125, 0.105)));
      const body = SD.egg([0, -0.45, 0], [0.56, 0.42, 0.49]);
      const armL = SD.join(0.03, SD.pill([-0.44, -0.36, 0.04], [-0.76, -0.46, 0.13], 0.105, 0.094), SD.ball([-0.735, -0.415, 0.215], 0.052)); // 도끼 자루를 쥔 손. 앞쪽으로 엄지가 감싼다
      const armR = SD.pill([ 0.44, -0.36, 0.04], [ 0.75, -0.46, 0.11], 0.105, 0.090);
      const feet = Sx(SD.pill([0.23, -0.70, 0.04], [0.24, -0.94, 0.07], 0.102, 0.086));
      return SD.join(0.032, phead, ears, body, armL, armR, feet, SD.ball([0, -0.58, -0.44], 0.155));
    })();

    // 8) 롤케이크 돼지햄 (pat 68): 바닥에 닿는 쪽만 평평하게 눌린 원통 롤케이크 + 단면에서 도톰하게 솟은 얼굴, 귀, 양손 + 상단 생크림 & 딸기. 얼굴과 귀, 손의 자리를 바꾸면 무늬 68의 숫자도 같이 바꾼다
    PF.plush_cake_cub = (() => {
      const roll = (x, y, z) => SD.max(SD.max(len2(x, y) - 0.715, -0.605 - y, 0.10), Math.abs(z + 0.08) - 0.615, 0.20); // 밑은 평평하고, 앞뒤 모서리는 둥글게 굴린다
      const E = [0.475, 0.435, 0.32], head = SD.hull((x, y, z) => { // 옆은 가파르고 앞은 완만한 방석 모양이라, 둘레가 또렷하면서 얼굴 그림은 덜 휜다
        const a = x / E[0], b = (y + 0.04) / E[1], r = Math.max(len2(a, b), 1e-6), d = Math.abs(z - 0.43) / E[2], k = Math.pow(Math.pow(r, 2.4) + Math.pow(d, 2.4), 1 / 2.4);
        return (k - 1) / len2((Math.pow(r / k, 1.4) * len2(a / E[0], b / E[1])) / r, Math.pow(d / k, 1.4) / E[2]);
      }, [0, -0.04, 0.43], 0.5, 0.6);
      const ears = Sx(SD.egg([0.268, 0.348, 0.475], [0.088, 0.092, 0.115]));
      const paws = Sx(SD.egg([0.235, -0.430, 0.515], [0.118, 0.100, 0.125])); // 턱 밑에 모은 두 손
      const bear = SD.join(0.055, head, ears, paws);
      const front = (x, y, z) => { const d = roll(x, y, z); if (z < 0.2 || d > 0.4) return d; const g = bear(x, y, z); return SD.min(d + 0.035 * (1 - smooth(0, 0.12, g)) * smooth(-0.58, -0.36, y), g, 0.065); }; // 얼굴 둘레의 단면은 살짝 눌려 들어가고, 맞닿는 골은 둥글다
      const dollop = SD.egg([0, 0.735, 0.06], [0.30, 0.11, 0.28]);
      const cream = (x, y, z) => dollop(x, y, z) - 0.014 * Math.cos(Math.atan2(z - 0.06, x) * 7) * clamp(1 - ((y - 0.735) / 0.14) ** 2, 0, 1);
      const c = Math.cos(-0.12), s = Math.sin(-0.12), fruit = SD.join(0.08,
        SD.egg([0, -0.05, 0], [0.185, 0.145, 0.175]),
        SD.egg([0,  0.07, 0], [0.135, 0.140, 0.130]),
        SD.ball([0, 0.17, 0], 0.068));
      const berry = (x, y, z) => { const x0 = x - 0.01, y0 = y - 0.955; return fruit(x0 * c - y0 * s, x0 * s + y0 * c, z - 0.08); };
      const top = SD.join(0.025, cream, berry), near = SD.hull((x, y, z) => { const d = len3(x, y - 0.865, z - 0.07) - 0.42; return d > 0.2 ? d : top(x, y, z); }, [0, 0.865, 0.07], 0.42);
      return SD.join(0.032, front, near);
    })();

    // 9) 갸루 토끼 (pat 70): 가디건 + 주름치마. 머리의 꽃과 가슴의 리본은 소품(props)이라 몸은 군더더기 없이 날씬하게 빚는다
    PF.plush_floral_bunny = (() => {
      const head = SD.egg([0, 0.28, 0], [0.78, 0.61, 0.62]);
      const ears = Sx(flatZ(1.35, SD.pill([0.14, 0.79, -0.02], [0.15, 1.37, -0.02], 0.13, 0.105)));
      const torso = (x, y, z) => SD.max((len2(x, z / 0.86) - (0.375 + 0.075 * smooth(-0.12, -0.50, y))) * 0.86, Math.abs(y + 0.30) - 0.245, 0.05); // 어깨에서 밑단까지 곧게 내려오는 통
      const skirt = (x, y, z) => {
        const h = Math.abs(y + 0.63) - 0.125; if (h > 0.25) return h;
        const ang = Math.atan2(x, z), t = clamp((-0.52 - y) / 0.22, 0, 1), rad = 0.455 + 0.105 * t + 0.022 * Math.cos(ang * 14) * (0.35 + 0.65 * t);
        return SD.max((len2(x / 1.06, z / 0.90) - rad) * 0.9, h, 0.03);
      };
      const arms = Sx(SD.pill([0.34, -0.29, 0.03], [0.76, -0.455, 0.105], 0.104, 0.086));
      const feet = Sx(SD.pill([0.135, -0.70, 0.03], [0.145, -0.92, 0.06], 0.096, 0.084));
      const lower = SD.join(0.030, arms, feet, SD.ball([0, -0.50, -0.44], 0.150)), upper = SD.join(0.028, head, ears);
      return (x, y, z) => SD.min(upper(x, y, z), SD.min(SD.min(torso(x, y, z), skirt(x, y, z), 0.012), lower(x, y, z), 0.030), 0.016);
    })();

    // 그물을 칠 상자의 반크기, 그물눈의 크기(작을수록 곱다)
    const PSIZE = {
      plush_bunny: [1.02, 1.66, 0.88], plush_cub: [1.02, 1.16, 0.84], plush_kitty: [1.02, 1.22, 0.84],
      plush_hat_kitty: [1.20, 1.32, 0.92], plush_bread_bunny: [0.88, 1.04, 1.28], plush_cup_bunny: [0.92, 1.50, 0.76],
      plush_gourd_bunny: [1.02, 1.56, 0.84], plush_cake_cub: [0.80, 1.26, 0.86], plush_floral_bunny: [0.92, 1.56, 0.80],
    };
    const PSTEP = {
      plush_bunny: 0.88, plush_cub: 0.86, plush_kitty: 0.86,
      plush_hat_kitty: 0.88, plush_bread_bunny: 0.86, plush_cup_bunny: 0.86,
      plush_gourd_bunny: 0.84, plush_cake_cub: 0.72, plush_floral_bunny: 0.82,
    };
    const pnet = (f, e, h) => { const pad = h * 1.5; return netMesh(f, e.map((v) => -v - pad), e.map((v) => v + pad), h); };
    for (const id in PF) {
      THICK[id] = 0.040;
      SHAPES[id] = (q) => { const m = pnet(PF[id], PSIZE[id], (q > 20 ? 0.056 : 0.066) * PSTEP[id]); return m; };
    }
  },

  /* ── 무늬 ── 쓰는 법은 index.html의 PAINTS와 같다. p 자리, a 한 화소의 크기, core 속이면 1. q는 한 겹 안쪽인 속을 겉과 같은 자리로 되돌린 것이다.
     얼굴 그림(uLabel)은 비치는 정도가 미리 곱해져 있어서, 읽은 뒤에 나눠 쓴다. 그래야 옅은 색 둘레에 검은 테가 생기지 않는다 */
  paints: ({ glc }) => ({
    // 61 토끼, 62 돼지햄, 63 파랑 가르마 (손그림 라인 스타일 3종)
    '61,62,63': `{
      vec3 q = core > .5 ? (p - vec3(0., .15, 0.)) * 1.045 + vec3(0., .15, 0.) : p;
      c = k == 61 ? ${glc('#f9edc8')} : vec3(1.);
      float bl = 9.;
      if (k == 63) {
        float u = q.x + .02, au = abs(u), ud = max(0., au - .35);
        float bf = .605 - .135 * u + .145 * exp(-au * 7.2) + .55 * ud * ud;
        float bb = .445 - .075 * u + .155 * exp(-au * 5.8) + .42 * ud * ud;
        bl = mix(bf, bb, smoothstep(.18, -.22, q.z));
        float cap_ = smoothstep(bl - a * 1.4, bl + a * 1.4, q.y);
        float tail_ = max(cap(q, vec3(.22, -.50, -.36), vec3(.54, -.54, -.18), .112, a + .004), cap(q, vec3(.54, -.54, -.18), vec3(.69, -.50, -.04), .106, a + .004));
        c = mix(c, ${glc('#75a1b6')}, max(cap_, tail_));
        float bi = (1. - smoothstep(.017 - a, .017 + a, abs(q.y - bl))) * smoothstep(.82, .68, abs(q.x - .02));
        ink = max(ink, bi);
      }
      vec2 uv = vec2(q.x / 2.70 + .5, .5 - (q.y - .30) / 2.70);
      float fr = k == 61 && q.y > .74 ? smoothstep(-.045, .01, q.z) : smoothstep(.08, .24, q.z);
      if (k == 63) fr *= 1. - smoothstep(-.03, .02, q.y - bl);
      if (all(greaterThan(uv, vec2(.005))) && all(lessThan(uv, vec2(.995))) && fr > .001) {
        vec3 t = textureLod(uLabel, uv, clamp(log2(a * 320.), 0., 3.5)).rgb;
        float ti = 1. - smoothstep(.04, .22, dot(t, vec3(.3, .6, .1)));
        c = mix(c, pow(max(t, vec3(1e-4)), vec3(2.2)), fr);
        ink = max(ink, ti * fr);
      }
      c = mix(c, vec3(.004), ink);
      gloss = core < .5 ? .18 : -.25;
    }`,

    // 64 강시 고양이: 앞·뒷머리 곡선 배색 + 모자 + 전통 의상
    64: `{
      vec3 q = core > .5 ? (p - vec3(0., .10, 0.)) * 1.045 + vec3(0., .10, 0.) : p;
      c = vec3(.985, .98, .985);
      float au = abs(q.x), ud = max(0., au - .36);
      float bf = .51 + .12 * exp(-au * 6.8) + .34 * ud * ud;
      float bb = .39 + .14 * exp(-au * 5.8) + .36 * ud * ud;
      float bl = mix(bf, bb, smoothstep(.18, -.22, q.z));
      float hair = smoothstep(bl - a * 1.5, bl + a * 1.5, q.y);
      float tail_ = cap(q, vec3(.04, -.58, -.40), vec3(.26, -.54, -.72), .112, a + .004);
      c = mix(c, ${glc('#5196c8')}, hair);
      float rc = length(q.xz);
      vec3 e_ = vec3(au, q.y, q.z * 1.28), e1 = e_ - vec3(.46, .72, -.02), e2 = e_ - vec3(.28, .74, -.02);
      float t1 = clamp(dot(e1, vec3(.12, .28, 0.)) / .0928, 0., 1.), t2 = clamp(dot(e2, vec3(.27, .26, 0.)) / .1405, 0., 1.);
      float ear_ = min(length(e1 - vec3(.12, .28, 0.) * t1) - mix(.18, .085, t1), length(e2 - vec3(.27, .26, 0.) * t2) - mix(.15, .08, t2));
      float dome = smoothstep(.67, .71, q.y) * smoothstep(.56, .51, rc) * smoothstep(.012 - a, .012 + a, ear_);
      float panel = smoothstep(-.03, .03, abs(q.z) - abs(q.x) * .85);
      c = mix(c, mix(${glc('#f54539')}, ${glc('#0e69b0')}, panel), dome);
      float band = smoothstep(.565, .595, q.y) * smoothstep(.725, .695, q.y) * smoothstep(.70, .64, rc);
      float pom = smoothstep(.97, 1.01, q.y) * smoothstep(.20, .15, rc);
      c = mix(c, ${glc('#16161a')}, max(band, pom));
      float robe = smoothstep(-.12, -.16, q.y) * smoothstep(-.80, -.76, q.y);
      vec3 rc3 = ${glc('#f54539')};
      float cuff = smoothstep(.68, .73, au) * step(-.68, q.y);
      float hem = smoothstep(-.56, -.60, q.y);
      rc3 = mix(rc3, ${glc('#186eb3')}, max(cuff, hem));
      c = mix(mix(c, rc3, robe), ${glc('#5196c8')}, tail_);
      vec2 uv = vec2(q.x / 2.70 + .5, .5 - (q.y - .18) / 2.70);
      float onFace = smoothstep(.14, .26, q.z) * (1. - smoothstep(-.02, .03, q.y - bl)) * smoothstep(-.16, -.11, q.y);
      float onChest = smoothstep(.28, .40, q.z) * smoothstep(-.56, -.50, q.y) * smoothstep(-.15, -.20, q.y) * smoothstep(.34, .28, au);
      float mask = max(onFace, onChest);
      if (all(greaterThan(uv, vec2(.005))) && all(lessThan(uv, vec2(.995))) && mask > .001) {
        vec4 t = textureLod(uLabel, uv, clamp(log2(a * 320.), 0., 3.5));
        c = mix(c, pow(clamp(t.rgb / max(t.a, .01), 1e-4, 1.), vec3(2.2)), t.a * mask);
      }
      gloss = core < .5 ? .18 : -.25;
    }`,

    // 65 초코소라빵 토끼: 5단 노릇한 소라빵 껍질 + 앞쪽 초코 크림 테두리 + 토끼 얼굴
    65: `{
      vec3 q = core > .5 ? (p - vec3(0., 0., .04)) * 1.045 + vec3(0., 0., .04) : p;
      float topBake = smoothstep(-.45, .48, q.y + (n.r - .5) * .18);
      vec3 bread = mix(${glc('#e4ae64')}, ${glc('#bc6c28')}, topBake);
      float d1 = (q.z - .06) * 15., d2 = (q.z + .26) * 15., d3 = (q.z + .57) * 15., d4 = (q.z + .84) * 16.;
      float crease = max(max(exp(-d1 * d1), exp(-d2 * d2)), max(exp(-d3 * d3), exp(-d4 * d4)));
      bread = mix(bread, ${glc('#efd3a2')}, crease * .52);
      float rxy = length(q.xy - vec2(0., -.02));
      float chocoRim = smoothstep(.36, .45, q.z) * smoothstep(.65, .56, rxy) * smoothstep(.51, .56, rxy);
      bread = mix(bread, ${glc('#4b2817')}, chocoRim * .88);
      float isHead = max(smoothstep(.42, .48, q.z) * smoothstep(.61, .55, rxy), cap(vec3(abs(q.x), q.y, q.z * 1.3), vec3(.13, .36, .78), vec3(.14, .84, .754), .124, a + .004));
      c = mix(bread, ${glc('#f6e4d5')}, isHead);
      vec2 uv = vec2(q.x / 2.40 + .5, .5 - (q.y - .14) / 2.40);
      float fr = isHead * smoothstep(.48, .60, q.z);
      if (all(greaterThan(uv, vec2(.005))) && all(lessThan(uv, vec2(.995))) && fr > .001) {
        vec4 t = textureLod(uLabel, uv, clamp(log2(a * 300.), 0., 3.5));
        c = mix(c, pow(clamp(t.rgb / max(t.a, .01), 1e-4, 1.), vec3(2.2)), t.a * fr);
      }
      gloss = mix(core < .5 ? .24 : -.16, core < .5 ? .18 : -.25, isHead);
    }`,

    // 66 찻잔 토끼: 분홍 토끼 + 녹차 수면 + 하늘색 띠 + 흰 도자기 찻잔
    66: `{
      vec3 q = core > .5 ? (p - vec3(0., .08, 0.)) * 1.045 + vec3(0., .08, 0.) : p;
      vec3 w = vec3(abs(q.x), q.yz), A = vec3(.46, -.02, .10), D = vec3(.21, -.07, .04); float r = length(q.xz), k1 = clamp(dot(w - A, D) / dot(D, D), 0., 1.);
      float hand = length(w - A - D * k1) - mix(.095, .082, k1), head = (length((q - vec3(0., .30, 0.)) / vec3(.68, .55, .58)) - 1.) * .55; // 손과 머리의 겉면까지의 거리
      float isCup = max(smoothstep(-.145, -.165, q.y), smoothstep(.612 - a, .612 + a, r) * smoothstep(-.05, -.07, q.y)) * smoothstep(-.004, .008, hand); // 잔의 옆면과 테두리
      // 잔에 담긴 녹차. 수면은 가운데가 살짝 솟은 납작한 반구라서, 머리와 손보다 수면에 더 가까운 자리만 녹차색이다
      float level = q.y + .14 - .11 * sqrt(max(0., 1. - r * r / .4225)), body = min(head, hand), wet = smoothstep(a, -a, level - body - .014), tea = wet * (1. - isCup);
      vec3 leaf = mix(${glc('#4a6e2c')}, ${glc('#64913f')}, smoothstep(-.01, .12, body)); // 몸 둘레는 짙고 바깥은 맑다
      vec3 cup = ${glc('#edf0f7')};
      cup = mix(cup, ${glc('#72b4df')}, smoothstep(-.32, -.28, q.y));
      cup = mix(cup, ${glc('#7ab546')}, smoothstep(-.21, -.18, q.y));
      c = mix(mix(${glc('#fa9eaa')}, leaf, wet), cup, isCup);
      vec2 uv = vec2(q.x / 2.70 + .5, .5 - (q.y - .18) / 2.70);
      float frU = (1. - isCup) * (1. - tea) * (q.y > .74 ? smoothstep(-.04, .01, q.z) : smoothstep(.10, .24, q.z));
      float frC = isCup * smoothstep(-.29, -.33, q.y) * smoothstep(.10, .26, q.z);
      float fr = max(frU, frC);
      if (all(greaterThan(uv, vec2(.005))) && all(lessThan(uv, vec2(.995))) && fr > .001) {
        vec4 t = textureLod(uLabel, uv, clamp(log2(a * 320.), 0., 3.5));
        c = mix(c, pow(clamp(t.rgb / max(t.a, .01), 1e-4, 1.), vec3(2.2)), t.a * fr);
      }
      if (isCup > .5 && q.y < -.32 && q.z <= .22) {
        float ang = atan(q.x, q.z), row = fract((q.y + .92) * 4.5), col = fract(ang / 6.28318 * 8.);
        float pat2 = smoothstep(.18, .12, length((vec2(col, row) - .5) * vec2(1., 1.3))) * smoothstep(-.92, -.82, q.y);
        c = mix(c, ${glc('#7ea4cc')}, pat2 * .45 * smoothstep(.22, .05, q.z));
      }
      gloss = mix(mix(core < .5 ? .18 : -.25, mix(-.45, .62, smoothstep(.07, .20, body)), tea), core < .5 ? .48 : .08, isCup); // 턱 밑의 좁은 골은 번들거리지 않게
    }`,

    // 67 호박 토끼: 6쪽 호박 골 음영 + 토끼 귀 + 흰 셔츠 + 노란 멜빵바지
    67: `{
      vec3 q = core > .5 ? (p - vec3(0., .10, 0.)) * 1.045 + vec3(0., .10, 0.) : p;
      float d1 = 9., d2 = 9.;
      vec3 LC[6] = vec3[6](vec3(0.,.28,.14), vec3(.52,.28,.06), vec3(-.52,.28,.06), vec3(.42,.28,-.26), vec3(-.42,.28,-.26), vec3(0.,.28,-.34));
      vec3 LE[6] = vec3[6](vec3(.54,.58,.56), vec3(.42,.56,.52), vec3(.42,.56,.52), vec3(.42,.55,.44), vec3(.42,.55,.44), vec3(.48,.56,.42));
      for (int i = 0; i < 6; i++) {
        float di = (length((q - LC[i]) / LE[i]) - 1.) * .48;
        if (di < d1) { d2 = d1; d1 = di; } else if (di < d2) d2 = di;
      }
      float seam = 1. - smoothstep(.0, .075, d2 - d1);
      float domeShade = smoothstep(-.25, .65, q.y);
      vec3 pump = mix(${glc('#f58802')}, ${glc('#ffa310')}, domeShade);
      pump = mix(pump, ${glc('#c65f00')}, seam * .68);
      c = pump;
      float ears = cap(vec3(abs(q.x), q.y, q.z * 1.38), vec3(.115, .78, 0.), vec3(.135, 1.38, 0.), .142, a + .004) * step(.70, q.y);
      c = mix(c, ${glc('#f7dfaf')}, ears);
      vec3 A = vec3(.44, -.36, .04), D = vec3(.31, -.10, .08), w = vec3(abs(q.x), q.yz) - A; float along = dot(w, D) / dot(D, D), off = length(w - D * clamp(along, 0., 1.1));
      float db = (length((q - vec3(0., -.45, 0.)) / vec3(.56, .42, .49)) - 1.) * .47, body = max(smoothstep(-.004 - a, .004 + a, d1 - db), max(smoothstep(.126, .118, off) * smoothstep(.06, .16, along), spot(q, vec3(-.735, -.415, .215), .084, a + .008))) * smoothstep(-.02, -.08, q.y); // 호박의 밑면까지 주황이고, 몸과 만나는 골에서 옷이 시작된다
      vec3 bc = ${glc('#f7f2ec')};
      float ov = smoothstep(-.29, -.33, q.y) * smoothstep(-.98, -.92, q.y) * smoothstep(.56, .50, abs(q.x));
      float strap = smoothstep(.21, .24, abs(q.x)) * smoothstep(.34, .31, abs(q.x)) * smoothstep(-.33, -.27, q.y) * smoothstep(-.14, -.20, q.y);
      bc = mix(bc, ${glc('#f9cb52')}, max(ov, strap));
      float sleeve = smoothstep(.155, .145, off) * smoothstep(-.05, .08, along), paws = max(sleeve * smoothstep(.62 - a, .62 + a, along), spot(q, vec3(-.735, -.415, .215), .072, a + .008));
      bc = mix(bc, ${glc('#d9cfc6')}, sleeve * (1. - smoothstep(.012, .030, abs(along - .53))) * .55); // 소매 끝단
      bc = mix(bc, ${glc('#f7deaa')}, paws);
      float tail_ = spot(q, vec3(0., -.58, -.44), .176, a + .004);
      bc = mix(bc, ${glc('#faf4ea')}, tail_);
      c = mix(c, bc, body);
      vec2 uv = vec2(q.x / 2.70 + .5, .5 - (q.y - .18) / 2.70);
      float fr = (q.y > .74 ? ears * smoothstep(-.04, .01, q.z) : smoothstep(.10, .24, q.z));
      if (all(greaterThan(uv, vec2(.005))) && all(lessThan(uv, vec2(.995))) && fr > .001) {
        vec4 t = textureLod(uLabel, uv, clamp(log2(a * 320.), 0., 3.5));
        c = mix(c, pow(clamp(t.rgb / max(t.a, .01), 1e-4, 1.), vec3(2.2)), t.a * fr);
      }
      hgt = -.006 * seam * (1. - body) * (1. - ears);
      gloss = core < .5 ? .18 : -.25;
    }`,

    // 68 롤케이크 돼지햄: 구운 스펀지 시트 + 생크림 단면 + 도톰하게 솟은 흰 곰 얼굴 + 상단 생크림 & 씨앗 딸기
    68: `{
      vec3 q = core > .5 ? (p - vec3(0., 0., .04)) * 1.045 + vec3(0., 0., .04) : p;
      float rxy = length(q.xy), edge_ = min(.715, .605 / max(.001, -q.y / max(rxy, 1e-4))); // edge_ 이 방향의 테두리까지의 거리. 평평한 밑쪽은 짧다
      rxy *= .715 / edge_; // 말린 결도 눌린 밑을 따라간다
      float angXY = atan(q.y, q.x);
      float bake = smoothstep(-.55, .60, q.y + (n.r - .5) * .25);
      vec3 cake = mix(${glc('#e4b06b')}, ${glc('#c87e3c')}, bake);
      float isFront = smoothstep(.40, .47, q.z);
      float isBack = smoothstep(-.55, -.62, q.z);
      if (isFront > .01 || isBack > .01) {
        float sw = sin(rxy * 26. - angXY + 1.2);
        vec3 sponge = ${glc('#f6df9d')};
        vec3 creamC = ${glc('#fffcf3')};
        vec3 secCol = mix(sponge, ${glc('#c9803d')}, smoothstep(.66, .71, rxy));
        if (isFront > .01) {
          float creamRing = 1. - smoothstep(.54, .58, rxy);
          float turn = fract((angXY + 2.2) / 6.28318), spiralGroove = (1. - smoothstep(.0, .032, abs(rxy - .565 + .060 * turn))) * smoothstep(1., .80, turn); // 테두리에서 시작해 한 바퀴 돌며 스러지는 흰 크림 결
          vec3 fSec = mix(secCol, ${glc('#fcdc9e')}, creamRing);
          fSec = mix(fSec, ${glc('#fff8ea')}, spiralGroove * .85);
          cake = mix(cake, fSec, isFront);
        }
        if (isBack > .01) {
          vec3 bSec = mix(creamC, sponge, smoothstep(-.18, .22, sw));
          bSec = mix(bSec, ${glc('#c9803d')}, smoothstep(.66, .71, rxy));
          cake = mix(cake, bSec, isBack);
        }
      }
      // 얼굴, 귀, 두 손은 단면에서 솟은 흰 덩어리다. 빵의 겉면보다 덩어리의 겉면에 더 가까운 자리만 희다(자리와 크기는 plush_cake_cub과 같다)
      vec3 u = vec3(abs(p.x), p.yz), CC[2] = vec3[2](vec3(.268, .348, .475), vec3(.235, -.430, .515)), CE[2] = vec3[2](vec3(.088, .092, .115), vec3(.118, .100, .125));
      vec2 fu = (u.xy - vec2(0., -.04)) / vec2(.475, .435); float f0 = max(length(fu), 1e-4), f1 = abs(u.z - .43) / .32, fk = pow(pow(f0, 2.4) + pow(f1, 2.4), 1. / 2.4);
      float d1 = (fk - 1.) / length(vec2(pow(f0 / fk, 1.4) * length(fu / vec2(.475, .435)) / f0, pow(f1 / fk, 1.4) / .32)), d2 = 9.; // d1 가장 가까운 덩어리, d2 그다음 덩어리까지의 거리
      for (int i = 0; i < 2; i++) { vec3 v = (u - CC[i]) / CE[i]; float k0 = length(v), di = k0 * (k0 - 1.) / max(length(v / CE[i]), 1e-3); if (di < d1) { d2 = d1; d1 = di; } else d2 = min(d2, di); }
      float side = max(length(p.xy) - .715, -.605 - p.y), ends = abs(p.z + .08) - .615, bend = max(.20 - abs(side - ends), 0.) / .20;
      float rise = d1 - max(side, ends) - bend * bend * .05 - .035 * (1. - smoothstep(0., .12, d1)) * smoothstep(-.58, -.36, p.y) * step(.2, p.z) + .018; // 솟은 덩어리의 가장자리까지의 거리(안쪽이 음수). 흰색은 골 바닥이 아니라 벽 위에서 끝난다
      float isHead = smoothstep(a, -a, rise), fold = exp(-(d2 - d1) / .030) * isHead; // fold 귀와 얼굴, 손과 턱이 맞닿는 골
      // 맞닿은 골에 지는 옅은 그늘. 선이 아니라 바깥으로 갈수록 번지며 사라진다
      cake *= mix(vec3(1.), vec3(.66, .44, .27), exp(-max(rise, 0.) / .060) * .80);
      vec3 fur = mix(vec3(1.), vec3(.82, .68, .58), max(exp(min(rise, 0.) / .030) * .60, fold * .80));
      float isCream = blob(q, vec3(0., .735, .06), vec3(.325, .135, .305), .05 + a);
      float isBerry = smoothstep(.805, .855, q.y) * smoothstep(.26, .20, length(q.xz - vec2(.01, .08)));
      c = mix(cake, fur, isHead);
      c = mix(c, ${glc('#fffdf6')}, isCream);
      if (isBerry > .01) {
        vec3 bq = q - vec3(.01, .955, .08);
        float br = length(bq.xz), ba = atan(bq.z, bq.x);
        vec3 red = mix(${glc('#c91224')}, ${glc('#ff3b45')}, smoothstep(-.12, .18, bq.y));
        float leafR = .14 + .06 * cos(ba * 5. + .4);
        float calyx = smoothstep(-.03, -.08, bq.y + .035 * cos(ba * 5. + .4)) * smoothstep(leafR + .02, leafR - .02, br);
        float row = floor((bq.y + .20) * 26.);
        float col = ba / 6.28318 * 13. + mod(row, 2.) * .5;
        vec2 sg = vec2(fract(col) - .5, fract((bq.y + .20) * 26.) - .5);
        float sd = length(sg * vec2(1.15, .85));
        float seed = (1. - smoothstep(.14, .22, sd)) * (1. - calyx) * smoothstep(.19, .14, bq.y);
        float dimp = (1. - smoothstep(.20, .38, sd)) * (1. - calyx);
        vec3 bCol = mix(red * (1. - .26 * dimp), ${glc('#ffe078')}, seed * .92);
        bCol = mix(bCol, mix(${glc('#3d8522')}, ${glc('#66b33e')}, smoothstep(.04, .16, br)), calyx);
        c = mix(c, bCol, isBerry);
      }
      vec2 uv = vec2(q.x / 2.40 + .5, .5 - (q.y - .12) / 2.40);
      float fr = isHead * smoothstep(.46, .54, q.z);
      if (all(greaterThan(uv, vec2(.005))) && all(lessThan(uv, vec2(.995))) && fr > .001) {
        vec4 t = textureLod(uLabel, uv, clamp(log2(a * 300.), 0., 3.5));
        c = mix(c, pow(clamp(t.rgb / max(t.a, .01), 1e-4, 1.), vec3(2.2)), t.a * fr);
      }
      gloss = mix(core < .5 ? mix(.18, -.60, exp(-abs(rise) / .055)) : -.25, .72, isBerry); // 골에는 비친 빛이 조각나 맺히지 않게 한다
    }`,

    // 70 갸루 토끼: 골지 가디건 + 주름치마. 꽃과 리본은 소품이라 여기서 칠하지 않는다
    70: `{
      vec3 q = core > .5 ? (p - vec3(0., .10, 0.)) * 1.045 + vec3(0., .10, 0.) : p, w = vec3(abs(q.x), q.yz);
      vec3 A = vec3(.34, -.29, .03), B = vec3(.76, -.455, .105), d = B - A;
      float hd = length((q - vec3(0., .28, 0.)) / vec3(.78, .61, .62)), along = dot(w - A, d) / dot(d, d), ang = atan(q.x, q.z);
      float arm = cap(w, A, B, .120, a + .006) * smoothstep(.02, .10, along), head = max(smoothstep(1.045 + a, 1.030 - a, hd), step(.55, q.y)), tail = spot(q, vec3(0., -.50, -.44), .176, a + .004);
      float cloth = (1. - head) * (1. - tail) * smoothstep(-.538 - a, -.538 + a, q.y) * (1. - arm), skirt = (1. - head) * (1. - tail) * smoothstep(-.532 + a, -.532 - a, q.y) * smoothstep(-.752 - a, -.752 + a, q.y) * (1. - arm);
      c = ${glc('#edb56d')};
      float hem = smoothstep(-.478 + a, -.478 - a, q.y), rib = .5 + .5 * mix(cos(ang * 42.), cos(ang * 56.), hem), front = abs(q.x) * step(0., q.z);
      vec3 knit = ${glc('#f5e6c6')} * mix(.90, 1.03, rib) * mix(1., .95, hem);
      knit *= 1. - .30 * (1. - smoothstep(1.04, 1.22, hd)) - .16 * (1. - smoothstep(.004, .012 + a, abs(q.y + .478))) - .14 * (1. - smoothstep(.003, .009 + a, abs(front - .052)));
      knit = mix(knit, ${glc('#b98a4e')}, (1. - smoothstep(.016 - a, .016 + a, length(vec2(q.x, q.y + .505)))) * step(0., q.z));
      c = mix(c, knit, cloth); hgt = .010 * rib * cloth;
      vec3 sleeve = ${glc('#f5e6c6')} * (.94 + .07 * cos(along * 60.)) * mix(1., .90, smoothstep(.60 - a, .60 + a, along));
      c = mix(c, sleeve, arm * smoothstep(.72 + a, .72 - a, along));
      c = mix(c, ${glc('#5e6268')} * (.66 + .40 * smoothstep(-.6, .7, cos(ang * 14.))) * (1. - .30 * smoothstep(-.60, -.54, q.y)), skirt);
      vec2 uv = vec2(q.x / 2.70 + .5, .5 - (q.y - .18) / 2.70);
      float fr = head * (q.y > .75 ? smoothstep(-.04, .01, q.z) : smoothstep(.10, .24, q.z));
      if (all(greaterThan(uv, vec2(.005))) && all(lessThan(uv, vec2(.995))) && fr > .001) {
        vec4 t = textureLod(uLabel, uv, clamp(log2(a * 320.), 0., 3.5));
        c = mix(c, pow(clamp(t.rgb / max(t.a, .01), 1e-4, 1.), vec3(2.2)), t.a * min(fr, 1.));
      }
      gloss = mix(core < .5 ? .18 : -.25, core < .5 ? .06 : -.55, max(max(cloth, skirt), arm * step(along, .72)));
    }`,
  }),

  /* ── 얼굴 ── kind 모양, shut 눈을 감았는지. 그린 판을 돌려주면 index.html이 그래픽 장치에 올려 둔다 */
  sheet: (kind, shut) => {
    const TAU = Math.PI * 2, S = shut ? 512 : 1024, cv = document.createElement('canvas');
    cv.width = cv.height = S;
    const c = cv.getContext('2d');
    const classic = kind === 'plush_bunny' || kind === 'plush_cub' || kind === 'plush_kitty';
    const mapS = kind === 'plush_bread_bunny' || kind === 'plush_cake_cub' ? 2.4 : 2.7;
    const mapC = classic ? 0.30 : kind === 'plush_bread_bunny' ? 0.14 : kind === 'plush_cake_cub' ? 0.12 : 0.18;
    const K = S / mapS, X = (v) => (v / mapS + 0.5) * S, Y = (v) => (0.5 - (v - mapC) / mapS) * S;
    const INK = '#0c0908', BRN = '#3b241d', PINK = '#f6bec5', W = '#ffffff';
    if (classic) { c.fillStyle = kind === 'plush_bunny' ? '#f9edc8' : '#ffffff'; c.fillRect(0, 0, S, S); }
    else c.clearRect(0, 0, S, S);
    c.lineCap = c.lineJoin = 'round';
    const stroke = (pts, w, col = INK) => {
      c.strokeStyle = col; c.lineWidth = w * K; c.beginPath(); c.moveTo(X(pts[0][0]), Y(pts[0][1]));
      if (pts.length === 3) c.quadraticCurveTo(X(pts[1][0]), Y(pts[1][1]), X(pts[2][0]), Y(pts[2][1]));
      else for (let i = 1; i < pts.length; i++) c.lineTo(X(pts[i][0]), Y(pts[i][1]));
      c.stroke();
    };
    const oval = (cx, cy, rx, ry, col, tilt = 0) => {
      c.fillStyle = col; c.beginPath(); c.ellipse(X(cx), Y(cy), rx * K, ry * K, -tilt, 0, TAU); c.fill();
    };
    const cheeks4 = (lx, rx, y, r, col = '#f6adb8', ic = BRN) => {
      for (const cx of [lx, rx]) {
        oval(cx, y, r, r * 0.72, col);
        for (let i = -1.5; i <= 1.5; i += 1) stroke([[cx + i * r * 0.36 - 0.008, y - r * 0.34], [cx + i * r * 0.36 + 0.012, y + r * 0.34]], 0.022, ic);
      }
    };
    const plushEye = (cx, cy, r = 0.095, col = BRN) => {
      if (shut) { stroke([[cx - r * 0.9, cy - 0.01], [cx, cy + r * 0.5], [cx + r * 0.9, cy - 0.01]], 0.030, col); return; }
      oval(cx, cy, r, r * 0.96, col);
      oval(cx, cy + r * 0.24, r * 0.44, r * 0.36, W);
      stroke([[cx - r * 0.42, cy - r * 0.34], [cx, cy - r * 0.54], [cx + r * 0.42, cy - r * 0.34]], 0.020, W);
    };
    const sparkles = (col) => {
      const star = (x, y, r) => {
        c.fillStyle = col; c.beginPath();
        for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, d = i % 2 ? r * 0.28 : r; c[i ? 'lineTo' : 'moveTo'](X(x + Math.cos(a) * d), Y(y + Math.sin(a) * d)); }
        c.closePath(); c.fill();
      };
      for (const s of [-1, 1]) { star(s * 0.48, 0.34, 0.068); star(s * 0.56, 0.24, 0.045); oval(s * 0.41, 0.27, 0.018, 0.018, W); oval(s * 0.56, 0.38, 0.016, 0.016, col); }
    };

    if (kind === 'plush_bunny') {
      stroke([[-0.20, 0.90], [-0.35, 1.43]], 0.124, PINK); stroke([[-0.02, 0.92], [-0.15, 1.47]], 0.116, PINK);
      oval(-0.465, 0.108, 0.168, 0.128, PINK, 0.08); oval(0.543, 0.211, 0.162, 0.128, PINK, 0.08);
      for (const [dx, dy] of [[-0.072, -0.005], [0.012, 0.014], [0.098, 0.016]]) stroke([[-0.465 + dx - 0.005, 0.108 + dy - 0.042], [-0.465 + dx + 0.006, 0.108 + dy + 0.042]], 0.030);
      for (const [dx, dy] of [[-0.094, 0.002], [-0.006, 0.012], [0.080, 0.026]]) stroke([[0.543 + dx - 0.010, 0.211 + dy - 0.038], [0.543 + dx + 0.010, 0.211 + dy + 0.038]], 0.030);
      stroke([[-0.540, 0.395], [-0.505, 0.630], [-0.285, 0.695]], 0.036);
      stroke([[0.120, 0.745], [0.460, 0.720], [0.538, 0.435]], 0.036);
      if (shut) { stroke([[-0.31, 0.285], [-0.23, 0.330], [-0.15, 0.295]], 0.036); stroke([[0.19, 0.330], [0.27, 0.375], [0.35, 0.340]], 0.036); }
      else {
        oval(-0.230, 0.291, 0.100, 0.088, INK, 0.05); oval(-0.242, 0.312, 0.036, 0.025, W, 0.35); oval(-0.215, 0.252, 0.017, 0.015, W);
        oval(0.270, 0.335, 0.095, 0.088, INK, 0.05); oval(0.256, 0.356, 0.035, 0.024, W, 0.35); oval(0.285, 0.296, 0.017, 0.015, W);
      }
      stroke([[-0.048, 0.118], [0.008, 0.052], [0.068, 0.155]], 0.034); stroke([[0.068, 0.155], [0.128, 0.055], [0.186, 0.145]], 0.034); stroke([[0.116, 0.085], [0.128, 0.028], [0.078, 0.016]], 0.032);
    } else if (kind === 'plush_cub') {
      oval(-0.446, 0.161, 0.146, 0.115, PINK, 0.06); oval(0.463, 0.227, 0.142, 0.115, PINK, 0.06);
      for (const [dx, dy] of [[-0.082, -0.002], [-0.006, 0.002], [0.076, 0.008]]) stroke([[-0.446 + dx - 0.012, 0.161 + dy - 0.036], [-0.446 + dx + 0.014, 0.161 + dy + 0.036]], 0.030);
      for (const [dx, dy] of [[-0.068, 0.014], [0.016, 0.014], [0.090, 0.012]]) stroke([[0.463 + dx - 0.012, 0.227 + dy - 0.036], [0.463 + dx + 0.012, 0.227 + dy + 0.036]], 0.030);
      stroke([[-0.328, 0.532], [-0.278, 0.562], [-0.226, 0.574]], 0.034); stroke([[0.156, 0.610], [0.208, 0.616], [0.260, 0.602]], 0.034);
      stroke([[-0.340, 0.300], [-0.265, 0.348], [-0.188, 0.345]], 0.036); stroke([[0.175, 0.365], [0.256, 0.392], [0.335, 0.365]], 0.036);
      oval(0.010, 0.095, 0.062, 0.068, INK); oval(0.010, 0.098, 0.030, 0.038, W);
      stroke([[-0.100, 0.175], [-0.048, 0.122], [0.004, 0.206]], 0.034); stroke([[0.004, 0.206], [0.056, 0.128], [0.108, 0.184]], 0.034); stroke([[-0.006, -0.042], [0.058, -0.042]], 0.032);
    } else if (kind === 'plush_kitty') {
      oval(-0.563, 0.201, 0.148, 0.128, PINK, -0.10); oval(0.419, 0.085, 0.146, 0.118, PINK, -0.10);
      for (const [dx, dy] of [[-0.068, 0.016], [-0.002, -0.008], [0.072, -0.024]]) stroke([[-0.563 + dx - 0.012, 0.201 + dy - 0.032], [-0.563 + dx + 0.012, 0.201 + dy + 0.032]], 0.030);
      for (const [dx, dy] of [[-0.066, 0.018], [0.010, 0.012], [0.092, 0.006]]) stroke([[0.419 + dx - 0.012, 0.085 + dy - 0.032], [0.419 + dx + 0.012, 0.085 + dy + 0.032]], 0.030);
      stroke([[-0.278, 0.550], [-0.258, 0.548]], 0.028); stroke([[0.170, 0.496], [0.208, 0.490]], 0.030);
      if (shut) { stroke([[-0.38, 0.295], [-0.30, 0.345], [-0.22, 0.290]], 0.036); stroke([[0.14, 0.245], [0.22, 0.295], [0.30, 0.235]], 0.036); }
      else {
        oval(-0.299, 0.305, 0.106, 0.102, INK, -0.08); oval(-0.308, 0.335, 0.044, 0.036, W, 0.2); oval(-0.288, 0.258, 0.016, 0.014, W);
        oval(0.220, 0.250, 0.110, 0.098, INK, -0.08); oval(0.206, 0.278, 0.044, 0.036, W, 0.2); oval(0.228, 0.205, 0.016, 0.014, W);
      }
      oval(-0.038, 0.032, 0.060, 0.062, INK); oval(-0.038, 0.035, 0.028, 0.034, W);
      stroke([[-0.146, 0.116], [-0.094, 0.065], [-0.045, 0.132]], 0.034); stroke([[-0.045, 0.132], [0.004, 0.058], [0.058, 0.102]], 0.034); stroke([[-0.065, -0.114], [-0.020, -0.114]], 0.030);
    } else if (kind === 'plush_hat_kitty') {
      cheeks4(-0.44, 0.44, 0.14, 0.135);
      stroke([[-0.24, 0.40], [-0.19, 0.40]], 0.026, BRN); stroke([[0.19, 0.40], [0.24, 0.40]], 0.026, BRN);
      plushEye(-0.22, 0.26, 0.088); plushEye(0.22, 0.26, 0.088);
      oval(0, 0.06, 0.062, 0.068, BRN); oval(0, 0.052, 0.034, 0.040, '#f29aa8');
      stroke([[-0.095, 0.125], [-0.045, 0.085], [0, 0.15]], 0.028, BRN); stroke([[0, 0.15], [0.045, 0.085], [0.095, 0.125]], 0.028, BRN);
      stroke([[-0.03, -0.035], [0.03, -0.035]], 0.024, BRN);
      for (const by of [-0.29, -0.43]) { stroke([[-0.22, by], [0.22, by]], 0.036, '#146db2'); oval(0, by, 0.052, 0.044, '#0c528c'); oval(0, by, 0.028, 0.024, '#3692d8'); }
    } else if (kind === 'plush_bread_bunny') {
      const NV = '#2b4058';
      stroke([[-0.13, 0.44], [-0.14, 0.82]], 0.095, '#f6b2c2'); stroke([[0.13, 0.44], [0.14, 0.82]], 0.095, '#f6b2c2');
      cheeks4(-0.36, 0.36, -0.12, 0.11, '#f4b4bf', NV);
      stroke([[-0.38, 0.06], [-0.34, 0.26], [-0.14, 0.30]], 0.028, NV);
      stroke([[0.14, 0.30], [0.34, 0.26], [0.38, 0.06]], 0.028, NV);
      plushEye(-0.18, 0.00, 0.080, NV); plushEye(0.18, 0.00, 0.080, NV);
      stroke([[-0.085, -0.14], [-0.04, -0.185], [0, -0.115]], 0.026, NV); stroke([[0, -0.115], [0.04, -0.185], [0.085, -0.14]], 0.026, NV);
      stroke([[0.035, -0.175], [0.045, -0.225], [0.005, -0.235]], 0.024, NV);
    } else if (kind === 'plush_cup_bunny') {
      stroke([[-0.15, 0.84], [-0.17, 1.28]], 0.10, '#f45568'); stroke([[0.15, 0.84], [0.17, 1.28]], 0.10, '#f45568');
      cheeks4(-0.42, 0.42, 0.22, 0.115, '#f46b78', '#2a1815');
      stroke([[-0.44, 0.36], [-0.40, 0.56], [-0.20, 0.62]], 0.026, '#2a1815');
      stroke([[0.20, 0.62], [0.40, 0.56], [0.44, 0.36]], 0.026, '#2a1815');
      for (const ex of [-0.19, 0.19]) { if (shut) stroke([[ex - 0.06, 0.33], [ex, 0.36], [ex + 0.06, 0.33]], 0.026, '#2a1815'); else { oval(ex, 0.33, 0.056, 0.058, '#2a1815'); oval(ex, 0.33, 0.026, 0.028, W); } }
      oval(0, 0.17, 0.048, 0.050, '#2a1815'); oval(0, 0.165, 0.024, 0.026, '#f6a8b2');
      stroke([[-0.08, 0.22], [-0.04, 0.185], [0, 0.24]], 0.024, '#2a1815'); stroke([[0, 0.24], [0.04, 0.185], [0.08, 0.22]], 0.024, '#2a1815');
      c.fillStyle = '#365e99'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `900 ${Math.round(0.24 * K)}px "Noto Sans JP","Hiragino Kaku Gothic ProN","Malgun Gothic",serif`;
      c.fillText('寿', X(0), Y(-0.50)); c.fillText('司', X(0), Y(-0.76));
      c.fillStyle = '#79a4cc'; c.font = `700 ${Math.round(0.085 * K)}px sans-serif`;
      c.fillText('SUSHI', X(-0.36), Y(-0.46)); c.fillText('すし', X(-0.34), Y(-0.64)); c.fillText('スシ', X(-0.32), Y(-0.80));
      c.fillText('壽司', X(0.35), Y(-0.48)); c.fillText('スシ', X(0.36), Y(-0.65)); c.fillText('SUSHI', X(0.32), Y(-0.80));
    } else if (kind === 'plush_gourd_bunny') {
      stroke([[-0.115, 0.84], [-0.135, 1.34]], 0.105, '#f6b8c4'); stroke([[0.115, 0.84], [0.135, 1.34]], 0.105, '#f6b8c4');
      oval(-0.22, 0.34, 0.135, 0.125, '#f6e2be'); oval(0.22, 0.34, 0.135, 0.125, '#f6e2be');
      oval(0, 0.09, 0.150, 0.185, '#f6e2be');
      c.strokeStyle = '#d9881c'; c.lineWidth = 0.014 * K;
      for (const [cx, cy, rx, ry] of [[-0.22, 0.34, 0.135, 0.125], [0.22, 0.34, 0.135, 0.125], [0, 0.09, 0.150, 0.185]]) {
        c.beginPath(); c.ellipse(X(cx), Y(cy), rx * K, ry * K, 0, 0, TAU); c.stroke();
      }
      plushEye(-0.22, 0.34, 0.090, BRN); plushEye(0.22, 0.34, 0.090, BRN);
      oval(0, 0.085, 0.058, 0.082, BRN); oval(0, 0.072, 0.032, 0.052, '#f5a5b2');
      stroke([[0, 0.215], [0, 0.155]], 0.028, BRN);
      stroke([[-0.085, 0.175], [-0.042, 0.130], [0, 0.165]], 0.028, BRN);
      stroke([[0, 0.165], [0.042, 0.130], [0.085, 0.175]], 0.028, BRN);
      stroke([[-0.032, -0.022], [0, -0.034], [0.032, -0.022]], 0.022, BRN);
      c.fillStyle = '#fbf8f3'; c.strokeStyle = '#d8cdc0'; c.lineWidth = 0.014 * K;
      for (const s of [-1, 1]) {
        c.beginPath(); c.moveTo(X(0), Y(-0.240)); c.lineTo(X(s * 0.15), Y(-0.225)); c.lineTo(X(s * 0.09), Y(-0.320)); c.closePath(); c.fill(); c.stroke();
      }
      c.strokeStyle = '#d89b1c'; c.lineWidth = 0.018 * K;
      c.beginPath(); c.moveTo(X(-0.15), Y(-0.39)); c.lineTo(X(0.15), Y(-0.39));
      c.quadraticCurveTo(X(0.16), Y(-0.56), X(0), Y(-0.56));
      c.quadraticCurveTo(X(-0.16), Y(-0.56), X(-0.15), Y(-0.39)); c.stroke();
    } else if (kind === 'plush_cake_cub') {
      cheeks4(-0.30, 0.30, -0.14, 0.088, '#f4aebc', '#261a18');
      stroke([[-0.24, 0.17], [-0.11, 0.11]], 0.026, '#261a18'); stroke([[0.11, 0.11], [0.24, 0.17]], 0.026, '#261a18');
      plushEye(-0.16, -0.01, 0.076, '#261a18'); plushEye(0.16, -0.01, 0.076, '#261a18');
      oval(0, -0.155, 0.046, 0.046, '#261a18'); oval(0, -0.155, 0.022, 0.024, W);
      stroke([[-0.08, -0.10], [-0.038, -0.135], [0, -0.085]], 0.024, '#261a18'); stroke([[0, -0.085], [0.038, -0.135], [0.08, -0.10]], 0.024, '#261a18');
    } else if (kind === 'plush_floral_bunny') {
      stroke([[-0.14, 0.86], [-0.15, 1.34]], 0.10, '#f8bfa8'); stroke([[0.14, 0.86], [0.15, 1.34]], 0.10, '#f8bfa8');
      sparkles('#fff6cc'); cheeks4(-0.46, 0.46, 0.14, 0.13, '#f6a896', BRN);
      stroke([[-0.48, 0.36], [-0.42, 0.58], [-0.18, 0.64]], 0.030, BRN);
      stroke([[0.18, 0.64], [0.42, 0.58], [0.48, 0.36]], 0.030, BRN);
      plushEye(-0.22, 0.26, 0.094, BRN); plushEye(0.22, 0.26, 0.094, BRN);
      stroke([[-0.09, 0.11], [-0.04, 0.07], [0, 0.135]], 0.028, BRN); stroke([[0, 0.135], [0.04, 0.07], [0.09, 0.11]], 0.028, BRN);
      stroke([[0.035, 0.08], [0.045, 0.025], [0.0, 0.015]], 0.026, BRN);
    }
    return cv;
  },

  /* ── 소품 ── 몸에 빚어 넣으면 뭉개지는 얇고 모난 것들. make(KIT)는 그물 조각의 목록을, art()는 그 조각들에 입힐 그림판을 돌려준다(쓰는 법은 index.html의 propGpu 위에 있다). 자리는 모양(shapes)과 같은 좌표다 */
  props: () => {
    const S = 512, canvas = (f) => () => { const cv = document.createElement('canvas'); cv.width = cv.height = S; f(cv.getContext('2d')); return cv; };
    const tools = ({ V, TAU, clamp, lerp, smooth }) => {
      // 판 하나. f(u, v)는 [x, y, z, 그림 가로, 그림 세로]이고 u v는 0~1. u가 느는 쪽 × v가 느는 쪽이 겉이다. back이면 뒤집는다
      const sheet = (nu, nv, f, back) => {
        const pos = [], nor = [], uv = [], idx = [], W = nu + 1, e = 1e-3; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
          const u = i / nu, v = j / nv, q = f(u, v), a = clamp(u, e, 1 - e), b = clamp(v, e, 1 - e), n = V.norm(V.cross(V.sub(f(a + e, b), f(a - e, b)), V.sub(f(a, b + e), f(a, b - e)))); pos.push(q[0], q[1], q[2]); uv.push(q[3], q[4]); nor.push(...(back ? V.mul(n, -1) : n)); }
        for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * W + i, b = a + 1, c = a + W, d = c + 1; if (back) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); } return { pos, nor, uv, idx }; };
      const join = (...L) => { const o = { pos: [], nor: [], uv: [], idx: [] }; for (const p of L) { const n = o.pos.length / 3; for (const k of ['pos', 'nor', 'uv']) for (const v of p[k]) o[k].push(v); for (const i of p.idx) o.idx.push(i + n); } return o; };
      // X Y Z 새 축(서로 수직인 단위 벡터), t 놓을 자리
      const put = (p, X, Y, Z, t) => { const go = (A, o) => { const r = []; for (let i = 0; i < A.length; i += 3) for (let c = 0; c < 3; c++) r.push(X[c] * A[i] + Y[c] * A[i + 1] + Z[c] * A[i + 2] + o[c]); return r; }; return { ...p, pos: go(p.pos, t), nor: go(p.nor, [0, 0, 0]) }; };
      // 가운데 줄 at(v)를 따라가는 둥근 막대. r(v)는 [가로, 세로] 굵기, box 그림의 자리
      const rod = (nu, nv, at, r, [x0, y0, x1, y1]) => sheet(nu, nv, (u, v) => { const a = -u * TAU, c = at(v), [p, q] = r(v); return [c[0] + Math.cos(a) * p, c[1], c[2] + Math.sin(a) * q, lerp(x0, x1, u), lerp(y1, y0, v)]; });
      const ball = (nu, nv, c, r, [x0, y0, x1, y1]) => sheet(nu, nv, (u, v) => { const a = -u * TAU, b = (v - 0.5) * Math.PI; return [c[0] + Math.cos(a) * Math.cos(b) * r[0], c[1] + Math.sin(b) * r[1], c[2] + Math.sin(a) * Math.cos(b) * r[2], lerp(x0, x1, u), lerp(y0, y1, v)]; });
      return { sheet, join, put, rod, ball };
    };

    /* 부적: 모자 띠에 윗부분만 붙은 얇은 종이. 바람이 불거나 인형이 움직이면 팔락인다 */
    const amulet = {
      flag: true,
      make: ({ V }) => {
        const n = [-0.63, 0, 0.777], u = [0.777, 0, 0.63]; // 이마의 왼쪽 앞. n 바깥쪽, u 가로
        return [{ gloss: 0.12, flag: { o: [0.596 * n[0], 0.735, 0.01 + 0.596 * n[2]], n, u, d: V.norm([-0.10 * u[0], -1, -0.10 * u[2]]), w: 0.300, path: [[0, 0], [0.045, 0.030], [0.115, 0.046], [0.22, 0.054], [0.33, 0.078], [0.43, 0.118], [0.50, 0.172]], uv: [8 / S, 8 / S, 248 / S, 428 / S], back: [504 / S, 8 / S, 264 / S, 428 / S] } }];
      },
      art: canvas((c) => {
        for (const [x, base, edge] of [[0, '#fbdf52', '#eec63a'], [256, '#f1cf4c', '#e4b93a']]) { const g = c.createLinearGradient(x, 0, x + 256, 0); g.addColorStop(0, edge); g.addColorStop(0.14, base); g.addColorStop(0.86, base); g.addColorStop(1, edge); c.fillStyle = g; c.fillRect(x, 0, 256, 512); }
        let r = 7; const R = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 260; i++) { c.strokeStyle = i % 2 ? 'rgba(255,246,190,.30)' : 'rgba(190,140,30,.16)'; c.lineWidth = 1 + R(); const x = R() * 512, y = R() * 440, a = R() * 6.28, l = 6 + 16 * R(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } // 한지의 결
        const red = '#cf2f26'; c.strokeStyle = c.fillStyle = red; c.lineCap = c.lineJoin = 'round'; c.lineWidth = 4; c.strokeRect(24, 26, 208, 384);
        const brush = (w, d) => { c.lineWidth = w; c.stroke(new Path2D(d)); };
        for (const [x, y] of [[128, 58], [92, 78], [164, 78]]) { c.beginPath(); c.arc(x, y, 10, 0, 6.3); c.fill(); }
        brush(12, 'M66 118C92 100 164 100 190 118'); brush(15, 'M128 104V338'); brush(12, 'M84 148H172M96 178H160'); // 붓으로 그은 획
        brush(12, 'M76 214C70 186 116 194 128 214S186 238 180 208'); brush(12, 'M180 246C186 274 140 266 128 246S70 222 76 252'); brush(11, 'M92 296C112 282 144 312 164 296'); brush(13, 'M128 330C128 372 84 382 72 356M128 330C128 372 172 382 184 356');
      }),
    };

    /* 도끼: 날이 선 쇠머리를 나무 자루에 끼웠다. 자루는 왼손을 지나간다 */
    const axe = {
      make: (K) => {
        const { V, lerp, smooth } = K, T = tools(K), Y = V.norm([-0.52, 0.82, 0.24]), x0 = [-0.86, -0.42, 0.28], X = V.norm(V.mad(x0, Y, -V.dot(x0, Y))), Z = V.cross(X, Y), grip = [-0.762, -0.458, 0.148]; // Y 자루의 위쪽, X 날이 향하는 쪽
        const EY = 0.372, EDGE = (t) => 0.262 + 0.048 * (1 - (2 * t - 1) ** 2), BEV = (t) => EDGE(t) - 0.062 + 0.012 * (1 - (2 * t - 1) ** 2); // 머리의 가운데 높이, 날 끝과 날이 서기 시작하는 줄 (t 아래 0 ~ 위 1)
        const wide = (x) => { const s = smooth(0.045, 0.285, x), e = Math.pow(s, 1.25); return [-lerp(0.056, 0.168, e), lerp(0.056, 0.122, e)]; }; // x에서의 [아래, 위] 끝. 날 쪽으로 벌어지고, 아래 수염이 더 길다
        const fat = (x) => (0.046 + 0.010 * Math.exp(-((x / 0.042) ** 2))) * lerp(1, 0.36, smooth(0.02, 0.235, x)); // 두께의 절반. 자루를 끼운 곳이 불룩하다
        const cheek = (z) => (u, t) => { const x = lerp(-0.082, BEV(t), u), [a, b] = wide(x); return [x, EY + lerp(a, b, t), z * fat(x), lerp(264, 504, u) / S, lerp(248, 8, t) / S]; };
        const bevel = (z) => (u, t) => { const p = BEV(t), x = lerp(p, EDGE(t), u), [a, b] = wide(x); return [x, EY + lerp(a, b, t), z * lerp(fat(p), 0.0012, u), lerp(264, 504, u) / S, lerp(376, 264, t) / S]; };
        const rim = (t) => (u, v) => { const x = lerp(-0.082, EDGE(t), v), p = BEV(t), [a, b] = wide(x), h = x < p ? fat(x) : lerp(fat(p), 0.0012, (x - p) / (EDGE(t) - p)); return [x, EY + (t ? b : a), lerp(h, -h, u), lerp(384, 420, u) / S, lerp(392, 500, v) / S]; }, poll = (u, t) => { const [a, b] = wide(-0.082); return [-0.082, EY + lerp(a, b, t), lerp(-1, 1, u) * fat(-0.082), lerp(430, 500, u) / S, lerp(500, 392, t) / S]; };
        const head = T.join(T.sheet(14, 8, cheek(1)), T.sheet(14, 8, cheek(-1), true), T.sheet(3, 8, bevel(1)), T.sheet(3, 8, bevel(-1), true), T.sheet(2, 16, rim(1), true), T.sheet(2, 16, rim(0)), T.sheet(2, 4, poll, true));
        const bow = (v) => [0.012 * Math.sin(v * 5.2 - 0.6), lerp(-0.205, 0.452, v), 0], stick = T.join(T.rod(12, 16, bow, (v) => { const k = 0.031 + 0.010 * smooth(0.12, 0, v) + 0.004 * smooth(0.55, 0.85, v); return [k * 1.08, k * 0.86]; }, [8 / S, 8 / S, 120 / S, 504 / S]), T.ball(12, 6, bow(1), [0.0375, 0.012, 0.030], [20 / S, 20 / S, 100 / S, 60 / S]), T.ball(12, 6, bow(0), [0.0445, 0.022, 0.0355], [20 / S, 440 / S, 100 / S, 500 / S]));
        const wrap = T.rod(12, 6, (v) => bow(lerp(0.52, 0.70, v)), (v) => { const k = 0.0375 + 0.0035 * Math.abs(Math.sin(v * Math.PI * 3)); return [k * 1.08, k * 0.90]; }, [136 / S, 8 / S, 248 / S, 248 / S]), wedge = T.ball(8, 4, [0.0, 0.462, 0], [0.007, 0.008, 0.024], [440 / S, 280 / S, 470 / S, 300 / S]); // 자루에 감은 가죽끈, 머리를 조인 쐐기
        const big = [X, Y, Z].map((q) => V.mul(q, 1.2)), at = (p, gloss, metal) => ({ ...T.put(p, ...big, grip), gloss, metal, ties: [[-0.80, -0.47, 0.14]] }); return [at(head, 0.72, 0.62), at(stick, 0.30, 0), at(wrap, 0.12, 0), at(wedge, 0.7, 0.7)];
      },
      art: canvas((c) => {
        let r = 11; const R = () => (r = (r * 16807) % 2147483647) / 2147483647; const fill = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
        fill('#b98a5c', 0, 0, 128, 512); for (let i = 0; i < 46; i++) { c.strokeStyle = i % 3 ? 'rgba(110,68,34,.28)' : 'rgba(226,186,138,.42)'; c.lineWidth = 1 + 2.4 * R(); const x = R() * 128, d = 5 * R(); c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + d, 150, x - d, 340, x + d, 512); c.stroke(); } // 나뭇결
        fill('#5a3a2c', 128, 0, 128, 256); c.lineCap = 'round'; for (let i = 0; i < 9; i++) { c.strokeStyle = '#7d5642'; c.lineWidth = 15; c.beginPath(); c.moveTo(120, i * 32 - 10); c.lineTo(264, i * 32 + 12); c.stroke(); c.strokeStyle = 'rgba(240,205,170,.55)'; c.lineWidth = 2; c.setLineDash([5, 7]); c.beginPath(); c.moveTo(124, i * 32 - 9); c.lineTo(262, i * 32 + 12); c.stroke(); c.setLineDash([]); } // 가죽끈과 박음질
        const g = c.createLinearGradient(256, 0, 512, 0); g.addColorStop(0, '#6f6577'); g.addColorStop(0.35, '#857a8c'); g.addColorStop(1, '#9a8fa1'); c.fillStyle = g; c.fillRect(256, 0, 256, 256); for (let i = 0; i < 130; i++) { c.strokeStyle = i % 2 ? 'rgba(255,255,255,.10)' : 'rgba(40,28,46,.10)'; c.lineWidth = 1; const y = R() * 256, x = 256 + R() * 200; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 20 + 50 * R(), y + 3 * (R() - 0.5)); c.stroke(); } // 두드려 만든 쇠의 결
        c.strokeStyle = 'rgba(50,38,56,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(478, 14); c.quadraticCurveTo(486, 128, 478, 242); c.stroke(); c.strokeStyle = 'rgba(232,224,238,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(482, 14); c.quadraticCurveTo(490, 128, 482, 242); c.stroke(); // 날 앞에 새긴 가는 줄
        const b = c.createLinearGradient(256, 0, 512, 0); b.addColorStop(0, '#b9afc0'); b.addColorStop(0.75, '#dcd5e0'); b.addColorStop(1, '#f6f3f8'); c.fillStyle = b; c.fillRect(256, 256, 256, 128); for (let i = 0; i < 90; i++) { c.strokeStyle = i % 2 ? 'rgba(255,255,255,.22)' : 'rgba(80,66,88,.14)'; c.lineWidth = 1; const y = 256 + R() * 128; c.beginPath(); c.moveTo(256, y); c.lineTo(512, y + 6 * (R() - 0.5)); c.stroke(); } // 갈아 낸 날
        fill('#7a6f82', 256, 384, 256, 128);
      }),
    };

    /* 꽃과 리본. 꽃잎 다섯 장과 수술, 고리 둘 꼬리 둘에 매듭 하나 */
    const bloom = {
      make: (K) => {
        const { V, TAU, lerp, smooth } = K, T = tools(K), L = [];
        { // 꽃: 머리 오른쪽 위, 귀밑. 겉면이 향한 쪽으로 조금 누워서 앞을 본다
          const Z = V.norm([0.30, 0.60, 0.74]), X = V.norm(V.cross([0, 1, 0], Z)), Y = V.cross(Z, X), at = [0.312, 0.812, 0.318], leaf = (i, side) => { const a = (i / 5) * TAU + 0.32, c = Math.cos(a), s = Math.sin(a); return (u, v) => {
            const w = 2 * u - 1, W = 0.128 * Math.pow(Math.sin(Math.PI * (0.10 + 0.70 * v)), 0.85), r = 0.018 + 0.232 * v * (1 - 0.13 * w * w * v) - 0.020 * Math.exp(-((w / 0.20) ** 2)) * smooth(0.72, 1, v), x = r, y = W * w, th = 0.012 * Math.sqrt(Math.max(0, 1 - w ** 4)) * Math.sqrt(Math.max(0, 1 - v ** 6)); // 끝이 살짝 팬 둥근 꽃잎
            return [c * x - s * y, s * x + c * y, 0.004 + 0.105 * v - 0.085 * v * v + 0.022 * w * v + 0.030 * w * w * v * (1 - 0.45 * v) + 0.009 * Math.sin(w * 6 + i * 2.1) * v * v + side * th, lerp(8, 248, u) / S, lerp(248, 8, v) / S]; }; };
          const petals = T.join(...[0, 1, 2, 3, 4].flatMap((i) => [T.sheet(10, 9, leaf(i, 1), true), T.sheet(10, 9, leaf(i, -1))])), Q = [264 / S, 8 / S, 376 / S, 120 / S], core = T.join(T.ball(12, 6, [0, 0, 0.020], [0.040, 0.040, 0.026], [264 / S, 136 / S, 376 / S, 248 / S]), ...[0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * TAU + 0.2; return T.ball(7, 5, [Math.cos(a) * 0.036, Math.sin(a) * 0.036, 0.054], [0.0125, 0.0125, 0.0125], Q); }), T.ball(8, 6, [0, 0, 0.058], [0.018, 0.018, 0.018], Q));
          const big = [X, Y, Z].map((q) => V.mul(q, 1.18)); for (const [p, g] of [[petals, 0.16], [core, 0.4]]) L.push({ ...T.put(p, ...big, at), gloss: g, ties: [[0.30, 0.76, 0.26]] }); }
        { // 리본: 턱 밑 가슴에 납작하게 맨다
          const cloth = (x, y) => [lerp(16, 496, 0.5 + x / 0.58) / S, lerp(272, 500, 0.5 - (y + 0.075) / 0.30) / S], lay = (x) => -0.62 * x * x, bump = (w) => Math.sqrt(Math.max(0, 1 - w * w)); // lay 가슴의 둥근 면을 따라 양 끝이 뒤로 휜다
          const loop = (k, side) => (u, v) => { const w = 2 * u - 1, end = v > 0.72 ? Math.pow(Math.max(0, 1 - ((v - 0.72) / 0.28) ** 2.4), 0.5) : 1, H = (0.040 + 0.058 * smooth(0, 0.62, v)) * end, x = k * (0.020 + 0.192 * v), y = w * H + 0.012 * v - 0.030 * v * v, z = 0.026 + lay(x) + side * (0.034 * Math.pow(bump(w), 0.8) * (0.50 + 0.50 * Math.sin(Math.PI * Math.min(1, v * 0.92 + 0.08))) * Math.sqrt(end) + 0.006 * Math.cos(w * 9) * (1 - smooth(0, 0.55, v))); return [x, y, z, ...cloth(x, y)]; };
          const tail = (k, side) => (u, v) => { const w = 2 * u - 1, H = 0.030 + 0.040 * v, cx = k * (0.012 + 0.108 * v), x = cx + w * H * 0.96, y = -0.020 - 0.205 * v + k * w * H * 0.34 - 0.034 * smooth(0.55, 1, v) * Math.abs(w) + 0.017 * smooth(0.55, 1, v), z = 0.006 + lay(x) + 0.010 * Math.sin(v * 4.4 + (k > 0 ? 0.5 : 1.4)) + side * 0.0085 * Math.sqrt(Math.max(0, 1 - w ** 6)) * Math.sqrt(Math.max(0, 1 - v ** 8)); return [x, y, z, ...cloth(x, y)]; }; // 끝을 제비꼬리로 자른 꼬리
          const two = (f, nu, nv, back) => [-1, 1].flatMap((k) => [T.sheet(nu, nv, f(k, 1), back(k)), T.sheet(nu, nv, f(k, -1), !back(k))]), loops = T.join(...two(loop, 8, 12, (k) => k > 0)), tails = T.join(...two(tail, 6, 8, () => true)), knot = T.sheet(12, 8, (u, v) => { const a = -u * TAU, b = (v - 0.5) * Math.PI, f = (t, p) => Math.sign(t) * Math.pow(Math.abs(t), p), x = f(Math.cos(a), 0.7) * f(Math.cos(b), 0.6) * 0.040, y = f(Math.sin(b), 0.7) * 0.046; return [x, y - 0.004, 0.036 + f(Math.sin(a), 0.8) * f(Math.cos(b), 0.6) * 0.036, ...cloth(x + 0.19, y - 0.02)]; });
          const set = (p, k, lean, at, ties) => { const Z = V.norm([0, lean, 1]), X = [1, 0, 0], Y = V.cross(Z, X); L.push({ ...T.put(p, V.mul(X, k[0]), V.mul(Y, k[1]), V.mul(Z, k[2]), at), gloss: 0.22, ties }); }, mid = [0, -0.30, 0.36]; // k 가로, 세로, 두께를 키우는 배수
          set(tails, [1.30, 0.98, 1.1], 0.17, [0, -0.292, 0.358], [mid, [-0.13, -0.49, 0.38], [0.13, -0.49, 0.38]]); set(loops, [1.32, 1.24, 1.2], 0.06, [0, -0.292, 0.362], [mid, [-0.22, -0.29, 0.30], [0.22, -0.29, 0.30]]); set(knot, [1.2, 1.2, 1.2], 0.06, [0, -0.292, 0.366], [mid]); }
        return L;
      },
      art: canvas((c) => {
        const g = c.createLinearGradient(0, 256, 0, 0); g.addColorStop(0, '#c9225a'); g.addColorStop(0.20, '#e5447a'); g.addColorStop(0.55, '#f682a6'); g.addColorStop(0.88, '#ffb9ce'); g.addColorStop(1, '#ffd3e0'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); // 꽃잎: 안쪽이 짙다
        c.lineCap = 'round'; for (const k of [-3, -2, -1, 0, 1, 2, 3]) { c.strokeStyle = `rgba(200,40,96,${0.34 - 0.05 * Math.abs(k)})`; c.lineWidth = 5 - Math.abs(k) * 0.8; c.beginPath(); c.moveTo(128 + k * 7, 244); c.quadraticCurveTo(128 + k * 20, 150, 128 + k * 31, 62 + 14 * Math.abs(k)); c.stroke(); } // 잎맥
        c.fillStyle = '#ffd84e'; c.fillRect(256, 0, 128, 128); c.fillStyle = '#d8336b'; c.fillRect(256, 128, 128, 128);
        c.fillStyle = '#f3d262'; c.fillRect(0, 256, 512, 256); let r = 5; const R = () => (r = (r * 16807) % 2147483647) / 2147483647, P = []; for (let i = 0; i < 900 && P.length < 46; i++) { const x = 14 + 484 * R(), y = 268 + 232 * R(); if (P.every((q) => (q[0] - x) ** 2 + (q[1] - y) ** 2 > 36 * 36)) P.push([x, y]); } // 표범 무늬
        for (const [x, y] of P) { const s = 9 + 4.5 * R(), a = R() * 6.28; c.save(); c.translate(x, y); c.rotate(a); c.scale(1, 0.80); c.fillStyle = '#b98a28'; c.beginPath(); c.arc(0, 0, s * 0.92, 0, 6.3); c.fill(); c.strokeStyle = '#26201a'; c.lineWidth = 6.5; for (const [p, q] of [[0.2, 1.7], [2.3, 3.9], [4.5, 5.8]]) { c.beginPath(); c.arc(0, 0, s, p, q); c.stroke(); } c.restore(); }
      }),
    };
    return { plush_hat_kitty: amulet, plush_gourd_bunny: axe, plush_floral_bunny: bloom };
  },
}],
};
