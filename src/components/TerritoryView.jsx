import { useState } from 'react'

const DUMMY_POSTS = {
  '음식·맛집': [
    { id: 1, title: '성수동 브런치 카페 5곳', author: '먹보', likes: 42, subtopic: '카페', time: '2시간 전' },
    { id: 2, title: '혼밥하기 좋은 라멘집 추천', author: '라멘러버', likes: 31, subtopic: '라멘', time: '4시간 전' },
    { id: 3, title: '제철 재료로 만드는 파스타 레시피', author: '홈쿡', likes: 28, subtopic: '레시피', time: '어제' },
    { id: 4, title: '강남 오마카세 후기', author: '미식가', likes: 67, subtopic: '오마카세', time: '어제' },
    { id: 5, title: '편의점 조합 꿀조합 모음', author: '야식러', likes: 89, subtopic: '편의점', time: '2일 전' },
  ],
  '문화·예술': [
    { id: 1, title: '국립현대미술관 현재 전시 리뷰', author: '아트러버', likes: 54, subtopic: '전시', time: '1시간 전' },
    { id: 2, title: '인디밴드 공연 후기 — 홍대 클럽', author: '공연덕후', likes: 37, subtopic: '공연', time: '3시간 전' },
    { id: 3, title: '올해 읽은 소설 베스트 7', author: '북클럽', likes: 61, subtopic: '문학', time: '어제' },
    { id: 4, title: '영화 <패스트 라이브즈> 다시 보기', author: '시네필', likes: 45, subtopic: '영화', time: '어제' },
    { id: 5, title: '독립영화 추천 — 국내 단편 모음', author: '필름메이커', likes: 29, subtopic: '영화', time: '3일 전' },
  ],
  '여행': [
    { id: 1, title: '오사카 3박4일 완벽 루트', author: '여행자K', likes: 93, subtopic: '일본', time: '30분 전' },
    { id: 2, title: '제주 동쪽 드라이브 코스', author: '제주러버', likes: 55, subtopic: '국내', time: '5시간 전' },
    { id: 3, title: '유럽 배낭여행 예산 정리', author: '배낭러', likes: 71, subtopic: '유럽', time: '어제' },
    { id: 4, title: '방콕 혼자 여행 — 안전 팁', author: '솔로트래블러', likes: 44, subtopic: '동남아', time: '2일 전' },
  ],
  '일상·감성': [
    { id: 1, title: '퇴근 후 루틴 만들기', author: '저녁형인간', likes: 38, subtopic: '루틴', time: '1시간 전' },
    { id: 2, title: '혼자 사는 사람의 공간 꾸미기', author: '1인가구', likes: 62, subtopic: '인테리어', time: '어제' },
    { id: 3, title: '봄비 내리는 날의 기록', author: '감성사진', likes: 29, subtopic: '사진', time: '3일 전' },
  ],
  '패션·뷰티': [
    { id: 1, title: '올봄 무채색 코디 방법', author: '스타일리스트', likes: 47, subtopic: '코디', time: '2시간 전' },
    { id: 2, title: '선크림 텍스처 비교 — 5종 실사용', author: '스킨케어', likes: 83, subtopic: '스킨케어', time: '어제' },
    { id: 3, title: '빈티지 숍 탐방 기록 — 이태원', author: '빈티지헌터', likes: 36, subtopic: '빈티지', time: '2일 전' },
  ],
  '운동·건강': [
    { id: 1, title: '헬스 입문 3개월 후기', author: '뉴비바벨', likes: 74, subtopic: '헬스', time: '1시간 전' },
    { id: 2, title: '러닝 페이스 늘리는 법', author: '5k러너', likes: 41, subtopic: '러닝', time: '어제' },
    { id: 3, title: '홈트레이닝 루틴 — 기구 없이', author: '홈트족', likes: 58, subtopic: '홈트', time: '2일 전' },
  ],
  '독서·글쓰기': [
    { id: 1, title: '벤야민 읽기 — 아케이드 프로젝트 입문', author: '철학독자', likes: 22, subtopic: '철학', time: '3시간 전' },
    { id: 2, title: '시 쓰기 시작한 계기', author: '시인지망생', likes: 31, subtopic: '시', time: '어제' },
    { id: 3, title: '논문 쓰다 깨달은 글쓰기 팁', author: '대학원생', likes: 45, subtopic: '글쓰기', time: '2일 전' },
  ],
}

