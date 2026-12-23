// Seed user accounts
const defaultUsers = [
    { username: "test", password: "1234", name: "김선생", email: "test@blink.kr", status: "APPROVED", job: "전문 심리상담사", certs: ["한국상담학회 전문상담사"] },
    { username: "director", password: "1234", name: "박센터장", email: "director@blink.kr", status: "APPROVED", job: "상담센터 센터장/운영자", certs: ["한국상담심리학회 상담심리사 1급"] },
    { username: "clinical", password: "1234", name: "이임상", email: "clinical@blink.kr", status: "APPROVED", job: "임상심리사", certs: ["임상심리사/정신건강임상심리사"] },
    { username: "trainee", password: "1234", name: "최수련", email: "trainee@blink.kr", status: "APPROVED", job: "수련생/대학원생", certs: ["청소년상담사"] }
];

// Generator for 45 Virtual Expert Profiles across 5 pages
function generateVirtualExperts() {
    const familyNames = ["김", "박", "이", "최", "정", "강", "조", "윤", "장", "임", "한", "오", "서", "신", "권", "황", "안", "송", "류", "홍", "전", "고", "문", "양", "손"];
    const givenLastNames = ["재", "영", "훈", "진", "우", "현", "연", "은", "아", "희", "성", "경", "민", "수", "주", "혁", "원", "하", "림", "호", "준"];
    
    const jobs = [
        "전문 심리상담사 1급",
        "임상심리사 1급 / EAP 코치",
        "정신건강임상심리사 1급",
        "상담심리사 2급",
        "수퍼바이저 / 자문위원",
        "미술·매체치료 전문가",
        "청소년상담사 1급",
        "EAP 전문 상담사",
        "부부 및 가족치료사",
        "독서·매체 심리치료 전문가"
    ];

    const topics = [
        { cat: "부모교육/아동청소년", text: "부모교육 / 아동청소년 특강" },
        { cat: "기업EAP/조직소통", text: "기업 EAP / 임직원 힐링 코칭" },
        { cat: "위기개입/트라우마", text: "위기개입 / 재난 트라우마 파견" },
        { cat: "심리검사해설", text: "TCI / MBTI 심리검사 집단해설" },
        { cat: "슈퍼비전/사례자문", text: "사례 자문위원 / 수퍼비전 제공" }
    ];

    // 다양화된 활동 가능 지역 세부 목록
    const regions = [
        { cat: "광주광역시", text: "광주광역시 전체 (서구·남구·북구·광산구·동구)" },
        { cat: "광주광역시", text: "광주 서구·남구 및 화순 인근 지역" },
        { cat: "광주광역시", text: "광주 북구·광산구 및 장성 인근 지역" },
        { cat: "전남 서부권", text: "전남 서부권 (목포·나주·무안·영암·함평 등)" },
        { cat: "전남 서부권", text: "전남 나주시·무안군 및 신안·해남권" },
        { cat: "전남 서부권", text: "전남 목포시·영암군 및 강진·완도권" },
        { cat: "전남 동부권", text: "전남 동부권 (순천·여수·광양·구례·고흥 등)" },
        { cat: "전남 동부권", text: "전남 순천시·광양시 및 곡성·보성권" },
        { cat: "전남 동부권", text: "전남 여수시·순천시 전역" }
    ];

    const bios = [
        "15년간 아동청소년 상담 및 자아존중감 향상 집단 프로그램을 진행해 왔습니다.",
        "공공기관 및 기업 임직원 번아웃 예방 힐링 워크숍과 조직 코칭 전문가입니다.",
        "재난 및 현장 위기 사건 응급 심리 지원과 트라우마 개입 전문 상담사입니다.",
        "TCI, MBTI 및 HTP 검사를 활용한 소통 워크숍 및 1:1 심층 해설 진행.",
        "초심 상담사 및 기관 전담자를 위한 1:1 수퍼비전과 사례 자문을 제공합니다."
    ];

    const experts = [];
    for (let i = 0; i < 45; i++) {
        const f = familyNames[i % familyNames.length];
        const l = givenLastNames[i % givenLastNames.length];
        const maskedName = `${f}O${l}`;
        const topicObj = topics[i % topics.length];
        const regionObj = regions[i % regions.length];

        experts.push({
            id: `exp-${i + 1}`,
            name: maskedName,
            job: jobs[i % jobs.length],
            topicCategory: topicObj.cat,
            topicText: topicObj.text,
            regionCategory: regionObj.cat,
            regionText: regionObj.text,
            bio: bios[i % bios.length]
        });
    }
    const extraRegions = [
        ['광주광역시','광주 동구·남구 및 화순 인근'],['광주광역시','광주 서구·광산구'],['광주광역시','광주 북구·동구 및 담양 인근'],
        ['전남 서부권','목포·무안·신안'],['전남 서부권','나주·함평·영광'],['전남 서부권','영암·해남·진도·완도'],['전남 서부권','강진·장흥 및 인근 지역'],
        ['전남 동부권','순천·광양·구례'],['전남 동부권','여수·고흥·보성'],['전남 동부권','곡성·순천 및 인근 지역']
    ];
    const profiles = [
        [['청소년상담사 1급 / 부모교육 강사','아동청소년 정서 표현과 부모·자녀 소통을 주제로 집단 활동을 구성합니다.'],['상담심리사 2급 / 놀이상담 분야','놀이와 감정카드를 활용한 학교 적응 프로그램을 구성합니다.'],['전문상담사 1급 / 가족상담 분야','가족 의사소통과 양육 스트레스 교육에 중점을 둡니다.'],['청소년상담사 2급 / 미술상담 분야','자기 이해와 자아존중감을 주제로 미술 활동을 구성합니다.'],['임상심리사 2급 / 아동청소년 상담','학교 연계 정서 지원과 마음건강 교육에 중점을 둡니다.']],
        [['전문상담사 1급 / EAP 상담 분야','직무 스트레스와 회복탄력성 교육을 구성합니다.'],['상담심리사 2급 / 조직 코칭 분야','팀 의사소통과 갈등 조율 워크숍을 구성합니다.'],['직업상담사 1급 / 진로 코칭 분야','경력 전환과 진로 탐색을 주제로 강연을 구성합니다.'],['임상심리사 1급 / 직장인 마음건강','번아웃 예방과 자기돌봄 집단 프로그램을 구성합니다.'],['전문 코칭 분야 / 기업교육 강사','목표 설정과 조직 소통 실습 프로그램을 구성합니다.']],
        [['정신건강임상심리사 1급 / 위기상담 분야','심리적 안정화와 연계 지원을 주제로 교육을 구성합니다.'],['상담심리사 1급 / 트라우마 상담 분야','트라우마에 민감한 상담 환경과 회복 지원을 중심으로 활동합니다.'],['정신건강사회복지사 1급 / 지역사회 지원','지역사회 정신건강 자원과 위기 대응 협력에 중점을 둡니다.'],['청소년상담사 1급 / 학교 위기 지원','학교 위기 지원 및 보호자·교사 협력 교육을 구성합니다.'],['임상심리사 2급 / 심리적 응급지원 분야','스트레스 반응과 초기 심리 지원 교육을 구성합니다.']],
        [['임상심리사 1급 / 심리평가 분야','심리검사 결과 이해와 상담 목표 설정을 주제로 활동합니다.'],['상담심리사 1급 / TCI 활용 분야','기질과 성격을 활용한 자기 이해 프로그램을 구성합니다.'],['임상심리사 2급 / 심리검사 해석 분야','심리평가와 검사 결과 이해를 돕는 교육을 구성합니다.'],['전문상담사 2급 / MBTI 활용 교육','성격 유형을 활용한 팀 소통 워크숍을 구성합니다.'],['청소년상담사 2급 / 진로검사 분야','청소년 흥미와 진로 탐색 집단 활동을 구성합니다.']],
        [['상담심리사 1급 / 사례개념화 분야','상담 목표와 개입 과정 구조화 사례 토론을 구성합니다.'],['전문상담사 1급 / 수퍼비전 분야','상담 기록과 사례회의 준비를 중심으로 활동합니다.'],['정신건강임상심리사 1급 / 임상 자문','심리평가와 임상 사례 협력 자문을 구성합니다.'],['상담심리사 1급 / 가족상담 사례자문','가족관계와 상담 윤리 사례 토론을 구성합니다.'],['청소년상담사 1급 / 기관 사례회의','학교 및 청소년 기관 사례회의를 주제로 활동합니다.']]
    ];
    const surnames = [...familyNames,'배','백','남','유','노','하','심','진','차','채','민','성','변','엄','천','방','공','탁','구','허'];
    const endings = [...givenLastNames,'서','율','빈','나','린','윤','솔','결','담','별','찬','혜','정','선','효'];
    const used = new Set(experts.map(e => e.name));
    const pool = [...new Set(surnames.flatMap(f => endings.map(l => f+'O'+l)))].filter(n => !used.has(n));
    let seed = 20261201;
    for(let i=pool.length-1;i>0;i--){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const k=seed%(i+1); [pool[i],pool[k]]=[pool[k],pool[i]];
    }
    const cats=['광주광역시','전남 서부권','전남 동부권'];
    for(let i=0;i<105;i++){
        const t=i%5, regionCategory=cats[Math.floor(i/5)%3];
        const choices=extraRegions.filter(r=>r[0]===regionCategory);
        const region=choices[(Math.floor(i/15)+t)%choices.length];
        const [job,bio]=profiles[t][(Math.floor(i/5)+t)%5];
        experts.push({id:'exp-'+(46+i),name:pool[i],job,topicCategory:topics[t].cat,topicText:topics[t].text,regionCategory,regionText:region[1],bio});
    }
    // User-supplied counselor profile; last card of the first unfiltered page.
    experts.splice(8, 0, {
        id: 'exp-member-kim-osu-20261202',
        name: '김O수',
        job: '전문 심리상담사 1급',
        topicCategory: '심리검사해설',
        topicText: 'TCI / MBTI 심리검사 집단해설',
        regionCategory: '광주광역시',
        regionCategories: ['광주광역시', '서울'],
        regionText: '광주광역시 전체 (서구·남구·북구·광산구·동구), 서울',
        bio: ''
    });
    return experts;
}

function filterExperts(experts, filters) {
    const normalize = value => String(value ?? '').toLowerCase().replace(/\s+/g, '');
    const keyword = normalize(filters.keyword);
    return experts.filter(exp => {
        const matchTopic = filters.topic === 'ALL' || exp.topicCategory === filters.topic;
        const matchRegion = filters.region === 'ALL' || exp.regionCategory === filters.region || (exp.regionCategories || []).includes(filters.region);
        const matchSearch = !keyword || [exp.name, exp.job, exp.topicText, exp.topicCategory, exp.regionText, exp.bio].some(value => normalize(value).includes(keyword));
        return matchTopic && matchRegion && matchSearch;
    });
}

function calculateDDay() {
    const now = new Date();
    const deadline = new Date("2026-11-04T23:59:59");
    const diffTime = deadline - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
        return { text: "마감완료", isClosed: true };
    } else if (diffDays === 0) {
        return { text: "마감 D-Day (오늘 마감)", isClosed: false };
    } else {
        return { text: `마감 D-${diffDays} (~11.04)`, isClosed: false };
    }
}

