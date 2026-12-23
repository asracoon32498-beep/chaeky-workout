// 채키득근 운동 라이브러리 (80+ 종목) & 추천 분할 루틴 템플릿
window.CHAEKY_DATA = {
  BODY_PARTS: ['전체', '가슴', '등', '하체', '어깨', '팔', '코어', '유산소'],

  EXERCISE_LIBRARY: [
    // === 가슴 (12) ===
    { name: '바벨 벤치프레스', part: '가슴', eq: '바벨', sets: 4, reps: 8, weightKg: 50, restSec: 120, tip: '견갑을 모으고 가슴을 편 상태에서 유두 라인으로 내리기' },
    { name: '인클라인 바벨 벤치프레스', part: '가슴', eq: '바벨', sets: 4, reps: 8, weightKg: 40, restSec: 120, tip: '벤치 각도 30~45도, 윗가슴 쪽으로 바벨 내리기' },
    { name: '덤벨 벤치프레스', part: '가슴', eq: '덤벨', sets: 4, reps: 10, weightKg: 16, restSec: 90, tip: '팔꿈치가 어깨보다 과도하게 올라가지 않게 45도 유지' },
    { name: '인클라인 덤벨 프레스', part: '가슴', eq: '덤벨', sets: 4, reps: 10, weightKg: 14, restSec: 90, tip: '이완 시 가슴 상부가 늘어나는 느낌에 집중' },
    { name: '체스트 프레스 머신', part: '가슴', eq: '머신', sets: 4, reps: 12, weightKg: 40, restSec: 90, tip: '손잡이가 가슴 중앙 높이에 오도록 의자 조절' },
    { name: '인클라인 체스트 프레스 머신', part: '가슴', eq: '머신', sets: 4, reps: 12, weightKg: 35, restSec: 90, tip: '윗가슴 힘으로 밀어내고 천천히 버티며 복귀' },
    { name: '펙덱 플라이 (버터플라이)', part: '가슴', eq: '머신', sets: 3, reps: 15, weightKg: 30, restSec: 60, tip: '팔꿈치를 살짝 굽힌 채 큰 원 그리듯 가슴 모으기' },
    { name: '케이블 크로스오버', part: '가슴', eq: '케이블', sets: 3, reps: 15, weightKg: 15, restSec: 60, tip: '상체를 살짝 숙이고 가슴 아래/중앙에서 손 모으기' },
    { name: '덤벨 플라이', part: '가슴', eq: '덤벨', sets: 3, reps: 12, weightKg: 10, restSec: 60, tip: '어깨에 무리 가지 않게 가슴 스트레칭 범위까지만 내리기' },
    { name: '딥스 (가슴 타겟)', part: '가슴', eq: '맨몸', sets: 3, reps: 10, weightKg: 0, restSec: 90, tip: '상체를 약간 앞으로 기울이고 팔꿈치를 살짝 벌려 내려가기' },
    { name: '푸시업', part: '가슴', eq: '맨몸', sets: 3, reps: 15, weightKg: 0, restSec: 60, tip: '코어에 힘 주고 머리부터 발끝까지 일직선 유지' },
    { name: '디클라인 체스트 프레스', part: '가슴', eq: '머신', sets: 3, reps: 12, weightKg: 40, restSec: 90, tip: '아랫가슴 라인을 타겟으로 강하게 밀어내기' },

    // === 등 (13) ===
    { name: '컨벤셔널 데드리프트', part: '등', eq: '바벨', sets: 3, reps: 5, weightKg: 80, restSec: 180, tip: '허리 중립 유지, 바벨을 정강이에 붙여서 수직으로 들어 올리기' },
    { name: '랫풀다운', part: '등', eq: '케이블', sets: 4, reps: 12, weightKg: 40, restSec: 90, tip: '어깨를 먼저 내리고 팔꿈치를 옆구리로 당기기' },
    { name: '와이드 그립 풀업 (턱걸이)', part: '등', eq: '맨몸', sets: 4, reps: 8, weightKg: 0, restSec: 120, tip: '가슴을 바에 붙인다는 느낌으로 광배근 수축' },
    { name: '어시스트 풀업', part: '등', eq: '머신', sets: 4, reps: 10, weightKg: 25, restSec: 90, tip: '반동 없이 견갑 하강부터 시작해 부드럽게 당기기' },
    { name: '바벨 로우 (펜들레이/벤트오버)', part: '등', eq: '바벨', sets: 4, reps: 10, weightKg: 45, restSec: 90, tip: '상체 45도 숙이고 아랫배(배꼽) 쪽으로 당기기' },
    { name: '시티드 케이블 로우', part: '등', eq: '케이블', sets: 4, reps: 12, weightKg: 40, restSec: 90, tip: '허리 세우고 날개뼈가 모이는 느낌으로 명치 쪽 당기기' },
    { name: '원암 덤벨 로우', part: '등', eq: '덤벨', sets: 4, reps: 12, weightKg: 18, restSec: 60, tip: '덤벨을 수직이 아닌 골반 쪽으로 호를 그리며 당기기' },
    { name: '티바 로우 (T-Bar Row)', part: '등', eq: '머신', sets: 4, reps: 10, weightKg: 35, restSec: 90, tip: '패드에 가슴을 대고 등 중앙 두께감에 집중' },
    { name: '하이 로우 머신', part: '등', eq: '머신', sets: 4, reps: 12, weightKg: 40, restSec: 90, tip: '위에서 아래로 광배근을 눌러주듯 당기기' },
    { name: '로우 로우 머신 (언더그립)', part: '등', eq: '머신', sets: 4, reps: 12, weightKg: 40, restSec: 90, tip: '하부 광배근을 타겟으로 팔꿈치를 뒤로 깊게 보내기' },
    { name: '암 풀다운 (스트레이트 암)', part: '등', eq: '케이블', sets: 3, reps: 15, weightKg: 20, restSec: 60, tip: '팔을 거의 편 상태로 광배근 힘만으로 허벅지까지 누르기' },
    { name: '백 익스텐션 (하이퍼익스텐션)', part: '등', eq: '맨몸', sets: 3, reps: 15, weightKg: 0, restSec: 60, tip: '허리를 과신전하지 말고 엉덩이·척추기립근 힘으로 올라오기' },
    { name: '페이스 풀', part: '등', eq: '케이블', sets: 3, reps: 15, weightKg: 15, restSec: 60, tip: '로프를 이마/귀 옆으로 당기며 후면삼각근과 승모근 자극' },

    // === 하체 (14) ===
    { name: '바벨 백 스쿼트', part: '하체', eq: '바벨', sets: 4, reps: 8, weightKg: 60, restSec: 150, tip: '복압을 채우고 무릎과 발끝 방향을 맞추며 앉기' },
    { name: '프론트 스쿼트', part: '하체', eq: '바벨', sets: 4, reps: 8, weightKg: 45, restSec: 120, tip: '팔꿈치를 높게 들어 상체를 세우고 대퇴사두 집중' },
    { name: '레그 프레스', part: '하체', eq: '머신', sets: 4, reps: 12, weightKg: 100, restSec: 120, tip: '엉덩이가 시트에서 뜨지 않는 범위까지 깊게 내리기' },
    { name: '핵 스쿼트', part: '하체', eq: '머신', sets: 4, reps: 10, weightKg: 60, restSec: 120, tip: '등과 허리를 패드에 완전히 밀착하고 무릎 잠금 주의' },
    { name: '루마니안 데드리프트', part: '하체', eq: '바벨', sets: 4, reps: 10, weightKg: 60, restSec: 120, tip: '무릎 살짝 굽힌 채 엉덩이를 뒤로 빼며 햄스트링 스트레칭' },
    { name: '덤벨 런지 / 워킹 런지', part: '하체', eq: '덤벨', sets: 3, reps: 12, weightKg: 10, restSec: 90, tip: '앞다리 뒤꿈치로 지면을 밀어 올리며 균형 잡기' },
    { name: '불가리안 스플릿 스쿼트', part: '하체', eq: '덤벨', sets: 3, reps: 10, weightKg: 10, restSec: 90, tip: '상체를 살짝 숙이면 둔근, 세우면 앞벅지 자극 증가' },
    { name: '고블릿 스쿼트', part: '하체', eq: '덤벨', sets: 3, reps: 12, weightKg: 16, restSec: 90, tip: '덤벨을 가슴 앞에 쥐고 깊게 앉아 코어와 하체 동시 강화' },
    { name: '레그 익스텐션', part: '하체', eq: '머신', sets: 4, reps: 15, weightKg: 35, restSec: 60, tip: '무릎 축과 머신 회전축을 맞추고 정점에서 1초 버티기' },
    { name: '라잉 레그 컬', part: '하체', eq: '머신', sets: 4, reps: 12, weightKg: 30, restSec: 60, tip: '골반이 패드에서 들리지 않게 고정하고 뒤꿈치 당기기' },
    { name: '시티드 레그 컬', part: '하체', eq: '머신', sets: 4, reps: 12, weightKg: 35, restSec: 60, tip: '허벅지 패드를 단단히 고정하고 햄스트링 수축 집중' },
    { name: '바벨 힙 쓰러스트', part: '하체', eq: '바벨', sets: 4, reps: 12, weightKg: 60, restSec: 90, tip: '정강이가 수직이 되는 발 위치에서 둔근으로 밀어 올리기' },
    { name: '스모 데드리프트', part: '하체', eq: '바벨', sets: 4, reps: 8, weightKg: 60, restSec: 120, tip: '발을 넓게 벌리고 발끝을 바깥쪽으로 둔 채 둔근·내전근 힘으로 당기기' },
    { name: '아웃싸이 (힙 어브덕션)', part: '하체', eq: '머신', sets: 4, reps: 15, weightKg: 35, restSec: 60, tip: '상체를 살짝 앞으로 숙이면 중둔근(옆엉덩이) 자극 극대화' },
    { name: '케이블 글루트 킥백', part: '하체', eq: '케이블', sets: 3, reps: 15, weightKg: 10, restSec: 60, tip: '허리가 꺾이지 않게 코어를 잡고 뒤꿈치를 뒤·대각선으로 차기' },
    { name: '이너 싸이 (힙 어덕션)', part: '하체', eq: '머신', sets: 3, reps: 15, weightKg: 35, restSec: 60, tip: '내전근 힘으로 천천히 모으고 반동 없이 벌리기' },
    { name: '스탠딩 카프 레이즈', part: '하체', eq: '머신', sets: 4, reps: 15, weightKg: 40, restSec: 45, tip: '발끝으로 최대 가동범위까지 올렸다 내리기' },

    // === 어깨 (11) ===
    { name: '오버헤드 프레스 (밀리터리 프레스)', part: '어깨', eq: '바벨', sets: 4, reps: 8, weightKg: 30, restSec: 120, tip: '엉덩이와 복부에 힘 주고 턱을 살짝 당겨 수직으로 밀기' },
    { name: '덤벨 숄더프레스', part: '어깨', eq: '덤벨', sets: 4, reps: 10, weightKg: 14, restSec: 90, tip: '팔꿈치가 손목 바로 아래에 오도록 유지하며 프레스' },
    { name: '숄더프레스 머신', part: '어깨', eq: '머신', sets: 4, reps: 12, weightKg: 30, restSec: 90, tip: '손잡이가 귀 높이에 오도록 의자 높이 맞추기' },
    { name: '아놀드 프레스', part: '어깨', eq: '덤벨', sets: 3, reps: 12, weightKg: 10, restSec: 90, tip: '올리면서 손바닥이 앞을 향하도록 부드럽게 회전' },
    { name: '덤벨 사이드 레터럴 레이즈', part: '어깨', eq: '덤벨', sets: 4, reps: 15, weightKg: 6, restSec: 60, tip: '승모근 개입을 줄이고 옆으로 멀리 던진다는 느낌으로 올리기' },
    { name: '케이블 사이드 레터럴 레이즈', part: '어깨', eq: '케이블', sets: 4, reps: 15, weightKg: 5, restSec: 60, tip: '지속적인 텐션 유지, 어깨 높이까지만 들어 올리기' },
    { name: '머신 레터럴 레이즈', part: '어깨', eq: '머신', sets: 4, reps: 15, weightKg: 20, restSec: 60, tip: '팔꿈치 패드를 밀어 올리며 측면 삼각근 고립' },
    { name: '프론트 레이즈', part: '어깨', eq: '덤벨', sets: 3, reps: 12, weightKg: 7, restSec: 60, tip: '반동 없이 눈높이까지만 들어 전면 삼각근 자극' },
    { name: '벤트오버 레터럴 레이즈', part: '어깨', eq: '덤벨', sets: 4, reps: 15, weightKg: 5, restSec: 60, tip: '상체를 숙이고 새끼손가락 쪽을 천장으로 들어 후면 자극' },
    { name: '리버스 펙덱 플라이', part: '어깨', eq: '머신', sets: 4, reps: 15, weightKg: 25, restSec: 60, tip: '날개뼈를 과하게 모으지 말고 어깨 뒤쪽 힘으로 벌리기' },
    { name: '업라이트 로우', part: '어깨', eq: '바벨', sets: 3, reps: 12, weightKg: 20, restSec: 60, tip: '어깨 통증이 없는 쇄골 높이까지만 팔꿈치 올리기' },

    // === 팔 (10) ===
    { name: '바벨 컬 (이지바 컬)', part: '팔', eq: '바벨', sets: 4, reps: 12, weightKg: 20, restSec: 60, tip: '팔꿈치를 옆구리에 고정하고 이두근 힘으로만 감아 올리기' },
    { name: '덤벨 컬', part: '팔', eq: '덤벨', sets: 4, reps: 12, weightKg: 10, restSec: 60, tip: '손목을 꺾지 말고 천천히 내리며 이완 집중' },
    { name: '해머 컬', part: '팔', eq: '덤벨', sets: 3, reps: 12, weightKg: 10, restSec: 60, tip: '엄지가 위를 향하게 잡고 상완근·전완근 함께 자극' },
    { name: '인클라인 덤벨 컬', part: '팔', eq: '덤벨', sets: 3, reps: 12, weightKg: 8, restSec: 60, tip: '벤치에 기대어 팔이 뒤로 빠진 상태에서 이두 스트레칭' },
    { name: '프리처 컬 (머신/바벨)', part: '팔', eq: '머신', sets: 3, reps: 12, weightKg: 20, restSec: 60, tip: '겨드랑이를 패드에 밀착해 반동 원천 차단' },
    { name: '케이블 바이셉 컬', part: '팔', eq: '케이블', sets: 3, reps: 15, weightKg: 15, restSec: 60, tip: '최하단에서도 긴장이 풀리지 않게 유지' },
    { name: '트라이셉스 케이블 푸시다운', part: '팔', eq: '케이블', sets: 4, reps: 12, weightKg: 20, restSec: 60, tip: '팔꿈치 고정 후 손바닥이 아래를 보도록 끝까지 펴기' },
    { name: '로프 오버헤드 트라이셉스 익스텐션', part: '팔', eq: '케이블', sets: 4, reps: 12, weightKg: 15, restSec: 60, tip: '머리 뒤에서 삼두근이 충분히 늘어나는 걸 느끼며 펴기' },
    { name: '라잉 트라이셉스 익스텐션 (스컬크러셔)', part: '팔', eq: '바벨', sets: 3, reps: 12, weightKg: 20, restSec: 90, tip: '팔꿈치가 벌어지지 않게 모으며 이마 뒤로 내리기' },
    { name: '원암 덤벨 오버헤드 익스텐션', part: '팔', eq: '덤벨', sets: 3, reps: 12, weightKg: 8, restSec: 60, tip: '허리가 꺾이지 않게 코어 힘 주고 수직으로 밀어 올리기' },

    // === 코어 (8) ===
    { name: '플랭크', part: '코어', eq: '맨몸', sets: 3, reps: 60, weightKg: 0, restSec: 60, tip: '횟수 칸을 초(60초)로 활용! 엉덩이가 처지지 않게 복부 긴장' },
    { name: '행잉 레그 레이즈', part: '코어', eq: '맨몸', sets: 4, reps: 12, weightKg: 0, restSec: 60, tip: '다리 반동 대신 골반을 말아 올린다는 느낌으로 하복부 수축' },
    { name: '케이블 크런치', part: '코어', eq: '케이블', sets: 4, reps: 15, weightKg: 25, restSec: 60, tip: '엉덩이를 고정하고 척추를 둥글게 말아 복근 수축' },
    { name: '리버스 크런치', part: '코어', eq: '맨몸', sets: 3, reps: 15, weightKg: 0, restSec: 45, tip: '허리가 바닥에서 뜨지 않게 조절하며 무릎을 가슴 쪽으로' },
    { name: '러시안 트위스트', part: '코어', eq: '맨몸', sets: 3, reps: 20, weightKg: 5, restSec: 45, tip: '상체를 살짝 뒤로 젖히고 복사근 힘으로 좌우 회전' },
    { name: 'Ab 롤아웃 (복근 휠)', part: '코어', eq: '맨몸', sets: 3, reps: 10, weightKg: 0, restSec: 60, tip: '허리가 꺾이기 직전까지만 앞으로 뻗고 복근으로 당기기' },
    { name: '사이드 플랭크', part: '코어', eq: '맨몸', sets: 3, reps: 40, weightKg: 0, restSec: 45, tip: '옆구리가 처지지 않게 골반을 천장 쪽으로 들어 올리기' },
    { name: '캡틴스 체어 레그 레이즈', part: '코어', eq: '머신', sets: 3, reps: 15, weightKg: 0, restSec: 60, tip: '등 패드에 기대어 무릎 또는 편 다리를 천천히 올리기' },

    // === 유산소 (6) ===
    { name: '인클라인 트레드밀 걷기', part: '유산소', eq: '유산소', sets: 1, reps: 30, weightKg: 0, restSec: 60, tip: '횟수 칸을 분(30분)으로 활용! 경사도 8~12, 속도 4.5~5.5km/h' },
    { name: '천국의 계단 (스텝밀)', part: '유산소', eq: '유산소', sets: 1, reps: 20, weightKg: 0, restSec: 60, tip: '손잡이에 기대지 말고 발바닥 전체로 계단 밟고 올라가기' },
    { name: '실내 사이클 (인터벌)', part: '유산소', eq: '유산소', sets: 1, reps: 25, weightKg: 0, restSec: 60, tip: '안장 높이를 골반 높이에 맞추고 일정한 케이던스 유지' },
    { name: '로잉 머신', part: '유산소', eq: '유산소', sets: 1, reps: 15, weightKg: 0, restSec: 60, tip: '다리로 밀고 → 상체 젖히고 → 팔로 당기는 순서 기억하기' },
    { name: '일립티컬 트레이너', part: '유산소', eq: '유산소', sets: 1, reps: 25, weightKg: 0, restSec: 60, tip: '관절 부담 없이 전신 유산소, 뒤꿈치 들리지 않게 밟기' },
    { name: '러닝 (트레드밀)', part: '유산소', eq: '유산소', sets: 1, reps: 20, weightKg: 0, restSec: 60, tip: '호흡 리듬을 유지하며 무리 없는 페이스로 달리기' }
  ],

  ROUTINE_TEMPLATES: [
    {
      id: 'fullbody_3',
      title: '🌱 주 3회 무분할 (입문 추천)',
      desc: '월·수·금 전신을 골고루! 초보자나 주 3일 운동에 딱 맞아요.',
      days: {
        mon: [
          { name: '바벨 백 스쿼트', sets: 4, reps: 8, weightKg: 50, restSec: 120 },
          { name: '바벨 벤치프레스', sets: 4, reps: 10, weightKg: 40, restSec: 90 },
          { name: '랫풀다운', sets: 4, reps: 12, weightKg: 35, restSec: 90 },
          { name: '덤벨 숄더프레스', sets: 3, reps: 10, weightKg: 12, restSec: 90 },
          { name: '플랭크', sets: 3, reps: 60, weightKg: 0, restSec: 60 }
        ],
        wed: [
          { name: '루마니안 데드리프트', sets: 4, reps: 10, weightKg: 50, restSec: 120 },
          { name: '인클라인 덤벨 프레스', sets: 4, reps: 10, weightKg: 14, restSec: 90 },
          { name: '시티드 케이블 로우', sets: 4, reps: 12, weightKg: 35, restSec: 90 },
          { name: '덤벨 사이드 레터럴 레이즈', sets: 4, reps: 15, weightKg: 6, restSec: 60 },
          { name: '케이블 크런치', sets: 3, reps: 15, weightKg: 25, restSec: 60 }
        ],
        fri: [
          { name: '레그 프레스', sets: 4, reps: 12, weightKg: 90, restSec: 120 },
          { name: '체스트 프레스 머신', sets: 4, reps: 12, weightKg: 35, restSec: 90 },
          { name: '원암 덤벨 로우', sets: 4, reps: 12, weightKg: 16, restSec: 60 },
          { name: '바벨 컬 (이지바 컬)', sets: 3, reps: 12, weightKg: 20, restSec: 60 },
          { name: '트라이셉스 케이블 푸시다운', sets: 3, reps: 12, weightKg: 20, restSec: 60 }
        ]
      }
    },
    {
      id: 'upper_lower_4',
      title: '⚖️ 주 4회 상·하체 2분할',
      desc: '월·목 상체 / 화·금 하체로 주당 2회씩 자극하는 밸런스 루틴!',
      days: {
        mon: [
          { name: '바벨 벤치프레스', sets: 4, reps: 8, weightKg: 50, restSec: 120 },
          { name: '바벨 로우 (펜들레이/벤트오버)', sets: 4, reps: 10, weightKg: 45, restSec: 90 },
          { name: '덤벨 숄더프레스', sets: 4, reps: 10, weightKg: 14, restSec: 90 },
          { name: '랫풀다운', sets: 3, reps: 12, weightKg: 40, restSec: 90 },
          { name: '덤벨 사이드 레터럴 레이즈', sets: 4, reps: 15, weightKg: 6, restSec: 60 }
        ],
        tue: [
          { name: '바벨 백 스쿼트', sets: 4, reps: 8, weightKg: 60, restSec: 150 },
          { name: '루마니안 데드리프트', sets: 4, reps: 10, weightKg: 60, restSec: 120 },
          { name: '레그 프레스', sets: 4, reps: 12, weightKg: 100, restSec: 90 },
          { name: '라잉 레그 컬', sets: 3, reps: 12, weightKg: 30, restSec: 60 },
          { name: '행잉 레그 레이즈', sets: 3, reps: 12, weightKg: 0, restSec: 60 }
        ],
        thu: [
          { name: '인클라인 덤벨 프레스', sets: 4, reps: 10, weightKg: 16, restSec: 90 },
          { name: '시티드 케이블 로우', sets: 4, reps: 12, weightKg: 40, restSec: 90 },
          { name: '펙덱 플라이 (버터플라이)', sets: 3, reps: 15, weightKg: 30, restSec: 60 },
          { name: '바벨 컬 (이지바 컬)', sets: 3, reps: 12, weightKg: 20, restSec: 60 },
          { name: '로프 오버헤드 트라이셉스 익스텐션', sets: 3, reps: 12, weightKg: 15, restSec: 60 }
        ],
        fri: [
          { name: '레그 프레스', sets: 4, reps: 12, weightKg: 100, restSec: 120 },
          { name: '불가리안 스플릿 스쿼트', sets: 3, reps: 10, weightKg: 10, restSec: 90 },
          { name: '레그 익스텐션', sets: 4, reps: 15, weightKg: 35, restSec: 60 },
          { name: '시티드 레그 컬', sets: 4, reps: 12, weightKg: 35, restSec: 60 },
          { name: '스탠딩 카프 레이즈', sets: 4, reps: 15, weightKg: 40, restSec: 45 }
        ]
      }
    },
    {
      id: 'ppl_3',
      title: '🔥 밀기·당기기·하체 (3분할)',
      desc: '월(가슴·어깨·삼두) / 수(등·이두) / 금(하체·코어) 정석 3분할!',
      days: {
        mon: [
          { name: '바벨 벤치프레스', sets: 4, reps: 8, weightKg: 50, restSec: 120 },
          { name: '인클라인 덤벨 프레스', sets: 4, reps: 10, weightKg: 16, restSec: 90 },
          { name: '덤벨 숄더프레스', sets: 4, reps: 10, weightKg: 14, restSec: 90 },
          { name: '덤벨 사이드 레터럴 레이즈', sets: 4, reps: 15, weightKg: 6, restSec: 60 },
          { name: '트라이셉스 케이블 푸시다운', sets: 3, reps: 12, weightKg: 20, restSec: 60 }
        ],
        wed: [
          { name: '컨벤셔널 데드리프트', sets: 3, reps: 5, weightKg: 80, restSec: 180 },
          { name: '랫풀다운', sets: 4, reps: 12, weightKg: 40, restSec: 90 },
          { name: '시티드 케이블 로우', sets: 4, reps: 12, weightKg: 40, restSec: 90 },
          { name: '페이스 풀', sets: 3, reps: 15, weightKg: 15, restSec: 60 },
          { name: '덤벨 컬', sets: 4, reps: 12, weightKg: 10, restSec: 60 }
        ],
        fri: [
          { name: '바벨 백 스쿼트', sets: 4, reps: 8, weightKg: 60, restSec: 150 },
          { name: '레그 프레스', sets: 4, reps: 12, weightKg: 100, restSec: 120 },
          { name: '레그 익스텐션', sets: 3, reps: 15, weightKg: 35, restSec: 60 },
          { name: '라잉 레그 컬', sets: 3, reps: 12, weightKg: 30, restSec: 60 },
          { name: '케이블 크런치', sets: 4, reps: 15, weightKg: 25, restSec: 60 }
        ]
      }
    },
    {
      id: 'glute_focus_3',
      title: '🍑 주 3회 여성 힙·하체 집중 + 상체 라인',
      desc: '월(힙·둔근 집중) / 수(등·어깨·복근) / 금(하체 탄력·힙업) 구성!',
      days: {
        mon: [
          { name: '바벨 힙 쓰러스트', sets: 4, reps: 12, weightKg: 50, restSec: 90 },
          { name: '불가리안 스플릿 스쿼트', sets: 3, reps: 12, weightKg: 8, restSec: 90 },
          { name: '루마니안 데드리프트', sets: 4, reps: 10, weightKg: 40, restSec: 90 },
          { name: '아웃싸이 (힙 어브덕션)', sets: 4, reps: 15, weightKg: 35, restSec: 60 },
          { name: '케이블 글루트 킥백', sets: 3, reps: 15, weightKg: 10, restSec: 60 }
        ],
        wed: [
          { name: '랫풀다운', sets: 4, reps: 12, weightKg: 30, restSec: 90 },
          { name: '시티드 케이블 로우', sets: 4, reps: 12, weightKg: 30, restSec: 90 },
          { name: '덤벨 사이드 레터럴 레이즈', sets: 4, reps: 15, weightKg: 4, restSec: 60 },
          { name: '페이스 풀', sets: 3, reps: 15, weightKg: 12, restSec: 60 },
          { name: '플랭크', sets: 3, reps: 60, weightKg: 0, restSec: 60 }
        ],
        fri: [
          { name: '고블릿 스쿼트', sets: 4, reps: 12, weightKg: 14, restSec: 90 },
          { name: '스모 데드리프트', sets: 4, reps: 10, weightKg: 45, restSec: 120 },
          { name: '레그 프레스', sets: 4, reps: 12, weightKg: 80, restSec: 90 },
          { name: '라잉 레그 컬', sets: 3, reps: 12, weightKg: 25, restSec: 60 },
          { name: '이너 싸이 (힙 어덕션)', sets: 3, reps: 15, weightKg: 30, restSec: 60 }
        ]
      }
    },
    {
      id: 'glute_lower_4',
      title: '🍑 주 4회 힙업·하체 2회 + 상체 2회',
      desc: '월(둔근 볼륨) / 화(등·가슴) / 목(하체 전체) / 금(직각어깨·코어) 4분할!',
      days: {
        mon: [
          { name: '바벨 힙 쓰러스트', sets: 4, reps: 12, weightKg: 55, restSec: 90 },
          { name: '스모 데드리프트', sets: 4, reps: 8, weightKg: 50, restSec: 120 },
          { name: '불가리안 스플릿 스쿼트', sets: 3, reps: 12, weightKg: 8, restSec: 90 },
          { name: '아웃싸이 (힙 어브덕션)', sets: 4, reps: 15, weightKg: 35, restSec: 60 },
          { name: '케이블 글루트 킥백', sets: 3, reps: 15, weightKg: 10, restSec: 60 }
        ],
        tue: [
          { name: '랫풀다운', sets: 4, reps: 12, weightKg: 30, restSec: 90 },
          { name: '시티드 케이블 로우', sets: 4, reps: 12, weightKg: 30, restSec: 90 },
          { name: '체스트 프레스 머신', sets: 3, reps: 12, weightKg: 25, restSec: 90 },
          { name: '암 풀다운 (스트레이트 암)', sets: 3, reps: 15, weightKg: 15, restSec: 60 },
          { name: '행잉 레그 레이즈', sets: 3, reps: 12, weightKg: 0, restSec: 60 }
        ],
        thu: [
          { name: '레그 프레스', sets: 4, reps: 12, weightKg: 85, restSec: 90 },
          { name: '루마니안 데드리프트', sets: 4, reps: 10, weightKg: 45, restSec: 90 },
          { name: '레그 익스텐션', sets: 4, reps: 15, weightKg: 30, restSec: 60 },
          { name: '시티드 레그 컬', sets: 4, reps: 12, weightKg: 30, restSec: 60 },
          { name: '이너 싸이 (힙 어덕션)', sets: 3, reps: 15, weightKg: 30, restSec: 60 }
        ],
        fri: [
          { name: '덤벨 숄더프레스', sets: 4, reps: 12, weightKg: 8, restSec: 90 },
          { name: '덤벨 사이드 레터럴 레이즈', sets: 4, reps: 15, weightKg: 4, restSec: 60 },
          { name: '리버스 펙덱 플라이', sets: 4, reps: 15, weightKg: 20, restSec: 60 },
          { name: '트라이셉스 케이블 푸시다운', sets: 3, reps: 12, weightKg: 15, restSec: 60 },
          { name: '케이블 크런치', sets: 4, reps: 15, weightKg: 20, restSec: 60 }
        ]
      }
    }
  ]
};
