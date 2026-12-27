/* 어~흐가 쓰는 그림과 소리의 목록이에요.

   바꾸는 법
   1. 같은 이름으로 덮어쓰기: assets/images나 assets/sounds에 있는 파일을 새 파일로 바꾸면 끝이에요.
   2. 새 파일 넣기: 파일을 폴더에 넣고, 아래에 그 주소를 적어요. 소리는 여러 개를 적으면 돌아가며 나요.
      예) wax: ['assets/sounds/wax1.mp3', 'assets/sounds/wax2.mp3'],
   3. 빼기: 주소를 지우고 빈 칸([])으로 두면, 앱이 스스로 만든 소리가 나요.

   파일이 없거나 주소가 틀려도 앱은 멈추지 않아요. 그 그림과 소리만 빠져요. */
window.ASSETS = {
  images: {
    thumbs: 'assets/images/thumbs.webp', // 고르는 화면에 나오는 말랑이와 친구의 작은 그림을 한 장에 모은 것. 칸의 차례를 바꾸면 안 돼요
    clouds: 'assets/images/clouds.webp', // 타워 하늘의 구름과 온천의 김
    galaxy: 'assets/images/galaxy.webp', // 우리 은하 말랑이의 속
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
};