function generateRequestsDataset() {
    const ddayStatus = calculateDDay();

    // 1페이지 최상단 고정 공고 (페이지투어)
    const featuredPost = {
        id: 'req-featured-book-traveler',
        category: '축제·행사 마음부스',
        title: '체험형 팝업스토어 \'페이지투어\' 진행 및 북트레블러 모집',
        org: '페이지투어 (Page Tour)',
        dateTime: '2026.11.07 (토) 14:00 ~ 19:30',
        target: '팝업스토어 방문객 및 책·여행 관심 참여자',
        fee: '상의 후 결정',
        qual: '심리상담사 / 전문 코치 / 매체치료 및 독서치료 전문가',
        body: `【공고 상세 내용】\n페이지투어에서 주관하는 체험형 팝업스토어 '페이지투어'에서 활약해주실 북트레블러 전문가를 모집합니다.\n\n- 행사명: 체험형 팝업스토어 '페이지투어'\n- 핵심 키워드: 책, 여행, 마음쉼, 라이프 코칭\n- 일시: 2026년 11월 7일(토) 14:00 ~ 19:30\n- 주요 역할: 방문객 대상 '책과 여행' 매개 숏상담, 정서 케어 부스 운영 및 라이프 코칭\n- 모집 마감일: 2026년 11월 4일(수)까지\n\n관심 있으신 상담사 및 코치 선생님들의 많은 신청 부탁드립니다.`,
        status: ddayStatus.isClosed ? '모집완료' : '모집중',
        date: '2026.10.28',
        isFeatured: true,
        ddayText: ddayStatus.text
    };

    const requests = [featuredPost];

    // 10페이지 구성을 위한 다양한 기관 및 주제 데이터베이스 (총 90개 추가 -> 91개 -> 10페이지)
    const categories = [
        "마음 특강·강연", "힐링 워크숍·체험", "소그룹·집단상담",
        "1:1 개인상담 파견", "축제·행사 마음부스", "사례 자문·슈퍼비전", "긴급 위기 지원"
    ];

    const orgTemplates = [
        "(사)마음이음 청소년지원협회", "사단법인 마음숲 정신건강나눔회", "나눔과쉼 다문화가족지원회",
        "(사)빛고을 마음돌봄협회", "순천 푸른숲 청소년문화나눔회", "(사)바다소리 지역복지나눔회",
        "여수 햇살 건강증진협의회", "(사)청년마음쉼표 학생지원회", "(사)아름다운동행 인권나눔회",
        "(사)마음건강 교육나눔협회", "(사)새싹돋움 육아나눔회", "광양 하늘빛 가족사랑회",
        "(사)푸른청년 대학생멘토링협회", "(사)마음온 직장인힐링협회", "(사)청년도약 창업나눔협회"
    ];

    const titleTemplates = [
        "청소년 마음건강 및 자아존중감 향상 특강 강사 모심",
        "지자체 청년층 대상 번아웃 예방 힐링 워크숍 진행 전문가 섭외",
        "다문화 가정 부모-자녀 정서 교감 집단상담 전문가 모집",
        "기업 임직원 스트레스 관리 및 감정조절 특강 강사 요청",
        "지역 사회복지관 독서 치료 및 마음케어 프로그램 진행자 모집",
        "초·중등 교원 대상 감정코칭 및 청소년 심리 이해 강연",
        "지역 청년 1:1 심리상담 파견 전문 상담사 모집",
        "공공기관 직원 마음건강 정기 상담 파견 전문가 위촉",
        "지역 문화 축제 '마음건강 힐링 부스' 상담 전문가 팀 모집",
        "아동·청소년 전문 수퍼바이저 및 사례 자문위원 모심",
        "위기 청소년 응급 심리 지원 및 긴급 개입 전문가 모집",
        "노인 복지관 우울 예방 및 자아통합감 미술치료 집단 모집",
        "취업 준비생 대상 TCI 심리검사 집단 해석 워크숍 섭외",
        "대학생 감정케어 및 또래상담자 멘토링 특강 수석강사 섭외",
        "가족관계 개선 및 소통 부모교육 전문강사 파견 요청"
    ];

    // 10월 31일부터 3월까지 최근 순서로 배치 (총 89개 생성)
    const totalCount = 89;
    const startDate = new Date(2026, 9, 31); // 10월 31일
    const endDate = new Date(2026, 2, 1);    // 3월 1일
    const timeRange = startDate.getTime() - endDate.getTime();

    for (let i = 0; i < totalCount; i++) {
        // 최근 날짜부터 서서히 과거 날짜로 배치
        const timeOffset = (i / totalCount) * timeRange + (Math.random() * 86400000 * 0.5);
        const itemDate = new Date(startDate.getTime() - timeOffset);
        const month = String(itemDate.getMonth() + 1).padStart(2, '0');
        const day = String(itemDate.getDate()).padStart(2, '0');
        const dateStr = `2026.${month}.${day}`;

        const cat = categories[i % categories.length];
        const org = orgTemplates[i % orgTemplates.length];
        const title = titleTemplates[i % titleTemplates.length];

        requests.push({
            id: `req-${i + 1}`,
            category: cat,
            title: title, // (숫자) 표기 제거
            org: org,
            dateTime: `2026.${month}.${Math.min(28, parseInt(day) + 2)} / 전남·광주 현장`,
            target: "관내 주민 및 대상자 30~50명",
            fee: "상의 후 결정",
            qual: "관련 분야 자격증 보유자 / 심리상담사 2급 이상",
            body: `본 프로그램은 ${org}에서 주관하는 전문 마음건강 사업의 일환입니다.\n선생님들의 많은 관심과 지원 부탁드립니다.`,
            status: i < 15 ? "모집중" : "모집완료",
            date: dateStr
        });
    }

    return requests;
}

function generatePostsDataset() {
    const posts = [];
    const familyNames = ["김", "박", "이", "최", "정", "강", "조", "윤", "장", "임", "한", "오", "서", "신", "권", "황", "안", "송", "류", "홍", "전", "고", "문", "양", "손"];
    
    const titles = [
        "비자발적으로 방문한 아동청소년 내담자 초기 라포 형성 노하우 공유해주실 분 계신가요?",
        "공공기관 연계 상담 시 개인정보 및 동의서 간소화 서식 양식 공유 가능할까요?",
        "TCI 검사 해석 시 프로파일 불일치 사례 다루는 수퍼비전 팁이 궁금합니다.",
        "성인 경계선 지능 의심 내담자 초기 평가 시 검사 도구 추천 부탁드립니다.",
        "프리랜서 상담사 종합소득세 신고 및 사업자 등록 관련 조언 부탁드립니다.",
        "트라우마 사건 경험 내담자 안정화 기법 적용 시 고려해야 할 점",
        "은둔형 외톨이 청년 상담 초기 개입 시 효과적인 대화 기법",
        "부부상담 중 갈등이 격화되는 상황에서 중재 노하우가 있으신가요?",
        "초심 상담사를 위한 수퍼비전 준비서 작성 양식 및 팁 공유",
        "지역 내 소모임 스터디 그룹(DSM-5-TR 사례 개념화) 모집합니다.",
        "학교현장 위기개입 시 교사와 학부모 간 소통 조율 노하우",
        "미술 매체 활용 시 라포 형성에 유용한 서식이나 워크북 추천",
        "사이버 상담 및 화상 상담 시 몰입도 유지 방안에 대하여",
        "내담자의 저항이 심할 때 상담자 본인의 번아웃 관리 방법",
        "다문화 가정 상담 시 언어 장벽 극복 및 매체 활용 사례"
    ];

    const bodies = [
        "부모님의 강요로 센터에 오게 된 중학교 2학년 내담자입니다.\n초기 2회기 동안 침묵으로 일관하거나 '모르겠어요'로만 응답하고 있는데, 매체 활용 전략이나 대화법 노하우가 궁금합니다.",
        "지자체 연계 사업으로 위탁 상담을 진행 중인데, 초기 수속 서류가 너무 복잡하여 간소화된 서식을 공유받고 싶습니다.",
        "TCI 기질 및 성격검사 시 자율성과 연대감이 극단적으로 낮게 나올 때 내담자 반응 다루기 수월한 팁이 있을까요?",
        "종합심리검사 실시 전 초기 면담 과정에서 경계선 지능 지표를 선별할 때 유용한 질문 구성이 궁금합니다.",
        "올해부터 개인 센터와 외부 기관 출강을 병행하게 되었는데 세무 관련 참고자료나 노하우가 필요합니다."
    ];

    // 100개 게시글 생성 -> 페이지당 10개씩 정확히 10페이지 구성
    const totalCount = 100;
    const startDate = new Date(2026, 9, 31); // 10월 31일
    const endDate = new Date(2026, 2, 1);    // 3월 1일
    const timeRange = startDate.getTime() - endDate.getTime();

    for (let i = 0; i < totalCount; i++) {
        // 최근 순서로 배치
        const timeOffset = (i / totalCount) * timeRange + (Math.random() * 86400000 * 0.3);
        const itemDate = new Date(startDate.getTime() - timeOffset);
        const month = String(itemDate.getMonth() + 1).padStart(2, '0');
        const day = String(itemDate.getDate()).padStart(2, '0');
        const dateStr = `2026.${month}.${day}`;

        const fn = familyNames[i % familyNames.length];
        const author = `${fn}**`;
        const category = i % 2 === 0 ? "현장고민" : "질의응답";
        const title = titles[i % titles.length];
        const body = bodies[i % bodies.length];

        posts.push({
            id: `post-${i + 1}`,
            category: category,
            title: title,
            body: body,
            author: author,
            date: dateStr
        });
    }
    return posts;
}

function santaRecruitmentStatus(now = Date.now()) {
    return now >= Date.parse('2026-12-04T00:00:00+09:00') ? '마감완료' : '모집중';
}

function seasonalRequests() {
    const santa = {
        id: 'req-santa-village-2026', category: '축제·행사', title: '산타빌리지 행사 산타 모집',
        org: '산타빌리지', date: '2026.12.01', dateTime: '2026.12.05 (토) 14:00~20:00 / 전남광주특별통합시 동구 동명동 블러디커스터드',
        target: '산타 역할로 행사에 함께할 참여 희망자', fee: '문의 시 협의', qual: '심리상담사 / 전문 코치 / 매체치료 및 독서치료 전문가 / 관련 분야 전문가 등',
        body: '🎄 SANTA VILLAGE OPEN!\n산타가 보낸 아주 특별한 초대장\n\n올겨울, 산타가 몰래 준비한 산타 마을.\n이번에는 여러분이 산타가 되어 방문객들에게 따뜻한 크리스마스 추억을 선물해주세요!\n\n【모집 공고 상세 내용】\n- 행사명: 산타빌리지 (SANTA VILLAGE)\n- 모집 분야: 산타 역할 참여자\n- 활동 일시: 2026.12.05 (토) 14:00~20:00\n- 장소: 전남광주특별통합시 동구 동명동 블러디커스터드\n- 주요 역할: 산타로서 방문객 환영 및 크리스마스 행사 진행 지원 (세부 역할 협의)\n- 모집 마감: 2026.12.03 (목)까지\n- 신청 방법: 하단 문의하기 버튼을 이용해주세요.\n\n따뜻한 연말을 함께 만들어갈 분들의 많은 관심과 참여를 기다립니다.',
        isSeasonal: true, status: santaRecruitmentStatus()
    };
    const sampleDetails = [
    [
        "2026.12.12 (토) 14:00~16:00 / 광주 지역 청소년 교육공간",
        "중·고등학생 25~35명",
        "청소년상담사 / 상담심리사 / 청소년 대상 강연 경험자"
    ],
    [
        "2026.12.05 (토) 10:00~13:00 / 전남 지역 청년활동공간",
        "지역 청년 및 취업준비생 15~20명",
        "심리상담사 / 전문 코치 / 스트레스 관리 워크숍 경험자"
    ],
    [
        "2026.11.28 (토) 13:00~15:30 / 광주 지역 가족지원 프로그램실",
        "다문화 가정 부모·자녀 8~10가정 (16~20명)",
        "가족상담 전문가 / 집단상담 경험자 / 청소년상담사"
    ],
    [
        "2026.11.26 (목) 15:00~17:00 / 광주 지역 기업 교육공간",
        "기업 임직원 30~40명",
        "상담심리사 / EAP 상담 전문가 / 기업교육 강연 경험자"
    ],
    [
        "2026.11.20 (금) 14:00~16:00 / 전남 지역 복지 프로그램실",
        "지역 복지관 이용 성인 12~18명",
        "독서치료 전문가 / 매체치료 전문가 / 심리상담사"
    ]
];
    const examples = [
        ['11.28', '마음 특강·강연', '청소년 마음건강·자아존중감 향상 강연 진행 요청', '지역 청소년 지원기관', '청소년의 자기 이해와 긍정적 자기 표현을 돕는 참여형 강연'],
        ['11.21', '힐링 워크숍·체험', '청년층 번아웃 예방 힐링 워크숍 전문가 섭외', '지역 청년 지원기관', '스트레스 신호 이해와 일상 회복을 위한 체험형 워크숍'],
        ['11.18', '소그룹·집단상담', '다문화 가정 부모-자녀 정서 소그룹 집단상담 프로그램 운영 요청', '지역 가족 지원기관', '부모와 자녀의 정서 교감 및 의사소통 활동'],
        ['11.12', '기업 교육·특강', '기업 임직원 스트레스 관리 및 감정조절 특강 진행 요청', '지역 기업 교육 담당부서', '직무 스트레스 이해 및 감정조절 실습'],
        ['11.07', '지역 프로그램·독서치료', '지역 복지관 독서치료 및 마음케어 프로그램 강사 요청', '지역 사회복지기관', '독서 매체를 활용한 정서 표현과 마음 돌봄 활동']
    ].map(([date, category, title, org, body], i) => ({
        id: 'req-nov-2026-' + (i+1), date: '2026.' + date, category, title, org: org,
        dateTime: sampleDetails[i][0], target: sampleDetails[i][1], fee: '문의 시 협의', qual: sampleDetails[i][2],
        body, status: '샘플', isExample: true
    }));
    return [santa, ...examples];
}

