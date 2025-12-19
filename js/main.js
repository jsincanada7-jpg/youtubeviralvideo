// 전역 변수
let youtubeData = [];
let trendsData = [];

// 탭 전환 기능
document.addEventListener('DOMContentLoaded', function() {
    // 탭 버튼 이벤트
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // 유튜브 검색 버튼
    document.getElementById('yt-search-btn').addEventListener('click', searchYouTube);

    // 유튜브 다운로드 버튼
    document.getElementById('yt-download-btn').addEventListener('click', downloadYouTubeData);

    // 트렌드 검색 버튼
    document.getElementById('trend-search-btn').addEventListener('click', searchTrends);

    // 트렌드 다운로드 버튼
    document.getElementById('trend-download-btn').addEventListener('click', downloadTrendsData);
});

// 탭 전환 함수
function switchTab(tabName) {
    // 모든 탭 비활성화
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // 선택된 탭 활성화
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-section`).classList.add('active');
}

// ===== 유튜브 바이럴 검색 =====

async function searchYouTube() {
    const country = document.getElementById('yt-country').value;
    const category = document.getElementById('yt-category').value;
    const period = document.getElementById('yt-period').value;
    const sort = document.getElementById('yt-sort').value;
    const minViews = document.getElementById('yt-min-views').value;
    const maxResults = document.getElementById('yt-max-results').value;

    // 로딩 표시
    showLoading('yt');

    try {
        // 무료 방법: YouTube RSS Feed와 샘플 데이터 조합 사용
        // 실제 API 키가 없으므로 데모 데이터를 생성합니다
        youtubeData = generateYouTubeSampleData(country, category, maxResults, minViews);
        
        // 정렬 적용
        sortYouTubeData(sort);

        // 결과 표시
        displayYouTubeResults();

        // 다운로드 버튼 활성화
        document.getElementById('yt-download-btn').disabled = false;

    } catch (error) {
        showError('yt', '데이터를 불러오는 중 오류가 발생했습니다.');
        console.error('YouTube search error:', error);
    }

    // 로딩 숨기기
    hideLoading('yt');
}

// 유튜브 샘플 데이터 생성 (실제 환경에서는 API 사용)
function generateYouTubeSampleData(country, category, maxResults, minViews) {
    const countryNames = {
        'KR': '한국',
        'US': '미국',
        'JP': '일본',
        'GB': '영국',
        'DE': '독일',
        'FR': '프랑스',
        'CA': '캐나다',
        'AU': '호주'
    };

    const categoryNames = {
        '10': '음악',
        '20': '게임',
        '17': '스포츠',
        '24': '엔터테인먼트',
        '1': '영화 & 애니메이션',
        '22': '브이로그',
        '23': '코미디',
        '26': '뉴스 & 정치',
        '28': '과학 & 기술'
    };

    const sampleTitles = [
        '🔥 지금 가장 핫한 바이럴 영상',
        '💯 반드시 봐야 할 인기 영상',
        '🌟 화제의 트렌드 영상',
        '✨ 놓치면 후회할 영상',
        '🎯 지금 뜨고 있는 인기 콘텐츠',
        '🚀 급상승 중인 바이럴 영상',
        '💫 화제의 신규 영상',
        '⭐ 인기 급상승 콘텐츠',
        '🎬 지금 가장 핫한 영상',
        '🔔 꼭 봐야 할 추천 영상'
    ];

    const sampleChannels = [
        '인기 채널 A', '트렌드 채널 B', '바이럴 채널 C', 
        '핫이슈 채널', '화제 채널', '인기급상승 채널',
        '메가 채널', '프리미엄 채널', '베스트 채널', '탑 채널'
    ];

    const data = [];
    const resultsCount = parseInt(maxResults);
    const minViewsNum = minViews ? parseInt(minViews) : 100000;

    for (let i = 0; i < resultsCount; i++) {
        const views = Math.floor(Math.random() * 5000000) + minViewsNum;
        const likes = Math.floor(views * (Math.random() * 0.1 + 0.02));
        const comments = Math.floor(views * (Math.random() * 0.01 + 0.001));
        
        const categoryName = category ? categoryNames[category] : '일반';
        const titleSuffix = category ? ` - ${categoryName}` : '';
        
        data.push({
            id: `video${i + 1}`,
            title: `[${countryNames[country]}] ${sampleTitles[i % sampleTitles.length]}${titleSuffix} #${i + 1}`,
            channel: sampleChannels[i % sampleChannels.length],
            thumbnail: `https://via.placeholder.com/320x180/667eea/ffffff?text=Video+${i + 1}`,
            views: views,
            likes: likes,
            comments: comments,
            publishedAt: getRandomDate(),
            duration: getRandomDuration(),
            url: `https://youtube.com/watch?v=sample${i + 1}`,
            country: countryNames[country],
            category: categoryName
        });
    }

    return data;
}