const TERRITORY_COLORS = {
  '음식·맛집': '#e8524a',
  '문화·예술': '#7b6fc4',
  '여행': '#4a9fd4',
  '일상·감성': '#a0a096',
  '패션·뷰티': '#d4687a',
  '운동·건강': '#e07b3a',
  '독서·글쓰기': '#5a9a6a',
}

const TERRITORY_BG = {
  '음식·맛집': '#fff5f4',
  '문화·예술': '#f5f3ff',
  '여행': '#f0f8ff',
  '일상·감성': '#f8f8f6',
  '패션·뷰티': '#fff0f3',
  '운동·건강': '#fff7f0',
  '독서·글쓰기': '#f2faf4',
}

export default function TerritoryView({ territory, posts, onAddPost, onBack }) {
  const territoryPosts = posts|| DUMMY_POSTS[territory.name] || []
  const subtopics = ['전체', ...new Set(territoryPosts.map(p => p.subtopic))]
  const [activeTab, setActiveTab] = useState('전체')
  const [liked, setLiked] = useState({})
  const [composerOpen, setComposerOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('작성자')
  const [subtopic, setSubtopic] = useState('')
  const [body, setBody] = useState('')
  const handleSubmit = () => {
    if (!title.trim() || !author.trim()) return;

    onAddPost?.(territory.name, {
      title: title.trim(),
      author: author.trim(),
      subtopic: subtopic.trim() || '기타',
      body: body.trim(),
    });

    setTitle('');
    setAuthor('');
    setSubtopic('');
    setBody('');
    setComposerOpen(false);
    setActiveTab('전체');
  };
  const filtered =
  activeTab === '전체'
    ? territoryPosts
    : territoryPosts.filter(p => p.subtopic === activeTab)
  const color = TERRITORY_COLORS[territory.name] || '#888'
  const bg = TERRITORY_BG[territory.name] || '#fafaf8'

  return (
    <div style={{
      minHeight: '100vh',
      background: bg,
      fontFamily: "'Pretendard', 'Apple SD Gothic Neo', sans-serif",
      color: '#1a1a1a',
    }}>
      {/* 헤더 */}
      <div style={{
        background: '#fff',
        borderBottom: `3px solid ${color}`,
        padding: '0 28px',
        display: 'flex',
        alignItems: 'center',
        height: 60,
        gap: 16,
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      }}>
        <button
          onClick={onBack}
          style={{
            background: '#f3f3f1', border: 'none', color: '#555',
            cursor: 'pointer', fontSize: 13, fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: 5,
            padding: '6px 12px', borderRadius: 999,
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#eaeae8'}
          onMouseLeave={e => e.currentTarget.style.background = '#f3f3f1'}
        >
          ← 지도로
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 10, height: 10, borderRadius: 3,
            background: color, flexShrink: 0,
          }} />
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.03em', color: '#111' }}>
            {territory.name}
          </span>
          <span style={{
            background: color + '1a', color,
            fontSize: 12, fontWeight: 700,
            padding: '3px 9px', borderRadius: 999,
          }}>
            +{territory.growth}% 성장 중
          </span>
        </div>
      </div>

      {/* 서브토픽 탭 */}
      <div style={{
        background: '#fff',
        display: 'flex', gap: 8, padding: '14px 28px',
        borderBottom: '1px solid #ebebea',
        overflowX: 'auto',
      }}>
        {subtopics.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '7px 16px',
              borderRadius: 999,
              border: 'none',
              background: activeTab === tab ? color : '#f3f3f1',
              color: activeTab === tab ? '#fff' : '#666',
              fontSize: 13, cursor: 'pointer',
              fontWeight: activeTab === tab ? 700 : 500,
              whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
              boxShadow: activeTab === tab ? `0 2px 8px ${color}44` : 'none',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 게시글 목록 */}
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '20px 24px' }}>

        {/* 상단 글쓰기 유도 */}
        <div
           onClick={() => setComposerOpen(prev => !prev)}
           style={{
          background: '#fff',
          border: `1.5px dashed ${color}66`,
          borderRadius: 12,
          padding: '14px 18px',
          marginBottom: 20,
          display: 'flex', alignItems: 'center', gap: 12,
          cursor: 'pointer', color: '#aaa', fontSize: 14,
          transition: 'border-color 0.15s',
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = color}
          onMouseLeave={e => e.currentTarget.style.borderColor = `${color}66`}
        >
          <div style={{
            width: 32, height: 32, borderRadius: 999,
            background: color + '18', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: 16, color,
          }}>✏️</div>
          <span style={{ flex: 1 }}>{territory.name} 관련 이야기를 나눠보세요</span>
          <span style={{
            background: color, color: '#fff',
            padding: '5px 14px', borderRadius: 999,
            fontSize: 12, fontWeight: 700,
          }}>{composerOpen ? '닫기' : '글쓰기'}</span>
        </div>
        {composerOpen && (
          <div style={{
            background: '#fff',
            borderRadius: 14,
            padding: 18,
            marginBottom: 20,
            boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
            border: '1px solid #f0f0ee',
            display: 'grid',
            gap: 12,
          }}>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="글 제목"
              style={{
                border: '1px solid #e7e5df',
                borderRadius: 10,
                padding: '12px 14px',
                fontSize: 14,
                outline: 'none',
              }}
            />
        
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <input
                value={author}
                onChange={e => setAuthor(e.target.value)}
                placeholder="작성자"
                style={{
                  border: '1px solid #e7e5df',
                  borderRadius: 10,
                  padding: '12px 14px',
                  fontSize: 14,
                  outline: 'none',
                }}
              />
              <input
                value={subtopic}
                onChange={e => setSubtopic(e.target.value)}
                placeholder="서브토픽 예: 카페, 영화, 러닝"
                style={{
                  border: '1px solid #e7e5df',
                  borderRadius: 10,
                  padding: '12px 14px',
                  fontSize: 14,
                  outline: 'none',
                }}
              />
            </div>
        
            <textarea
              value={body}
              onChange={e => setBody(e.target.value)}
              placeholder="내용을 적어보세요"
              rows={5}
              style={{
                border: '1px solid #e7e5df',
                borderRadius: 10,
                padding: '12px 14px',
                fontSize: 14,
                outline: 'none',
                resize: 'vertical',
                lineHeight: 1.6,
              }}
            />
        
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                style={{
                  border: 'none',
                  background: '#f3f3f1',
                  color: '#666',
                  padding: '10px 14px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                style={{
                  border: 'none',
                  background: color,
                  color: '#fff',
                  padding: '10px 16px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                등록
              </button>
            </div>
          </div>
        )}
        {/* 게시글 카드들 */}
        {filtered.map((post) => {
         const currentLikes = liked[post.id] ? (post.likes || 0) + 1 : (post.likes || 0)
          const currentViews = post.views || 0
          const postScore = currentViews + currentLikes * 3

         return (
           <div
            key={post.id}
            style={{
              background: '#fff',
              borderRadius: 14,
              padding: '18px 20px',
              marginBottom: 10,
              cursor: 'pointer',
              boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
              border: '1px solid #f0f0ee',
              transition: 'box-shadow 0.15s, transform 0.12s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.10)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.05)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <span style={{
                  display: 'inline-block',
                  background: color + '15', color,
                  fontSize: 11, fontWeight: 700,
                  padding: '2px 9px', borderRadius: 999,
                  marginBottom: 9, letterSpacing: '0.01em',
                }}>
                  {post.subtopic}
                </span>
                <div style={{
                  fontSize: 15, fontWeight: 700,
                  lineHeight: 1.45, color: '#111',
                  marginBottom: 8,
                }}>
                  <div style={{ fontSize: 12, color: '#777', display: 'flex', gap: 10, marginBottom: 8 }}>
                  <span>조회 {currentViews}</span>
                  <span>영향력 {postScore}</span>
                  </div>
                  {post.title}
                </div>
                <div style={{ fontSize: 12, color: '#aaa', display: 'flex', gap: 10 }}>
                  <span style={{ color: '#888', fontWeight: 500 }}>{post.author}</span>
                  <span>{post.time}</span>
                </div>
              </div>

              {/* 좋아요 버튼 */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setLiked(prev => ({ ...prev, [post.id]: !prev[post.id] }))
                }}
                style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: 2, minWidth: 38,
                  background: liked[post.id] ? color + '15' : '#f8f8f6',
                  border: liked[post.id] ? `1px solid ${color}44` : '1px solid #eee',
                  borderRadius: 10, padding: '8px 6px',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
              >
                <span style={{ fontSize: 15, lineHeight: 1 }}>
                  {liked[post.id] ? '❤️' : '🤍'}
                </span>
                <span style={{
                  fontSize: 11, fontWeight: 600,
                  color: liked[post.id] ? color : '#aaa',
                }}>
                  {currentLikes}
                </span>
              </button>
            </div>
            </div>
         )
        })}
      </div>
    </div>
  )
}