function mergeSeasonalRequests(items) {
    const decemberRows = [
    [
        "12.14",
        "마음 특강·강연",
        "겨울방학 청소년 마음건강 및 자기이해 특강",
        "지역 청소년 교육기관",
        "2027.01.09 (토) 14:00~16:00 / 광주 지역 교육공간",
        "중·고등학생 25~35명",
        "청소년상담사 / 상담심리사 / 청소년 강연 경험자",
        "겨울방학 자기이해와 건강한 감정 표현을 주제로 참여형 교육을 구성합니다."
    ],
    [
        "12.13",
        "힐링 워크숍·체험",
        "연말 직장인 스트레스 회복 및 자기돌봄 워크숍",
        "지역 기업 교육 담당부서",
        "2026.12.23 (수) 14:00~16:00 / 광주 지역 교육공간",
        "임직원 20~30명",
        "EAP 상담 전문가 / 심리상담사 / 기업교육 경험자",
        "업무 피로와 자기돌봄을 주제로 실습형 워크숍을 구성합니다."
    ],
    [
        "12.12",
        "소그룹·집단상담",
        "신년 부모·자녀 소통 집단 프로그램 진행",
        "지역 가족지원 프로그램",
        "2027.01.16 (토) 10:00~12:30 / 전남 서부권 프로그램실",
        "부모·자녀 8가정 (16명 내외)",
        "가족상담 전문가 / 청소년상담사 / 집단상담 경험자",
        "감정 이해와 가족 의사소통을 중심으로 소그룹 활동을 구성합니다."
    ],
    [
        "12.11",
        "지역 프로그램·독서치료",
        "그림책 기반 성인 마음돌봄 및 새해 목표 설정 프로그램",
        "지역 복지 프로그램",
        "2027.01.12 (화) 14:00~16:00 / 전남 동부권 프로그램실",
        "성인 12~18명",
        "독서치료 전문가 / 매체치료 전문가 / 심리상담사",
        "독서 매체를 활용한 자기돌봄과 가치 탐색 활동을 구성합니다."
    ],
    [
        "12.09",
        "사례 자문·슈퍼비전",
        "초심 상담자 사례개념화 및 상담윤리 자문",
        "지역 상담 교육 모임",
        "2027.01.08 (금) 15:00~17:00 / 광주 지역 교육공간",
        "상담 실무자 및 수련생 8~12명",
        "상담심리사 1급 / 전문상담사 1급 / 사례 자문 경험자",
        "익명화된 사례를 중심으로 상담 목표와 윤리적 고려사항을 논의합니다."
    ],
    [
        "12.07",
        "힐링 워크숍·체험",
        "TCI·MBTI 활용 청년 자기이해 및 관계 소통 워크숍",
        "지역 청년활동 프로그램",
        "2026.12.29 (화) 13:30~16:00 / 광주 지역 활동공간",
        "청년 및 취업준비생 15~20명",
        "심리검사 활용 교육 경험자 / 상담심리사 / 전문상담사",
        "검사 결과에 대한 비판단적 이해와 건강한 의사소통을 중심으로 활동을 구성합니다."
    ]
];
    const decemberRequests = decemberRows.map(([date, category, title, org, dateTime, target, qual, body], i) => ({
        id: 'req-dec-2026-' + (i+1), date: '2026.' + date, category, title, org,
        dateTime, target, qual, body, fee: '문의 시 협의', isExample: true, status: '샘플'
    }));
    const seasonal = [...seasonalRequests(), ...decemberRequests];
    seasonal.push(...[
    {
        "id": "req-demo-20261216-01",
        "date": "2026.12.16",
        "category": "마음 특강·강연",
        "title": "신년 중장년 마음건강과 생활 리듬 회복 특강",
        "org": "가상 평생교육 프로그램",
        "dateTime": "2027.01.20 (수) 14:00~16:00 / 광주 지역 교육공간",
        "target": "중장년 성인 20~25명",
        "qual": "심리상담사 / 성인 교육 경험자",
        "body": "겨울철 생활 리듬과 사회적 연결, 자기돌봄 계획을 다루는 가상 프로그램입니다.",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    },
    {
        "id": "req-demo-20261216-02",
        "date": "2026.12.16",
        "category": "소그룹·집단상담",
        "title": "겨울방학 예비 중학생 학교 전환 적응 소그룹",
        "org": "가상 청소년 교육 프로그램",
        "dateTime": "2027.01.23 (토) 10:00~12:00 / 전남 서부권 교육공간",
        "target": "예비 중학생 8~12명",
        "qual": "청소년상담사 / 집단상담 경험자",
        "body": "학교 전환에 대한 기대와 걱정을 표현하고 도움 요청을 연습하는 가상 프로그램입니다.",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    }
]);
    seasonal.push(...[
    {
        "id": "req-demo-20261219-01",
        "date": "2026.12.19",
        "category": "힐링 워크숍·체험",
        "title": "신년 돌봄 종사자 감정노동 회복 워크숍",
        "org": "가상 지역 돌봄 교육 프로그램",
        "dateTime": "2027.01.22 (금) 14:00~16:00 / 광주 지역 교육공간",
        "target": "돌봄 종사자 20~25명",
        "qual": "심리상담사 / 직무 스트레스 교육 경험자",
        "body": "가상 섭외 요청입니다. 감정노동의 신호와 업무 경계, 동료 지지 및 자기돌봄 계획을 다루는 참여형 교육입니다. 실제 모집이 아닙니다.",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    }
]);
    seasonal.push(...[
    {
        "id": "req-demo-20261220-01",
        "date": "2026.12.20",
        "category": "마음 특강·강연",
        "title": "신년 직장인 마음건강 회복 특강",
        "org": "가상 직장인 교육 프로그램",
        "dateTime": "2027.01.26 (화) 14:00~16:00 / 광주 지역 교육공간",
        "target": "직장인 25~30명",
        "qual": "심리상담사 / 직무 스트레스 교육 경험자",
        "body": "가상 섭외 요청이며 실제 모집이 아닙니다. 업무 스트레스 신호와 회복 습관을 다루는 참여형 특강",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    },
    {
        "id": "req-demo-20261220-02",
        "date": "2026.12.20",
        "category": "힐링 워크숍·체험",
        "title": "겨울방학 부모·자녀 감정 소통 워크숍",
        "org": "가상 가족 교육 프로그램",
        "dateTime": "2027.01.30 (토) 10:00~12:00 / 전남 서부권 교육공간",
        "target": "초등학생과 보호자 10가족 내외",
        "qual": "가족상담 또는 아동상담 관련 자격 및 집단활동 경험",
        "body": "가상 섭외 요청이며 실제 모집이 아닙니다. 감정 표현과 경청을 연습하는 가족 참여 활동",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    }
]);
    seasonal.push({
    "id": "req-santa-market-20261221",
    "date": "2026.12.14",
    "category": "축제·행사",
    "title": "🎄 SANTA MARKET OPEN! 산타가 보낸 아주 특별한 초대장",
    "org": "산타 마켓",
    "dateTime": "2026.12.21 (월)~12.24 (목) 15:00~21:00 / 광주 미술관 (동구 예술길 29)",
    "target": "크리스마스 마켓 방문객",
    "qual": "심리상담사 / 전문 코치 / 매체치료 및 독서치료 전문가 / 관련 분야 전문가 등",
    "fee": "문의 시 협의",
    "isChristmasMarket": true,
    "body": "━━ ✦ 𝑺𝑷𝑬𝑪𝑰𝑨𝑳 𝑴𝑨𝑰𝑳 ✦ ━━\n\n🎅🏻 HoHoHo... ONLY FOR YOU!\n\n🎄 SANTA MARKET OPEN!\n산타가 보낸 아주 특별한 초대장\n\n올해도 열심히 달려온 당신을 위해\n산타가 특별한 크리스마스 마켓을 준비했어요!\n\n먹고, 만들고, 즐기고,\n세상에 하나뿐인 크리스마스 선물까지!\n\n━━ ✦ 𝑺𝑨𝑵𝑻𝑨 𝑴𝑨𝑹𝑲𝑬𝑻 ✦ ━━\n\n🥂 산타의 웰컴푸드 & 에이드\n🔮 미리 보는 2027 산타사주\n☃️ 나만의 크리스마스 스노우볼\n💌 반짝반짝 슈링클스 키링\n🧩 크리스마스 나노블럭 챌린지\n🎄 2027 트렌드 코리아 특별전시\n\n━━ ✦ 𝑺𝑷𝑬𝑪𝑰𝑨𝑳 𝑬𝑽𝑬𝑵𝑻 ✦ ━━\n⏱️ 산타의 5분 챌린지! ⏱️\n🎁 나노블럭을 5분 안에 완성하면\n산타의 특별한 선물이 팡팡!\n\n올해도 버틴 당신,\n선물 받아 가세요!\n\n📍 날짜 : 12월 21일(월)~24일(목)\n⏰ 시간 : 오후3시~저녁9시\n📌 장소 : 광주 미술관(동구 예술길 29)"
});
    seasonal.push(...[
    {
        "id": "req-demo-20261221-01",
        "date": "2026.12.21",
        "category": "마음 특강·강연",
        "title": "겨울철 중장년 고립감 완화와 관계 회복 특강",
        "org": "가상 중장년 교육 프로그램",
        "dateTime": "2027.01.20 (수) 14:00~16:00 / 광주 지역 교육공간",
        "target": "중장년 20~25명",
        "qual": "심리상담사 / 중장년 마음건강 교육 경험자",
        "body": "가상 섭외 요청이며 실제 모집이 아닙니다. 사회적 연결과 일상 속 정서 돌봄을 주제로 한 참여형 특강",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    },
    {
        "id": "req-demo-20261221-02",
        "date": "2026.12.21",
        "category": "힐링 워크숍·체험",
        "title": "겨울방학 청소년 감정 표현 독서 워크숍",
        "org": "가상 청소년 독서 프로그램",
        "dateTime": "2027.01.23 (토) 10:00~12:00 / 전남 지역 교육공간",
        "target": "중학생 12~15명",
        "qual": "독서치료 전문가 / 청소년 상담 관련 자격 및 집단활동 경험",
        "body": "가상 섭외 요청이며 실제 모집이 아닙니다. 짧은 글 읽기와 감정 카드 활동을 통해 자기 표현과 경청을 연습하는 프로그램",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    }
]);
    seasonal.push(...[
    {
        "id": "req-demo-20261222-01",
        "date": "2026.12.22",
        "category": "힐링 워크숍·체험",
        "title": "신년 자기이해 및 정서 회복 집단 프로그램",
        "org": "가상 성인 교육 프로그램",
        "dateTime": "2027.01.27 (수) 14:00~16:00 / 광주 지역 교육공간",
        "target": "성인 12~16명",
        "qual": "심리상담사 / 집단상담 진행 경험자",
        "body": "가상 섭외 요청이며 실제 모집이 아닙니다. 감정 인식과 개인별 회복 계획을 다루는 집단 활동",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    },
    {
        "id": "req-demo-20261222-02",
        "date": "2026.12.22",
        "category": "힐링 워크숍·체험",
        "title": "겨울방학 아동 감정 표현 매체치료 워크숍",
        "org": "가상 아동 교육 프로그램",
        "dateTime": "2027.01.29 (금) 10:00~12:00 / 전남 지역 교육공간",
        "target": "초등학생 10~12명",
        "qual": "매체치료 전문가 / 아동상담 관련 자격",
        "body": "가상 섭외 요청이며 실제 모집이 아닙니다. 그림과 이야기로 감정을 표현하는 활동",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    },
    {
        "id": "req-demo-20261223-01",
        "date": "2026.12.23",
        "category": "마음 특강·강연",
        "title": "신년 교직원 정서 회복과 관계 스트레스 특강",
        "org": "가상 교직원 교육 프로그램",
        "dateTime": "2027.02.03 (수) 14:00~16:00 / 광주 지역 교육공간",
        "target": "교직원 20~30명",
        "qual": "심리상담사 / 전문 코치 / 교직원 교육 경험자",
        "body": "가상 섭외 요청이며 실제 모집이 아닙니다. 관계 스트레스 인식과 회복 전략을 다루는 참여형 교육",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    },
    {
        "id": "req-demo-20261223-02",
        "date": "2026.12.23",
        "category": "힐링 워크숍·체험",
        "title": "겨울방학 청소년 자기이해와 강점 발견 워크숍",
        "org": "가상 청소년 교육 프로그램",
        "dateTime": "2027.02.06 (토) 10:00~12:00 / 전남 지역 교육공간",
        "target": "중고등학생 12~15명",
        "qual": "청소년 상담 관련 자격 / 집단활동 경험자",
        "body": "가상 섭외 요청이며 실제 모집이 아닙니다. 강점 카드와 자기소개 활동을 활용한 자기이해 프로그램",
        "fee": "문의 시 협의",
        "status": "샘플",
        "isExample": true
    }
]);
    const ids = new Set(seasonal.map(item => item.id));
    const existing = items.filter(item => item && !ids.has(item.id)).map(item => {
        const updated = { ...item, fee: '문의 시 협의' };
        return item.id === 'req-featured-book-traveler'
            ? { ...updated, isFeatured: false, status: '모집완료', ddayText: '마감완료' }
            : updated;
    });
    return [...seasonal, ...existing].sort((a,b) => String(b.date || '').localeCompare(String(a.date || '')));
}