// 랜덤 날짜 생성
function getRandomDate() {
    const now = new Date();
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date(now - daysAgo * 24 * 60 * 60 * 1000);
    return date;
}

// 랜덤 재생시간 생성
function getRandomDuration() {
    const minutes = Math.floor(Math.random() * 20) + 1;
    const seconds = Math.floor(Math.random() * 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// 유튜브 데이터 정렬
function sortYouTubeData(sortBy) {
    switch(sortBy) {
        case 'viewCount':
            youtubeData.sort((a, b) => b.views - a.views);
            break;
        case 'likeCount':
            youtubeData.sort((a, b) => b.likes - a.likes);
            break;
        case 'commentCount':
            youtubeData.sort((a, b) => b.comments - a.comments);
            break;
        case 'date':
            youtubeData.sort((a, b) => b.publishedAt - a.publishedAt);
            break;
    }
}

// 유튜브 결과 표시
function displayYouTubeResults() {
    const resultsContainer = document.getElementById('yt-results');
    
    if (youtubeData.length === 0) {
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <p>검색 결과가 없습니다.</p>
            </div>
        `;
        return;
    }

    let html = '<div class="video-grid">';
    
    youtubeData.forEach(video => {
        html += `
            <div class="video-card">
                <div class="video-thumbnail">
                    <img src="${video.thumbnail}" alt="${video.title}">
                    <div class="video-duration">${video.duration}</div>
                </div>
                <div class="video-info">
                    <h3 class="video-title">${video.title}</h3>
                    <p class="video-channel"><i class="fas fa-user-circle"></i> ${video.channel}</p>
                    <div class="video-stats">
                        <span class="stat-item">
                            <i class="fas fa-eye"></i>
                            ${formatNumber(video.views)}
                        </span>
                        <span class="stat-item">
                            <i class="fas fa-thumbs-up"></i>
                            ${formatNumber(video.likes)}
                        </span>
                        <span class="stat-item">
                            <i class="fas fa-comment"></i>
                            ${formatNumber(video.comments)}
                        </span>
                    </div>
                    <a href="${video.url}" target="_blank" class="video-link">
                        <i class="fab fa-youtube"></i> 영상 보기
                    </a>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    resultsContainer.innerHTML = html;
}

// ===== 구글 트렌드 검색 =====

async function searchTrends() {
    const country = document.getElementById('trend-country').value;
    const category = document.getElementById('trend-category').value;
    const period = document.getElementById('trend-period').value;

    // 로딩 표시
    showLoading('trend');

    try {
        // 구글 트렌드 샘플 데이터 생성 (실제로는 API 사용)
        trendsData = generateTrendsSampleData(country, category);

        // 결과 표시
        displayTrendsResults();

        // 다운로드 버튼 활성화
        document.getElementById('trend-download-btn').disabled = false;

    } catch (error) {
        showError('trend', '데이터를 불러오는 중 오류가 발생했습니다.');
        console.error('Trends search error:', error);
    }

    // 로딩 숨기기
    hideLoading('trend');
}

// 트렌드 샘플 데이터 생성
function generateTrendsSampleData(country, category) {
    const countryNames = {
        'KR': '한국',
        'US': '미국',
        'JP': '일본',
        'GB': '영국',
        'DE': '독일',
        'FR': '프랑스',
        'CA': '캐나다',
        'AU': '호주'
    };

    const trendKeywords = [
        '인공지능 기술', '메타버스 플랫폼', '전기차 시장',
        'K-팝 아이돌', '블록체인 투자', '스트리밍 서비스',
        '반도체 산업', '우주 탐사', '친환경 에너지',
        '게임 신작', '인플루언서 마케팅', '디지털 화폐',
        '로봇 기술', '가상현실 게임', '스마트홈',
        '건강식품', '온라인 쇼핑', '배달 서비스',
        '원격 근무', '전자상거래'
    ];

    const data = [];
    const resultsCount = 20;

    for (let i = 0; i < resultsCount; i++) {
        const traffic = Math.floor(Math.random() * 1000000) + 50000;
        const change = (Math.random() * 200 - 50).toFixed(1);
        
        data.push({
            rank: i + 1,
            keyword: `${trendKeywords[i % trendKeywords.length]} ${i + 1}`,
            traffic: traffic,
            change: parseFloat(change),
            country: countryNames[country],
            searchUrl: `https://www.google.com/search?q=${encodeURIComponent(trendKeywords[i % trendKeywords.length])}`
        });
    }

    return data;
}

// 트렌드 결과 표시
function displayTrendsResults() {
    const resultsContainer = document.getElementById('trend-results');
    
    if (trendsData.length === 0) {
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <p>검색 결과가 없습니다.</p>
            </div>
        `;
        return;
    }

    let html = `
        <div class="alert alert-info">
            <i class="fas fa-info-circle"></i>
            <span>총 <strong>${trendsData.length}개</strong>의 트렌드 키워드를 찾았습니다.</span>
        </div>
        <div class="trend-grid">
    `;
    
    trendsData.forEach(trend => {
        const changeColor = trend.change >= 0 ? '#11998e' : '#e74c3c';
        const changeIcon = trend.change >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
        
        html += `
            <div class="trend-card">
                <span class="trend-rank">#${trend.rank}</span>
                <div class="trend-info">
                    <h3 class="trend-title">${trend.keyword}</h3>
                    <p class="trend-traffic">
                        <i class="fas fa-chart-line"></i>
                        검색량: ${formatNumber(trend.traffic)} 
                        <span style="color: ${changeColor}; margin-left: 8px;">
                            <i class="fas ${changeIcon}"></i>
                            ${Math.abs(trend.change)}%
                        </span>
                    </p>
                </div>
                <a href="${trend.searchUrl}" target="_blank" class="trend-link">
                    <i class="fas fa-search"></i> 검색
                </a>
            </div>
        `;
    });
    
    html += '</div>';
    resultsContainer.innerHTML = html;
}

// ===== 엑셀 다운로드 기능 =====

function downloadYouTubeData() {
    if (youtubeData.length === 0) {
        alert('다운로드할 데이터가 없습니다.');
        return;
    }

    // 엑셀용 데이터 변환
    const excelData = youtubeData.map((video, index) => ({
        '순위': index + 1,
        '제목': video.title,
        '채널': video.channel,
        '조회수': video.views,
        '좋아요': video.likes,
        '댓글': video.comments,
        '재생시간': video.duration,
        '국가': video.country,
        '카테고리': video.category,
        '업로드일': formatDate(video.publishedAt),
        'URL': video.url
    }));

    // 워크시트 생성
    const ws = XLSX.utils.json_to_sheet(excelData);
    
    // 열 너비 설정
    ws['!cols'] = [
        { wch: 6 },  // 순위
        { wch: 50 }, // 제목
        { wch: 20 }, // 채널
        { wch: 12 }, // 조회수
        { wch: 12 }, // 좋아요
        { wch: 12 }, // 댓글
        { wch: 10 }, // 재생시간
        { wch: 10 }, // 국가
        { wch: 15 }, // 카테고리
        { wch: 12 }, // 업로드일
        { wch: 40 }  // URL
    ];

    // 워크북 생성
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '유튜브 바이럴 영상');

    // 파일 다운로드
    const fileName = `유튜브_바이럴_영상_${getCurrentDateString()}.xlsx`;
    XLSX.writeFile(wb, fileName);
}

function downloadTrendsData() {
    if (trendsData.length === 0) {
        alert('다운로드할 데이터가 없습니다.');
        return;
    }

    // 엑셀용 데이터 변환
    const excelData = trendsData.map(trend => ({
        '순위': trend.rank,
        '키워드': trend.keyword,
        '검색량': trend.traffic,
        '변화율(%)': trend.change,
        '국가': trend.country,
        '검색 URL': trend.searchUrl
    }));

    // 워크시트 생성
    const ws = XLSX.utils.json_to_sheet(excelData);
    
    // 열 너비 설정
    ws['!cols'] = [
        { wch: 6 },  // 순위
        { wch: 30 }, // 키워드
        { wch: 15 }, // 검색량
        { wch: 12 }, // 변화율
        { wch: 10 }, // 국가
        { wch: 50 }  // URL
    ];

    // 워크북 생성
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '구글 트렌드');

    // 파일 다운로드
    const fileName = `구글_트렌드_${getCurrentDateString()}.xlsx`;
    XLSX.writeFile(wb, fileName);
}

// ===== 유틸리티 함수 =====

// 숫자 포맷팅
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// 날짜 포맷팅
function formatDate(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 현재 날짜 문자열
function getCurrentDateString() {
    const now = new Date();
    return formatDate(now).replace(/-/g, '');
}

// 로딩 표시
function showLoading(type) {
    document.getElementById(`${type}-loading`).style.display = 'block';
    document.getElementById(`${type}-results`).style.display = 'none';
}

// 로딩 숨기기
function hideLoading(type) {
    document.getElementById(`${type}-loading`).style.display = 'none';
    document.getElementById(`${type}-results`).style.display = 'block';
}

// 에러 표시
function showError(type, message) {
    const resultsContainer = document.getElementById(`${type}-results`);
    resultsContainer.innerHTML = `
        <div class="alert alert-error">
            <i class="fas fa-exclamation-circle"></i>
            <span>${message}</span>
        </div>
    `;
}