function christmasMarketActive(now = Date.now()) {
    return now < Date.parse('2026-12-25T00:00:00+09:00');
}
function orderChristmasMarket(items, pageSize, now = Date.now()) {
    const market = items.find(item => item.isChristmasMarket);
    if (!market) return items;
    const rest = items.filter(item => item.id !== market.id);
    rest.splice(christmasMarketActive(now) ? 0 : Math.min(pageSize, rest.length), 0, market);
    return rest;
}
function getStoredRequests() {
    const stored = localStorage.getItem('blink_requests_v13');
    if (stored) {
        try { 
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                const merged = mergeSeasonalRequests(parsed);
                localStorage.setItem('blink_requests_v13', JSON.stringify(merged));
                return merged;
            }
        } catch (e) {}
    }
    const generated = mergeSeasonalRequests(generateRequestsDataset());
    localStorage.setItem('blink_requests_v13', JSON.stringify(generated));
    return generated;
}

function mergeRecentCommunityPosts(items) {
    const rows = [
    [
        "12.01",
        "현장고민",
        "연말 상담 종결을 앞두고 내담자와 한 해를 돌아보는 방법",
        "연말 종결 회기에서 변화와 남은 과제를 함께 정리할 때 활용하기 좋은 질문이나 활동이 있을까요?"
    ],
    [
        "11.30",
        "질의응답",
        "겨울방학 청소년 집단상담 프로그램 구성 팁이 궁금합니다",
        "자기 이해와 또래 관계를 주제로 4회기 프로그램을 구상 중입니다. 회기별 활동 구성에 관한 의견을 나누고 싶습니다."
    ],
    [
        "11.28",
        "현장고민",
        "상담 일정 변경이 반복될 때 상담 관계를 유지하는 방법",
        "일정 변경에 관한 약속을 다시 안내하면서도 관계가 경직되지 않도록 대화를 시작하는 방법이 궁금합니다."
    ],
    [
        "11.26",
        "질의응답",
        "독서치료 활동 후 감정 나눔 질문 추천 부탁드립니다",
        "짧은 그림책을 활용한 성인 집단 활동에서 참여자의 자발적인 감정 표현을 돕는 질문을 고민하고 있습니다."
    ],
    [
        "11.25",
        "현장고민",
        "부모 상담에서 자녀의 비밀보장 범위를 설명하는 방법",
        "부모의 궁금증을 존중하면서 자녀의 사생활과 상담 관계를 보호하는 안내 문구를 고민하고 있습니다."
    ],
    [
        "11.23",
        "질의응답",
        "초심 상담사를 위한 사례회의 준비 체크리스트",
        "사례회의에서 핵심 내용을 간결하게 전달하기 위한 익명화된 발표 구성과 준비 항목을 공유해주실 수 있을까요?"
    ],
    [
        "11.21",
        "현장고민",
        "직장인 내담자의 연말 업무 스트레스 주제 다루기",
        "업무 부담과 휴식 사이의 균형을 탐색하는 상담에서 어떤 질문으로 대화를 시작하면 좋을지 의견을 듣고 싶습니다."
    ],
    [
        "11.20",
        "질의응답",
        "감정카드를 활용한 청소년 라포 형성 활동",
        "말로 감정을 표현하기 어려워하는 청소년을 위한 부담 없는 감정카드 활동을 찾고 있습니다."
    ],
    [
        "11.18",
        "현장고민",
        "상담자 자신의 감정 소진을 알아차리는 기준",
        "상담 일정이 몰리는 시기에 스스로의 컨디션을 점검하는 습관이나 동료와의 소진 예방 활동을 나누고 싶습니다."
    ],
    [
        "11.17",
        "질의응답",
        "지역 기관 출강 전 사전 협의 항목 정리",
        "강연 대상과 목표, 공간 및 준비물, 일정 등을 사전에 조율할 때 빠뜨리기 쉬운 항목이 궁금합니다."
    ],
    [
        "11.15",
        "현장고민",
        "집단상담에서 참여자의 발언 기회 균형 맞추기",
        "발언이 많은 참여자와 조용한 참여자 모두가 존중받는 집단 분위기를 만드는 진행 방식에 대해 고민하고 있습니다."
    ],
    [
        "11.14",
        "질의응답",
        "비대면 상담 첫 회기 환경 점검 체크리스트",
        "접속 환경과 개인정보 보호, 연결이 끊겼을 때의 약속 등을 첫 회기에 안내하는 방법이 궁금합니다."
    ],
    [
        "11.12",
        "현장고민",
        "내담자가 상담 목표를 정하기 어려워할 때",
        "처음부터 구체적인 목표를 요구하기보다 현재의 어려움과 바라는 변화를 함께 탐색하는 질문을 고민하고 있습니다."
    ],
    [
        "11.11",
        "질의응답",
        "미술 매체를 활용한 성인 자기돌봄 워크숍 아이디어",
        "미술 경험이 없는 참여자도 부담 없이 함께할 수 있는 표현 활동과 마무리 나눔 방법을 찾고 있습니다."
    ],
    [
        "11.09",
        "현장고민",
        "상담 기록 작성 시간을 줄이면서 핵심 남기기",
        "내담자의 개인정보를 보호하고 필요한 내용을 빠짐없이 기록하기 위한 업무 루틴을 공유하고 싶습니다."
    ],
    [
        "11.07",
        "질의응답",
        "학교 연계 상담에서 교사와 소통하는 사전 안내 방법",
        "상담 목적과 정보 공유 범위를 학교 담당자와 미리 협의할 때 유용한 안내 항목이 궁금합니다."
    ],
    [
        "11.05",
        "현장고민",
        "가족상담에서 서로 다른 기대를 조율하는 과정",
        "가족 구성원마다 원하는 변화가 다를 때 각자의 관점을 충분히 듣고 공동 목표를 탐색하는 방법을 고민하고 있습니다."
    ],
    [
        "11.03",
        "질의응답",
        "상담 관련 독서 스터디 운영 방식 추천",
        "월 1회 소규모 독서 스터디를 기획하고 있습니다. 발제와 토론 시간을 어떻게 배분하면 좋을까요?"
    ],
    [
        "11.01",
        "현장고민",
        "초기 상담에서 침묵을 충분히 기다리는 연습",
        "침묵을 곧바로 질문으로 채우지 않고 내담자의 속도를 존중하는 상담자의 태도에 대해 이야기를 나누고 싶습니다."
    ],
    [
        "10.31",
        "질의응답",
        "상담실 겨울철 환경과 편안한 대기 공간 구성",
        "추워지는 계절에 내담자가 편안하게 머물 수 있도록 상담실 조명과 온도, 대기 공간을 점검하는 팁이 궁금합니다."
    ]
];
    // Fixed varied sample dates and masked names keep the list stable across reloads.
    const sampleAuthors = ['김','정','이','박','최','한','윤','강','서','조','임','오','송','유','장','신','권','배','문','홍'];
    const sampleDates = ['12.01','11.29','11.28','11.26','11.24','11.24','11.22','11.19','11.18','11.16','11.15','11.13','11.11','11.10','11.08','11.06','11.06','11.03','11.02','10.31'];
    const recent = rows.map(([date, category, title, body], i) => ({
        id: 'post-recent-2026-' + (i + 1), category, title,
        body,
        author: sampleAuthors[i] + '**', date: '2026.' + sampleDates[i], isExample: true
    }));
    const decemberRows = [
    [
        "12.14",
        "현장고민",
        "연말 종결 회기에서 내담자의 변화와 성장을 정리하는 방법",
        "한 해 동안의 상담 과정을 돌아보면서 내담자가 스스로 발견한 변화와 앞으로 활용할 자원을 정리하는 활동을 고민하고 있습니다. 종결 회기에 활용하기 좋은 질문이나 기록 양식이 있을까요?"
    ],
    [
        "12.14",
        "질의응답",
        "2027년 상담 프로그램 연간 계획 수립 시 고려할 점",
        "개인상담과 집단 프로그램을 함께 운영하는 기관의 연간 계획을 준비하는 상황입니다. 프로그램 목표와 참여자 만족도, 운영 평가 지표를 어떻게 구분하면 좋을까요?"
    ],
    [
        "12.13",
        "현장고민",
        "겨울방학 중 청소년 상담의 연속성을 유지하는 방법",
        "방학과 가족 일정으로 회기 간격이 길어질 때 상담 관계를 안정적으로 유지할 수 있는 사전 안내와 점검 방법에 대해 의견을 나누고 싶습니다."
    ],
    [
        "12.12",
        "질의응답",
        "그림책을 활용한 연말 자기돌봄 프로그램 구성",
        "성인 소그룹에서 한 해의 경험을 돌아보고 새로운 목표를 찾는 독서 매체 활동을 구상 중입니다. 자발적인 참여와 정서적 안전을 고려한 진행 순서가 궁금합니다."
    ],
    [
        "12.11",
        "현장고민",
        "가족 모임을 앞둔 내담자의 관계 스트레스 다루기",
        "연말 가족 모임을 부담스럽게 느끼는 내담자와 개인의 경계 및 의사소통 방식을 탐색하는 방법에 대해 동료 상담사의 의견을 듣고 싶습니다."
    ],
    [
        "12.10",
        "질의응답",
        "TCI 검사 결과를 활용한 신년 자기이해 워크숍",
        "기질과 성격의 차이를 평가나 낙인 없이 설명하는 집단 교육을 준비하는 상황입니다. 검사 결과 공유 시 개인정보 보호와 참여자 선택권을 어떻게 안내하면 좋을까요?"
    ],
    [
        "12.09",
        "현장고민",
        "상담자의 연말 업무 피로와 자기돌봄 점검",
        "종결 기록과 기관 보고서 작성이 겹치는 시기에 상담자의 업무 경계를 유지하는 방법을 고민하고 있습니다. 일상에서 실천할 수 있는 자기돌봄 계획을 함께 이야기하고 싶습니다."
    ],
    [
        "12.08",
        "질의응답",
        "겨울방학 초등학생 감정표현 집단활동 준비",
        "초등 고학년을 대상으로 감정 이름 붙이기와 또래 관계를 주제로 소그룹 활동을 구상하고 있습니다. 참여 수준이 다양한 아동을 위한 활동 조절 팁이 궁금합니다."
    ],
    [
        "12.07",
        "현장고민",
        "상담 재개를 원하는 종결 내담자와 초기 목표 재설정",
        "종결 이후 다시 상담을 희망하는 상황에서 이전 목표와 현재의 필요를 구분해 점검하는 면담 구성을 고민하고 있습니다."
    ],
    [
        "12.06",
        "질의응답",
        "신규 상담사를 위한 사례회의 체크리스트",
        "사례회의에서 주호소와 상담 목표, 개입 근거, 윤리적 고려사항을 간결하게 정리할 수 있는 구조에 대해 의견을 나누고 싶습니다."
    ],
    [
        "12.05",
        "현장고민",
        "연휴를 앞둔 상담 일정 및 위기 연락 안내",
        "기관 휴무 기간에 상담 가능 일정과 지역사회 지원 자원, 긴급 상황 시 연락 방법을 명확하게 안내하는 문구를 고민하고 있습니다."
    ],
    [
        "12.04",
        "질의응답",
        "직장인 대상 번아웃 예방 집단교육의 사전 요구 조사",
        "참여자에게 부담을 주지 않으면서 업무 스트레스와 자기돌봄 교육에 필요한 주제를 확인할 수 있는 익명 설문 구성에 대해 의견을 듣고 싶습니다."
    ],
    [
        "12.03",
        "현장고민",
        "상담 중 침묵을 존중하면서 대화를 이어가는 방법",
        "상담자가 침묵을 성급하게 채우지 않으면서 내담자의 선택과 속도를 존중하는 질문 방식에 대해 논의하고 싶습니다."
    ],
    [
        "12.02",
        "질의응답",
        "부모교육에서 감정코칭과 경계 설정을 함께 설명하는 방법",
        "부모가 자녀의 감정을 인정하면서도 일관된 생활 규칙을 안내할 수 있도록 역할연습을 구성하는 방안을 고민하고 있습니다."
    ]
];
    const decemberPosts = decemberRows.map(([date, category, title, body], i) => ({
        id: 'post-dec-2026-' + (i+1), date: '2026.' + date, category, title, body,
        author: ['서','윤','김','한','임','정','조','박','신','최','유','강','이','송'][i] + '**',
        isExample: true
    }));
    recent.push(...decemberPosts);
    recent.push(...[
    {
        "id": "post-demo-20261216-01",
        "date": "2026.12.16",
        "category": "현장고민",
        "title": "겨울철 무기력감과 일상 리듬 점검",
        "body": "일조량이 줄어드는 시기에 수면과 활동 패턴을 부담 없이 돌아보는 질문을 논의하는 체험용 토론입니다.",
        "author": "김**",
        "isExample": true
    },
    {
        "id": "post-demo-20261216-02",
        "date": "2026.12.16",
        "category": "질의응답",
        "title": "집단상담 첫 회기 참여 선택권 안내",
        "body": "비밀보장의 범위와 한계, 활동 참여 선택권을 설명하는 방법을 구상하는 체험용 토론입니다.",
        "author": "윤**",
        "isExample": true
    },
    {
        "id": "post-demo-20261216-03",
        "date": "2026.12.16",
        "category": "현장고민",
        "title": "연말 상담 기록의 개인정보 최소화",
        "body": "기록 보존 기준과 접근 권한을 점검하는 방법을 논의하는 체험용 토론입니다.",
        "author": "박**",
        "isExample": true
    }
]);
    recent.push(...[
    {
        "id": "post-demo-20261219-01",
        "date": "2026.12.19",
        "category": "현장고민",
        "title": "성탄절을 앞둔 내담자의 외로움과 관계 기대 다루기",
        "body": "가상 사례 토론입니다. 연휴에 대한 기대와 부담을 구분하고 개인에게 의미 있는 연결 방식을 탐색하는 질문을 나누고 싶습니다.",
        "author": "정**",
        "isExample": true
    },
    {
        "id": "post-demo-20261219-02",
        "date": "2026.12.19",
        "category": "질의응답",
        "title": "겨울방학 상담실 놀이매체 준비 아이디어",
        "body": "가상 토론입니다. 초등학생의 선택권을 존중하면서 감정 표현을 돕는 그림과 이야기 활동을 어떻게 구성하면 좋을까요?",
        "author": "한**",
        "isExample": true
    },
    {
        "id": "post-demo-20261219-03",
        "date": "2026.12.19",
        "category": "현장고민",
        "title": "새해 상담 목표를 내담자와 함께 조율하기",
        "body": "가상 토론입니다. 성과 중심 목표보다 내담자가 중요하게 여기는 일상의 변화를 구체화하는 방법을 논의하고 싶습니다.",
        "author": "서**",
        "isExample": true
    }
]);
    recent.push(...[
    {
        "id": "post-demo-20261220-01",
        "date": "2026.12.20",
        "category": "현장고민",
        "title": "연말 가족 모임을 앞둔 내담자의 관계 스트레스",
        "body": "가상 사례 토론입니다. 가족 모임에서의 기대와 개인적 경계를 구분하는 상담 질문을 논의합니다.",
        "author": "이**",
        "isExample": true
    },
    {
        "id": "post-demo-20261220-02",
        "date": "2026.12.20",
        "category": "현장고민",
        "title": "겨울철 상담사 소진 예방과 자기돌봄",
        "body": "체험용 토론입니다. 연말 업무량과 휴식 시간을 점검하고 동료 지지를 활용하는 방법을 나눕니다.",
        "author": "최**",
        "isExample": true
    },
    {
        "id": "post-demo-20261220-03",
        "date": "2026.12.20",
        "category": "질의응답",
        "title": "청소년 상담에서 침묵을 다루는 방법",
        "body": "가상 사례 토론입니다. 침묵을 존중하면서 안전한 표현 선택지를 제안하는 방법을 논의합니다.",
        "author": "문**",
        "isExample": true
    }
]);
    recent.push(...[
    {
        "id": "post-demo-20261221-01",
        "date": "2026.12.21",
        "category": "현장고민",
        "title": "성탄절을 앞두고 상실감을 느끼는 내담자와의 대화",
        "body": "가상 사례 토론입니다. 축제 분위기 속에서 슬픔을 느끼는 내담자에게 감정을 강요하지 않고 지지하는 질문을 함께 고민해 봅니다.",
        "author": "한**",
        "isExample": true
    },
    {
        "id": "post-demo-20261221-02",
        "date": "2026.12.21",
        "category": "질의응답",
        "title": "연말 휴무 전 상담 회기에서 확인할 사항",
        "body": "체험용 토론입니다. 휴무 기간 연락 가능 범위와 위기 시 도움을 받을 수 있는 자원을 어떻게 안내하면 좋을까요?",
        "author": "서**",
        "isExample": true
    },
    {
        "id": "post-demo-20261221-03",
        "date": "2026.12.21",
        "category": "현장고민",
        "title": "새해 목표 설정에 부담을 느끼는 내담자 돕기",
        "body": "가상 사례 토론입니다. 성과 중심 목표 대신 일상에서 실천 가능한 작은 행동을 함께 정하는 방법을 논의합니다.",
        "author": "조**",
        "isExample": true
    }
]);
    recent.push(...[
    {
        "id": "post-demo-20261222-01",
        "date": "2026.12.22",
        "category": "현장고민",
        "title": "연말 상담 종결 시 내담자의 변화 돌아보기",
        "body": "체험용 가상 사례 토론입니다. 초기 목표와 현재 변화를 비교하고 이후 자기돌봄 계획을 정리하는 질문을 나눕니다.",
        "author": "윤**",
        "isExample": true
    },
    {
        "id": "post-demo-20261222-02",
        "date": "2026.12.22",
        "category": "현장고민",
        "title": "크리스마스 기간 외로움을 느끼는 내담자 지원",
        "body": "체험용 가상 사례 토론입니다. 연휴 중 정서적 지지 자원과 현실적인 일상 계획을 함께 탐색하는 방법을 논의합니다.",
        "author": "정**",
        "isExample": true
    },
    {
        "id": "post-demo-20261222-03",
        "date": "2026.12.22",
        "category": "질의응답",
        "title": "상담 초기 회기의 라포 형성 활동",
        "body": "체험용 가상 사례 토론입니다. 내담자의 선택권을 존중하는 가벼운 질문과 활동을 비교합니다.",
        "author": "강**",
        "isExample": true
    },
    {
        "id": "post-demo-20261223-01",
        "date": "2026.12.23",
        "category": "현장고민",
        "title": "연휴 전 상담 공백에 대비하는 안전 계획",
        "body": "체험용 가상 사례 토론입니다. 상담 일정과 이용 가능한 지원 자원을 사전에 안내하는 방법을 논의합니다.",
        "author": "오**",
        "isExample": true
    },
    {
        "id": "post-demo-20261223-02",
        "date": "2026.12.23",
        "category": "질의응답",
        "title": "겨울철 무기력감을 호소하는 내담자의 일상 회복",
        "body": "체험용 가상 사례 토론입니다. 작은 활동 목표와 수면 리듬을 함께 점검하는 질문을 나눕니다.",
        "author": "임**",
        "isExample": true
    },
    {
        "id": "post-demo-20261223-03",
        "date": "2026.12.23",
        "category": "현장고민",
        "title": "새해를 앞둔 청소년의 진로 불안 다루기",
        "body": "체험용 가상 사례 토론입니다. 성취 압박과 개인의 관심사를 구분하는 상담 활동을 논의합니다.",
        "author": "배**",
        "isExample": true
    }
]);
    const ids = new Set(recent.map(post => post.id));
    return [...recent, ...items.filter(post => post && !ids.has(post.id))]
        .sort((a,b) => String(b.date || '').localeCompare(String(a.date || '')));
}

function getStoredPosts() {
    const stored = localStorage.getItem('blink_posts_v12');
    if (stored) {
        try { 
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                const merged = mergeRecentCommunityPosts(parsed);
                localStorage.setItem('blink_posts_v12', JSON.stringify(merged));
                return merged;
            }
        } catch (e) {}
    }
    const generated = mergeRecentCommunityPosts(generatePostsDataset());
    localStorage.setItem('blink_posts_v12', JSON.stringify(generated));
    return generated;
}

function getStoredUsers() {
    const stored = localStorage.getItem('blink_users_v4');
    if (stored) {
        try { return JSON.parse(stored); } catch (e) { return defaultUsers; }
    }
    localStorage.setItem('blink_users_v4', JSON.stringify(defaultUsers));
    return defaultUsers;
}

function readCurrentSession() {
    try {
        const user = JSON.parse(localStorage.getItem('blink_current_session') || 'null');
        return user && typeof user.name === 'string' ? user : null;
    } catch (_) { return null; }
}

function escapeBoardText(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
}


let userList = getStoredUsers();
let currentUser = readCurrentSession();
// Ignore stale sessions whose account is no longer approved in the local member list.
if (currentUser) {
    currentUser = Array.isArray(userList) ? userList.find(user => user && user.username === currentUser.username && user.status === 'APPROVED') || null : null;
}
let requestList = getStoredRequests();
let communityPosts = getStoredPosts();
let initialExperts = generateVirtualExperts();

let commCurrentPage = 1;
const commPageSize = 10;
let commCategoryFilter = 'ALL';
let commSearchQuery = '';

let reqCurrentPage = 1;
const reqPageSize = 9;

let expCurrentPage = 1;
const expPageSize = 9;
let appliedExpertFilters = { topic: "ALL", region: "ALL", keyword: "" };

let activeReqDetail = null;
let activeExpertDetail = null;

document.addEventListener('DOMContentLoaded', () => {

    updateAuthHeader();

    const pageViews = {
        home: document.getElementById('page-home'),
        history: document.getElementById('page-history'),
        future: document.getElementById('page-future'),
        community: document.getElementById('page-community'),
        request: document.getElementById('page-request'),
        experts: document.getElementById('page-experts')
    };

    const desktopNavLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const pageTriggers = document.querySelectorAll('[data-page-target]');

    let animatedCountersDone = false;

    function navigateToPage(targetPage, opts = {}) {
        if (!Object.prototype.hasOwnProperty.call(pageViews, targetPage)) targetPage = 'home';

        Object.keys(pageViews).forEach(p => {
            if (p === targetPage) pageViews[p]?.classList.remove('hidden');
            else pageViews[p]?.classList.add('hidden');
        });

        desktopNavLinks.forEach(link => {
            const p = link.getAttribute('data-page-target');
            if (p === targetPage) {
                link.className = "nav-link px-3.5 py-2 rounded-full transition-all text-brand-600 font-bold bg-brand-50";
            } else {
                link.className = "nav-link px-3.5 py-2 rounded-full transition-all text-slate-600 hover:text-brand-600 hover:bg-slate-100";
            }
        });

        mobileNavLinks.forEach(link => {
            const p = link.getAttribute('data-page-target');
            if (p === targetPage) {
                link.className = "mobile-nav-link text-left hover:text-brand-600 py-1 font-bold text-brand-600";
            } else {
                link.className = "mobile-nav-link text-left hover:text-brand-600 py-1 text-slate-700";
            }
        });

        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            document.getElementById('menuOpenIcon')?.classList.remove('hidden');
            document.getElementById('menuCloseIcon')?.classList.add('hidden');
        }

        if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: 'smooth' });

        // 현재 페이지를 주소 해시에 기록 (새로고침 시 같은 페이지 유지)
        if (opts.updateHash !== false && location.hash !== '#' + targetPage) {
            history.pushState(null, '', '#' + targetPage);
        }

        if (targetPage === 'history' && !animatedCountersDone) {
            setTimeout(animateCounters, 150);
            animatedCountersDone = true;
        }

        if (targetPage === 'request') renderRequestBoard();
        if (targetPage === 'experts') renderExpertGrid();
        if (targetPage === 'community') renderCommunityBoard();
    }

    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            if (!target) return;
            const duration = 1600;
            const stepTime = 20;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.innerText = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    counter.innerText = Math.floor(current).toLocaleString();
                }
            }, stepTime);
        });
    }

    pageTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const target = trigger.getAttribute('data-page-target');
            navigateToPage(target);
        });
    });

    // History Year Filter Handling
    const historyFilterBtns = document.querySelectorAll('.history-filter-btn');
    const timelineItems = document.querySelectorAll('.timeline-item');

    historyFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            historyFilterBtns.forEach(b => {
                b.className = "history-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all bg-stone-100 text-slate-600 hover:bg-stone-200";
            });
            btn.className = "history-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all bg-brand-600 text-white shadow-xs";

            timelineItems.forEach(item => {
                const year = item.getAttribute('data-year');
                if (filter === 'all' || year === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Enter key modal dismissal
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const statusModal = document.getElementById('statusModal');
            if (statusModal && !statusModal.classList.contains('hidden')) {
                statusModal.classList.add('hidden');
            }
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const mobileMenu = document.getElementById('mobileMenu');
            const openIcon = document.getElementById('menuOpenIcon');
            const closeIcon = document.getElementById('menuCloseIcon');
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                openIcon.classList.add('hidden');
                closeIcon.classList.remove('hidden');
            } else {
                mobileMenu.classList.add('hidden');
                openIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            }
        });
    }

    // Footer Modals
    document.getElementById('openTermsBtn')?.addEventListener('click', () => document.getElementById('termsModal')?.classList.remove('hidden'));
    document.getElementById('closeTermsModal')?.addEventListener('click', () => document.getElementById('termsModal')?.classList.add('hidden'));
    document.getElementById('confirmTermsModal')?.addEventListener('click', () => document.getElementById('termsModal')?.classList.add('hidden'));

    document.getElementById('openPrivacyBtn')?.addEventListener('click', () => document.getElementById('privacyModal')?.classList.remove('hidden'));
    document.getElementById('closePrivacyModal')?.addEventListener('click', () => document.getElementById('privacyModal')?.classList.add('hidden'));
    document.getElementById('confirmPrivacyModal')?.addEventListener('click', () => document.getElementById('privacyModal')?.classList.add('hidden'));

    document.getElementById('openInquiryBtn')?.addEventListener('click', () => document.getElementById('inquiryModal')?.classList.remove('hidden'));
    document.getElementById('closeInquiryModal')?.addEventListener('click', () => document.getElementById('inquiryModal')?.classList.add('hidden'));
    document.getElementById('closeInquiryBtn')?.addEventListener('click', () => document.getElementById('inquiryModal')?.classList.add('hidden'));

    // Community apply modals
    const applyModal = document.getElementById('applyModal');
    document.querySelectorAll('.open-apply-btn').forEach(btn => {
        btn.addEventListener('click', () => applyModal?.classList.remove('hidden'));
    });
    document.getElementById('closeApplyModal')?.addEventListener('click', () => applyModal?.classList.add('hidden'));
    document.getElementById('openApplyFromLoginBtn')?.addEventListener('click', () => {
        document.getElementById('loginModal')?.classList.add('hidden');
        applyModal?.classList.remove('hidden');
    });

    document.getElementById('communityApplyForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('applyName').value.trim();
        const username = document.getElementById('applyUsername').value.trim();
        const password = document.getElementById('applyPassword').value.trim();
        const email = document.getElementById('applyEmail').value.trim();

        const existingUsers = getStoredUsers();
        const userIndex = existingUsers.findIndex(u => u.username === username);

        const newUser = { username, password, name, email, status: "APPROVED", job: "전문 상담사" };

        if (userIndex >= 0) {
            existingUsers[userIndex] = newUser;
        } else {
            existingUsers.push(newUser);
        }

        userList = existingUsers;
        localStorage.setItem('blink_users_v4', JSON.stringify(userList));

        applyModal.classList.add('hidden');
        document.getElementById('communityApplyForm').reset();
        showStatusModal('가입 신청 완료', `${name} 선생님, 회원 정보 등록이 완료되었습니다. 생성하신 아이디로 로그인해보세요!`, true);
        
        // Pre-fill username field in login form for convenience
        const loginUserField = document.getElementById('loginUsername');
        if (loginUserField) loginUserField.value = username;

        document.getElementById('loginModal')?.classList.remove('hidden');
    });

    // Login Modal & Auth
    const loginModal = document.getElementById('loginModal');
    document.getElementById('openLoginBtn')?.addEventListener('click', () => loginModal?.classList.remove('hidden'));
    document.getElementById('openLoginBtnMobile')?.addEventListener('click', () => loginModal?.classList.remove('hidden'));
    document.getElementById('closeLoginModal')?.addEventListener('click', () => loginModal?.classList.add('hidden'));

    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const uInput = document.getElementById('loginUsername').value.trim();
        const pInput = document.getElementById('loginPassword').value.trim();
        const errorMsg = document.getElementById('loginErrorMsg');

        // Reload fresh user list from local storage
        userList = getStoredUsers();
        const found = userList.find(u => u.username === uInput && u.password === pInput);

        if (found) {
            currentUser = found;
            localStorage.setItem('blink_current_session', JSON.stringify(currentUser));
            if (errorMsg) errorMsg.classList.add('hidden');
            loginModal.classList.add('hidden');
            document.getElementById('loginForm').reset();
            updateAuthHeader();
            showStatusModal('로그인 성공', `${currentUser.name} 선생님, 환영합니다!`, true);
        } else {
            if (errorMsg) {
                errorMsg.innerText = "아이디 또는 비밀번호가 일치하지 않습니다.";
                errorMsg.classList.remove('hidden');
            }
        }
    });

    function updateAuthHeader() {
        const headerAuthArea = document.getElementById('headerAuthArea');
        const mobileAuthArea = document.getElementById('mobileAuthArea');

        if (currentUser) {
            const loggedInUI = `
                <div class="flex items-center gap-2">
                    <div class="px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700 flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span>${escapeBoardText(currentUser.name)} 선생님</span>
                    </div>
                    <button id="logoutBtn" class="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium transition-colors">
                        로그아웃
                    </button>
                </div>
            `;
            if (headerAuthArea) headerAuthArea.innerHTML = loggedInUI;
            if (mobileAuthArea) mobileAuthArea.innerHTML = loggedInUI;

            document.querySelectorAll('#logoutBtn').forEach(btn => {
                btn.addEventListener('click', () => {
                    currentUser = null;
                    localStorage.removeItem('blink_current_session');
                    location.reload();
                });
            });
        }
    }

    // Write Community Post
    const writePostModal = document.getElementById('writePostModal');
    document.getElementById('openWritePostBtn')?.addEventListener('click', () => {
        if (!currentUser) {
            showStatusModal('로그인 필요', '게시글 작성은 로그인 후 이용 가능합니다.', false);
            loginModal?.classList.remove('hidden');
            return;
        }
        writePostModal?.classList.remove('hidden');
    });
    document.getElementById('closeWritePostModal')?.addEventListener('click', () => {
        writePostModal?.classList.add('hidden');
    });

    document.getElementById('createPostForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!currentUser) {
            writePostModal?.classList.add('hidden');
            showStatusModal('로그인 필요', '로그인 세션이 만료되었습니다. 다시 로그인해주세요.', false);
            loginModal?.classList.remove('hidden');
            return;
        }

        const cat = document.getElementById('writeCategory').value;
        const title = document.getElementById('writeTitle').value.trim();
        const body = document.getElementById('writeBody').value.trim();
        const authorName = currentUser.name ? `${currentUser.name.charAt(0)}**` : '익명';

        const newPost = {
            id: `post-${Date.now()}`,
            category: cat,
            title: title,
            body: body,
            author: authorName,
            date: new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date()).replace(/-/g, '.')
        };

        communityPosts.unshift(newPost);
        localStorage.setItem('blink_posts_v12', JSON.stringify(communityPosts));
        writePostModal?.classList.add('hidden');
        document.getElementById('createPostForm').reset();
        showStatusModal('작성 완료', '게시글이 성공적으로 등록되었습니다.', true);
        commCurrentPage = 1;
        renderCommunityBoard();
    });

    // Write Request / Lecture Notice
    const writeRequestModal = document.getElementById('writeRequestModal');
    document.getElementById('openWriteRequestBtn')?.addEventListener('click', () => {
        if (!currentUser) {
            showStatusModal('로그인 필요', '섭외 및 강연 요청서 작성은 로그인 후 이용하실 수 있습니다.', false);
            loginModal?.classList.remove('hidden');
            return;
        }
        writeRequestModal?.classList.remove('hidden');
    });
    document.getElementById('closeWriteReqModal')?.addEventListener('click', () => {
        writeRequestModal?.classList.add('hidden');
    });

    document.getElementById('createRequestForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!currentUser) {
            writeRequestModal?.classList.add('hidden');
            showStatusModal('로그인 필요', '로그인 세션이 만료되었습니다. 로그인 후 등록해주세요.', false);
            loginModal?.classList.remove('hidden');
            return;
        }

        const cat = document.getElementById('writeReqCategory').value;
        const title = document.getElementById('writeReqTitle').value.trim();
        const org = document.getElementById('writeReqOrg').value.trim();
        const dateTime = document.getElementById('writeReqDateTime').value.trim();
        const target = document.getElementById('writeReqTarget').value.trim();
        const fee = '문의 시 협의';
        const qual = document.getElementById('writeReqQual').value.trim();
        const body = document.getElementById('writeReqBody').value.trim();

        const newReq = {
            id: `req-${Date.now()}`,
            category: cat,
            title: title,
            org: org,
            dateTime: dateTime,
            target: target,
            fee: fee,
            qual: qual,
            body: body,
            status: "모집중",
            date: new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Seoul"}).format(new Date()).replace(/-/g, ".")
        };

        requestList = mergeSeasonalRequests([newReq, ...requestList]);
        localStorage.setItem('blink_requests_v13', JSON.stringify(requestList));
        writeRequestModal?.classList.add('hidden');
        document.getElementById('createRequestForm').reset();
        showStatusModal('등록 완료', '전문가 섭외/강연 요청 공고가 성공적으로 등록되었습니다.', true);
        reqCurrentPage = 1;
        renderRequestBoard();
    });

    // Community Category Filter Event Handlers
    const commCatBtns = document.querySelectorAll('.comm-cat-btn');
    commCatBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            commCatBtns.forEach(b => {
                b.className = "comm-cat-btn px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all bg-white text-slate-600 border border-slate-200 hover:bg-slate-100";
            });
            btn.className = "comm-cat-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all bg-brand-600 text-white shadow-xs";
            commCategoryFilter = btn.getAttribute('data-cat') || 'ALL';
            commCurrentPage = 1;
            renderCommunityBoard();
        });
    });

    const commSearchInput = document.getElementById('commSearchInput');
    if (commSearchInput) {
        commSearchInput.addEventListener('input', (e) => {
            commSearchQuery = e.target.value.trim();
            commCurrentPage = 1;
            renderCommunityBoard();
        });
    }

    // Render Community Board
    let activeCommunityPost = null;
    function renderCommunityBoard() {
        const container = document.getElementById('communityPostList');
        if (!container) return;

        const filtered = communityPosts.filter(post => {
            const matchCat = (commCategoryFilter === 'ALL') || (post.category === commCategoryFilter);
            const matchSearch = !commSearchQuery ||
                String(post.title ?? '').toLowerCase().includes(commSearchQuery.toLowerCase()) ||
                String(post.body ?? '').toLowerCase().includes(commSearchQuery.toLowerCase());
            return matchCat && matchSearch;
        });

        const total = filtered.length;
        const totalPages = Math.ceil(total / commPageSize) || 1;
        if (commCurrentPage > totalPages) commCurrentPage = totalPages;
        if (commCurrentPage < 1) commCurrentPage = 1;

        const start = (commCurrentPage - 1) * commPageSize;
        const pagePosts = filtered.slice(start, start + commPageSize);

        document.getElementById('totalPostsCount').innerText = total.toLocaleString();
        document.getElementById('currentPageRange').innerText = total === 0 ? '0' : `${start + 1} - ${Math.min(start + commPageSize, total)}`;

        if (pagePosts.length === 0) {
            container.innerHTML = `<div class="p-12 text-center text-slate-400 text-sm">등록된 게시글이 없습니다.</div>`;
        } else {
            container.innerHTML = pagePosts.map(post => `
                <div class="p-4 sm:p-5 hover:bg-slate-50 transition-colors flex flex-col md:grid md:grid-cols-12 gap-3 items-start md:items-center cursor-pointer group post-row" data-post-id="${escapeBoardText(post.id)}">
                    <div class="md:col-span-2 text-center">
                        <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700">${escapeBoardText(post.category)}</span>
                    </div>
                    <div class="md:col-span-6">
                        <h4 class="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">${escapeBoardText(post.title)}</h4>
                        <p class="text-xs text-slate-500 line-clamp-1 mt-0.5">${escapeBoardText(post.body)}</p>
                    </div>
                    <div class="md:col-span-2 text-xs text-slate-500 text-center">
                        <div>${escapeBoardText(post.author)}</div>
                        <div class="text-[10px] text-slate-400 font-en mt-0.5">${escapeBoardText(post.date)}</div>
                    </div>
                    <div class="md:col-span-2 text-center">
                        <span class="text-xs font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 px-3 py-1 rounded-full border border-brand-200 transition-colors cursor-pointer trigger-chat-btn">1:1 대화</span>
                    </div>
                </div>
            `).join('');
        }

        renderPaginationControls('commPaginationButtons', totalPages, commCurrentPage, (p) => {
            commCurrentPage = p;
            renderCommunityBoard();
        });

        document.querySelectorAll('.post-row').forEach(row => {
            row.addEventListener('click', (e) => {
                if (e.target.closest('.trigger-chat-btn')) {
                    e.stopPropagation();
                    activeCommunityPost = communityPosts.find(item => item.id === row.getAttribute('data-post-id')) || null;
                    handleChatRequest();
                    return;
                }

                const pid = row.getAttribute('data-post-id');
                const p = communityPosts.find(item => item.id === pid);
                if (p) {
                    activeCommunityPost = p;
                    document.getElementById('detailPostCategory').innerText = p.category;
                    document.getElementById('detailPostCategory').className = "px-2.5 py-0.5 rounded-full font-bold text-xs bg-brand-100 text-brand-800";
                    document.getElementById('detailPostDate').innerText = p.date || '';
                    document.getElementById('detailPostTitle').innerText = p.title;
                    document.getElementById('detailPostAuthor').innerText = `${p.author} 선생님`;
                    document.getElementById('detailPostBody').innerText = p.body;
                    document.getElementById('postDetailModal').classList.remove('hidden');
                }
            });
        });
    }

    function handleChatRequest() {
        if (!currentUser) {
            document.getElementById('postDetailModal')?.classList.add('hidden');
            showStatusModal('로그인 필요', '동료 상담사와의 1:1 비공개 대화 요청은 로그인 후 이용 가능합니다.', false);
            document.getElementById('loginModal')?.classList.remove('hidden');
            return;
        }
        document.getElementById('postDetailModal')?.classList.add('hidden');
        showStatusModal('1:1 비공개 대화 안내', '1:1 비공개 채팅 요청은 상담사 회원만 이용할 수 있습니다. 채팅 연결 기능은 현재 준비 중입니다.', false);
    }

    document.getElementById('triggerChatRequestBtn')?.addEventListener('click', handleChatRequest);
    document.getElementById('closePostDetailModal')?.addEventListener('click', () => document.getElementById('postDetailModal').classList.add('hidden'));
    document.getElementById('closePostDetailBtn')?.addEventListener('click', () => document.getElementById('postDetailModal').classList.add('hidden'));

    // Apply only submitted filters; pagination uses the same search.
    document.getElementById('expertSearchForm')?.addEventListener('submit', event => {
        event.preventDefault();
        appliedExpertFilters = {
            topic: document.getElementById('expertTopicFilter')?.value || 'ALL',
            region: document.getElementById('expertRegionFilter')?.value || 'ALL',
            keyword: (document.getElementById('expertSearchInput')?.value || '').trim()
        };
        expCurrentPage = 1;
        renderExpertGrid();
    });

    // Render Experts Directory
    function renderExpertGrid() {
        const container = document.getElementById('expertGridContainer');
        if (!container) return;

        const filtered = filterExperts(initialExperts, appliedExpertFilters);

        const summary = document.getElementById('expertSearchSummary');
        if (summary) summary.textContent = '검색 결과: ' + filtered.length.toLocaleString() + '명';

        const total = filtered.length;
        const totalPages = Math.ceil(total / expPageSize) || 1;
        if (expCurrentPage > totalPages) expCurrentPage = totalPages;
        if (expCurrentPage < 1) expCurrentPage = 1;

        const start = (expCurrentPage - 1) * expPageSize;
        const pageExperts = filtered.slice(start, start + expPageSize);

        document.getElementById('totalExpertsCount').innerText = total.toLocaleString();
        document.getElementById('currentExpRange').innerText = total === 0 ? '0' : `${start + 1} - ${Math.min(start + expPageSize, total)}`;

        if (pageExperts.length === 0) {
            container.innerHTML = `<div class="col-span-full py-12 text-center text-slate-400 text-sm bg-warm-50 rounded-2xl border border-dashed border-slate-200">검색 조건에 일치하는 전문가 프로필이 없습니다.</div>`;
            renderPaginationControls('expPaginationButtons', 1, 1, () => {});
            return;
        }

        container.innerHTML = pageExperts.map(exp => `
            <div class="bg-white rounded-2xl p-6 border border-stone-200/90 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                    <div class="flex items-center gap-3 mb-4">
                        <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-600 to-sky-500 text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-md">
                            ${exp.name.charAt(0)}
                        </div>
                        <div>
                            <h3 class="font-bold text-slate-900 text-base">${exp.name} 선생님</h3>
                            <p class="text-xs text-brand-600 font-semibold mt-0.5">${exp.job}</p>
                        </div>
                    </div>
                    <div class="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl mb-4 border border-slate-100">
                        <div><strong class="text-slate-800">전문 분야:</strong> ${exp.topicText}</div>
                        <div><strong class="text-slate-800">활동 지역:</strong> ${exp.regionText}</div>
                    </div>
                    <p class="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">${exp.bio}</p>
                </div>
                <button data-exp-id="${exp.id}" class="open-exp-detail-btn w-full py-2.5 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs border border-brand-200 transition-colors flex items-center justify-center gap-1.5">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                    <span>선생님께 1:1 섭외 대화 신청</span>
                </button>
            </div>
        `).join('');

        renderPaginationControls('expPaginationButtons', totalPages, expCurrentPage, (p) => {
            expCurrentPage = p;
            renderExpertGrid();
        });

        document.querySelectorAll('.open-exp-detail-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const eid = btn.getAttribute('data-exp-id');
                const exp = initialExperts.find(e => e.id === eid);
                if (!exp) return;
                activeExpertDetail = exp;
                document.getElementById('expModalAvatar').innerText = exp.name.charAt(0);
                document.getElementById('expModalName').innerText = `${exp.name} 선생님`;
                document.getElementById('expModalJob').innerText = exp.job;
                document.getElementById('expModalTopic').innerText = exp.topicText;
                document.getElementById('expModalRegion').innerText = exp.regionText;
                document.getElementById('expModalBio').innerText = exp.bio;
                document.getElementById('expertDetailModal').classList.remove('hidden');
            });
        });
    }

    document.getElementById('closeExpertDetailModal')?.addEventListener('click', () => document.getElementById('expertDetailModal').classList.add('hidden'));
    document.getElementById('expContactTriggerBtn')?.addEventListener('click', () => {
        if (!currentUser) {
            document.getElementById('expertDetailModal').classList.add('hidden');
            showStatusModal('로그인 필요', '1:1 섭외 대화 신청은 로그인 후 이용 가능합니다.', false);
            loginModal?.classList.remove('hidden');
            return;
        }
        document.getElementById('expertDetailModal').classList.add('hidden');
        if (!activeExpertDetail?.id || !currentUser.username) {
            showStatusModal('문의 안내', '전문가를 다시 선택하거나 로그인 후 이용해주세요.', false);
            return;
        }
        try {
            const key = 'blink_local_expert_inquiries_v1';
            const saved = JSON.parse(localStorage.getItem(key) || '[]');
            if (!Array.isArray(saved)) throw Error('Invalid inquiry storage');
            const duplicate = saved.some(item => item && item.expertId === activeExpertDetail.id && item.username === currentUser.username);
            if (!duplicate) {
                saved.push({expertId: activeExpertDetail.id, username: currentUser.username, createdAt: new Date().toISOString()});
                localStorage.setItem(key, JSON.stringify(saved));
            }
            showStatusModal('문의 접수 완료', duplicate ? '이미 문의가 접수되었습니다.' : '문의가 접수되었습니다.', true);
        } catch (_) {
            showStatusModal('문의 접수 실패', '문의 기록을 저장하지 못했습니다. 다시 시도해주세요.', false);
        }
    });

    // Render Request Board
    function renderRequestBoard() {
        const container = document.getElementById('requestPostContainer');
        if (!container) return;

        const total = requestList.length;
        const totalPages = Math.ceil(total / reqPageSize) || 1;
        if (reqCurrentPage > totalPages) reqCurrentPage = totalPages;
        if (reqCurrentPage < 1) reqCurrentPage = 1;

        const start = (reqCurrentPage - 1) * reqPageSize;
        const pageItems = orderChristmasMarket(requestList, reqPageSize).slice(start, start + reqPageSize);

        document.getElementById('totalRequestsCount').innerText = total.toLocaleString();
        document.getElementById('currentReqRange').innerText = total === 0 ? '0' : `${start + 1} - ${Math.min(start + reqPageSize, total)}`;

        container.innerHTML = pageItems.map(item => {
            if (item.isChristmasMarket) {
                return `
                <div class="relative overflow-hidden rounded-2xl p-5 shadow-md hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer req-item-card" style="background:linear-gradient(145deg,#fffaf0,#f0f7ef);border:2px solid #28633d" data-req-id="${escapeBoardText(item.id)}">
                    <div>
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-3"><span style="background:#28633d;color:white;padding:4px 9px;border-radius:8px;font-size:11px;font-weight:bold">${christmasMarketActive() ? '🎄 추천 / 행사 공지' : '행사 종료'}</span><span style="color:#a32332;font-weight:bold;font-size:12px">🎅🏻 SPECIAL MAIL</span></div>
                        <h3 style="color:#a32332;font-weight:800;font-size:17px">🎄 SANTA MARKET OPEN!</h3>
                        <p style="color:#28633d;font-weight:700;margin:6px 0">산타가 보낸 아주 특별한 초대장</p>
                        <p class="text-xs text-slate-700 leading-relaxed">웰컴푸드 · 산타사주 · 스노우볼 · 키링 · 나노블럭 · 특별전시</p>
                        <p style="color:#a32332;font-weight:700;font-size:12px;margin-top:12px">🎁 12.21~12.24 · 15:00~21:00</p>
                        <p class="text-xs text-slate-700 mt-1">📍 광주 미술관 (동구 예술길 29)</p>
                    </div>
                    <div class="pt-3 mt-3 flex justify-between gap-2 text-xs" style="border-top:1px solid #c9b47b"><span>2026.12.14</span><span style="color:#28633d;font-weight:bold">행사 상세 보기 &rarr;</span></div>
                </div>`;
            }
            if (item.isSeasonal) {
                const ended = santaRecruitmentStatus() === '마감완료';
                return `
                <div class="relative overflow-hidden rounded-2xl p-5 border-2 border-green-700 shadow-md hover:shadow-lg transition-all flex flex-col justify-between group cursor-pointer req-item-card" style="background:linear-gradient(135deg,#fffaf0,#f3f8ee)" data-req-id="${escapeBoardText(item.id)}">
                    <div class="absolute top-0 right-0 text-3xl pointer-events-none" aria-hidden="true">🎀</div>
                    <div>
                        <div class="flex items-center justify-between mb-3 pr-5 gap-2">
                            <span class="px-2.5 py-1 rounded-lg text-xs font-bold text-white" style="background:#3a8249">[추천/공지]</span>
                            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-700 text-white">${ended ? '마감완료' : '모집중 · 12.03까지'}</span>
                        </div>
                        <h3 class="font-extrabold text-slate-900 text-base mb-2">${escapeBoardText(item.title)}</h3>
                        <div class="relative">
                            <p class="text-sm font-extrabold text-red-700">🎄 SANTA VILLAGE OPEN!</p>
                            <p class="text-sm font-bold text-red-700 mb-2">산타가 보낸 아주 특별한 초대장</p>
                            <p class="text-xs text-slate-700 leading-relaxed pr-12">올겨울, 산타빌리지에서 함께할 산타를 모집합니다.<br>방문객에게 따뜻한 크리스마스 추억을 선물해주세요!<br>모집 마감: 12.03 (목)</p>
                            <span class="absolute right-0 bottom-0 text-3xl pointer-events-none" aria-hidden="true">🎄🎁</span>
                        </div>
                        <p class="text-xs font-bold text-green-800 mt-3 mb-3">📍 전남광주특별통합시 동구 동명동 블러디커스터드</p>
                    </div>
                    <div class="pt-3 border-t border-green-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span class="text-slate-600 font-en">2026.12.05 (토) 14:00~20:00</span>
                        <span class="text-green-800 font-extrabold group-hover:underline">공고 상세 보기 &rarr;</span>
                    </div>
                </div>`;
            }
            if (item.isFeatured) {
                const ddayInfo = calculateDDay();
                return `
                <div class="bg-gradient-to-br from-lime-50 via-emerald-50/60 to-lime-100/40 rounded-2xl p-5 border-2 border-lime-400 shadow-md hover:shadow-lg transition-all flex flex-col justify-between group cursor-pointer req-item-card relative" data-req-id="${escapeBoardText(item.id)}">
                    <div>
                        <div class="flex items-center justify-between mb-3">
                            <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-lime-600 text-white">[추천/공지]</span>
                            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white animate-pulse">${ddayInfo.text}</span>
                        </div>
                        <h3 class="font-extrabold text-slate-900 group-hover:text-lime-700 transition-colors text-base mb-2">${escapeBoardText(item.title)}</h3>
                        <p class="text-xs font-bold text-lime-800 mb-3">${escapeBoardText(item.isExample ? String(item.org || '').replace(/^가상\s+/, '') : item.org)}</p>
                    </div>
                    <div class="pt-3 border-t border-lime-200 flex items-center justify-between text-xs">
                        <span class="text-slate-500 font-en">${escapeBoardText(item.date)}</span>
                        <span class="text-lime-700 font-extrabold group-hover:underline">공고 상세 보기 &rarr;</span>
                    </div>
                </div>
                `;
            }
            return `
            <div class="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer req-item-card" data-req-id="${escapeBoardText(item.id)}">
                <div>
                    <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200">[${escapeBoardText(item.category)}]</span>
                    <h3 class="font-bold text-slate-900 group-hover:text-brand-600 transition-colors text-base my-2 line-clamp-2">${escapeBoardText(item.title)}</h3>
                    <p class="text-xs font-semibold text-brand-700 mb-3">${escapeBoardText(item.isExample ? String(item.org || '').replace(/^가상\s+/, '') : item.org)}</p>
                </div>
                <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span class="text-slate-400 font-en">${escapeBoardText(item.date)}</span>
                    <span class="text-brand-600 font-bold group-hover:underline">상세 조건 확인 &rarr;</span>
                </div>
            </div>
            `;
        }).join('');

        renderPaginationControls('reqPaginationButtons', totalPages, reqCurrentPage, (p) => {
            reqCurrentPage = p;
            renderRequestBoard();
        });

        document.querySelectorAll('.req-item-card').forEach(card => {
            card.addEventListener('click', () => {
                const rid = card.getAttribute('data-req-id');
                const item = requestList.find(r => r.id === rid);
                if (!item) return;
                activeReqDetail = item;
                document.getElementById('reqDetailBadge').innerText = `[${item.category}]`;
                document.getElementById('reqDetailBadge').className = "inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 bg-brand-100 text-brand-800";
                document.getElementById('reqDetailTitle').innerText = item.title;
                document.getElementById('reqDetailOrg').innerText = `요청 기관: ${item.org}`;
                document.getElementById('reqDetailDateTime').innerText = item.dateTime;
                document.getElementById('reqDetailTarget').innerText = item.target || "상세 협의";
                document.getElementById('reqDetailFee').innerText = '문의 시 협의';
                document.getElementById('applyForReqBtn')?.classList.toggle('hidden', Boolean(item.isChristmasMarket || (item.isSeasonal && santaRecruitmentStatus() === '마감완료')));
                if (item.isSeasonal) document.getElementById('reqDetailBadge').className = "inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 bg-green-100 text-green-800";
                document.getElementById('reqDetailQual').innerText = item.qual || "자격 조건 문의";
                const detailBody = document.getElementById('reqDetailBody');
                detailBody.innerText = item.body;
                detailBody.style.color = item.isChristmasMarket ? '#28633d' : '';
                if (item.isChristmasMarket) document.getElementById('reqDetailBadge').style.backgroundColor = '#f8e5e5';
                else document.getElementById('reqDetailBadge').style.backgroundColor = '';
                document.getElementById('requestDetailModal').classList.remove('hidden');
            });
        });
    }

    document.getElementById('closeReqDetailModal')?.addEventListener('click', () => document.getElementById('requestDetailModal').classList.add('hidden'));
    document.getElementById('closeReqDetailBtn')?.addEventListener('click', () => document.getElementById('requestDetailModal').classList.add('hidden'));
    document.getElementById('applyForReqBtn')?.addEventListener('click', () => {
        document.getElementById('requestDetailModal').classList.add('hidden');
        if (!currentUser) {
            showStatusModal('로그인 필요', '강연 및 섭외 요청 문의는 로그인 후 이용하실 수 있습니다.', false);
            loginModal?.classList.remove('hidden');
            return;
        }
        if (!activeReqDetail?.id) {
            showStatusModal('문의 안내', '공고를 다시 선택해주세요.', false);
            return;
        }
        if (activeReqDetail.isSeasonal && santaRecruitmentStatus() === '마감완료') {
            showStatusModal('모집 마감', '산타빌리지 산타 모집이 마감되었습니다.', false);
            renderRequestBoard();
            return;
        }
        try {
            const key = 'blink_local_inquiries_v1';
            const saved = JSON.parse(localStorage.getItem(key) || '[]');
            if (!Array.isArray(saved)) throw Error('Invalid inquiry storage');
            const duplicate = saved.some(item => item && item.requestId === activeReqDetail.id && item.username === currentUser.username);
            if (!duplicate) {
                saved.push({requestId: activeReqDetail.id, username: currentUser.username, createdAt: new Date().toISOString()});
                localStorage.setItem(key, JSON.stringify(saved));
            }
            showStatusModal('문의 접수 완료', duplicate ? '이미 문의가 접수되었습니다.' : '문의가 접수되었습니다.', true);
        } catch (_) {
            showStatusModal('문의 접수 실패', '문의 기록을 저장하지 못했습니다. 다시 시도해주세요.', false);
        }
    });

    function renderPaginationControls(containerId, totalPages, currentPage, onPageClick) {
        const btnContainer = document.getElementById(containerId);
        if (!btnContainer) return;

        const chunkSize = 10;
        const currentChunk = Math.floor((currentPage - 1) / chunkSize);
        const startPage = currentChunk * chunkSize + 1;
        const endPage = Math.min(startPage + chunkSize - 1, totalPages);

        let html = '';
        if (currentChunk > 0) {
            html += `<button data-p="1" class="page-goto-btn px-2 py-1 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold">&laquo; 처음</button>`;
        }

        html += `<button data-p="${Math.max(1, currentPage - 1)}" class="page-goto-btn px-2.5 py-1 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 ${currentPage === 1 ? 'opacity-40 cursor-not-allowed' : ''} text-xs font-bold">이전</button>`;

        for (let p = startPage; p <= endPage; p++) {
            if (p === currentPage) {
                html += `<button class="w-8 h-8 rounded-lg bg-brand-600 text-white font-bold text-xs">${p}</button>`;
            } else {
                html += `<button data-p="${p}" class="page-goto-btn w-8 h-8 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-xs">${p}</button>`;
            }
        }

        html += `<button data-p="${Math.min(totalPages, currentPage + 1)}" class="page-goto-btn px-2.5 py-1 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 ${currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : ''} text-xs font-bold">다음</button>`;

        if (endPage < totalPages) {
            html += `<button data-p="${totalPages}" class="page-goto-btn px-2 py-1 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold">끝 &raquo;</button>`;
        }

        btnContainer.innerHTML = html;

        btnContainer.querySelectorAll('.page-goto-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetP = parseInt(btn.getAttribute('data-p'));
                if (targetP && targetP !== currentPage) {
                    onPageClick(targetP);
                }
            });
        });
    }

    function showStatusModal(title, message, isSuccess = true) {
        document.getElementById('statusTitle').innerText = title;
        document.getElementById('statusBody').innerText = message;
        const statusIcon = document.getElementById('statusIcon');

        if (isSuccess) {
            statusIcon.className = "w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center bg-emerald-100 text-emerald-600";
            statusIcon.innerHTML = `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`;
        } else {
            statusIcon.className = "w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center bg-rose-100 text-rose-600";
            statusIcon.innerHTML = `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0"/></svg>`;
        }

        document.getElementById('statusModal').classList.remove('hidden');
    }

    document.getElementById('closeStatusModal')?.addEventListener('click', () => {
        document.getElementById('statusModal').classList.add('hidden');
    });

    renderCommunityBoard();
    renderRequestBoard();

    // 새로고침 / 직접 접속 시 해시에 맞는 페이지 복원
    const initialPage = location.hash.replace('#', '');
    if (initialPage && initialPage !== 'home' && pageViews[initialPage]) {
        navigateToPage(initialPage, { scroll: false, updateHash: false });
    }

    // 뒤로가기 / 앞으로가기 대응
    window.addEventListener('hashchange', () => {
        const page = location.hash.replace('#', '');
        navigateToPage(pageViews[page] ? page : 'home', { updateHash: false });
    });
});
