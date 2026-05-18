import { useEffect, useMemo, useState } from 'react'

const SLIDES = [
  {
    eyebrow: 'REGION',
    title: '관심사와 신뢰가 영토처럼 보이는 커뮤니티',
    body: '이곳에서는 사람의 활동이 단순한 피드가 아니라 하나의 지도로 쌓입니다. 무엇에 오래 머물렀는지, 어디에서 영향력이 생기는지가 영토처럼 드러납니다.',
    accent: '#e24b4b',
  },
  {
    eyebrow: 'TERRITORY',
    title: '큰 영토 안에는 더 작은 하위 영토가 있습니다',
    body: '예를 들어 문화·예술 안에서도 영화, 음악, 전시 같은 세부 영역이 다시 살아납니다. 작지만 사람이 많이 모인 주제는 더 큰 영토로 자라날 수 있습니다.',
    accent: '#8b7fc4',
  },
  {
    eyebrow: 'EXPLORE',
    title: '영토를 누르면 그 안의 글과 사람을 탐색합니다',
    body: '지도는 장식이 아니라 탐색 도구입니다. 관심 있는 영역을 클릭하면 그 안에서 올라오는 글, 반응, 분위기를 바로 볼 수 있습니다.',
    accent: '#7aa0c4',
  },
  {
    eyebrow: 'PROFILE',
    title: '활동이 쌓이면 내 프로필에도 지도가 생깁니다',
    body: '내가 어디에서 오래 쓰고 읽고 반응했는지가 개인 영토로 남습니다. 팔로워 수보다 어떤 세계를 점유하고 있는지가 더 중요해집니다.',
    accent: '#8fa87a',
  },
]

export default function IntroOverlay({ isOpen, onClose }) {
  const [page, setPage] = useState(0)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'ArrowRight') setPage((p) => Math.min(p + 1, SLIDES.length - 1))
      if (e.key === 'ArrowLeft') setPage((p) => Math.max(p - 1, 0))
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen) setPage(0)
  }, [isOpen])

  const slide = useMemo(() => SLIDES[page], [page])
  if (!isOpen) return null

  const isLast = page === SLIDES.length - 1

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-overlay-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.72)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          width: 'min(720px, 100%)',
          minHeight: 440,
          borderRadius: 24,
          background: 'linear-gradient(180deg, #181818 0%, #111 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
          position: 'relative',
          overflow: 'hidden',
          color: '#ece9e1',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 320,
            height: 320,
            borderRadius: '50%',
            background: `${slide.accent}22`,
            filter: 'blur(24px)',
            top: -80,
            right: -80,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 220,
            height: 220,
            borderRadius: '50%',
            background: `${slide.accent}18`,
            filter: 'blur(20px)',
            bottom: -60,
            left: -40,
          }}
        />

        <button
          onClick={onClose}
          aria-label="소개 닫기"
          style={{
            position: 'absolute',
            top: 18,
            right: 18,
            width: 36,
            height: 36,
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.04)',
            color: '#aaa',
            cursor: 'pointer',
            fontSize: 18,
          }}
        >
          ×
        </button>

        <div style={{ padding: '40px 34px 24px 34px', display: 'flex', flexDirection: 'column', minHeight: 440 }}>
          <div style={{ marginBottom: 28 }}>
            <div
              style={{
                display: 'inline-flex',
                padding: '6px 10px',
                borderRadius: 999,
                background: `${slide.accent}20`,
                color: slide.accent,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.08em',
                marginBottom: 18,
              }}
            >
              {slide.eyebrow}
            </div>

            <h2
              id="intro-overlay-title"
              style={{
                fontSize: 'clamp(28px, 4vw, 42px)',
                lineHeight: 1.12,
                letterSpacing: '-0.04em',
                margin: 0,
                maxWidth: 560,
              }}
            >
              {slide.title}
            </h2>
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
            <p
              style={{
                fontSize: 'clamp(15px, 2vw, 18px)',
                lineHeight: 1.75,
                color: '#b8b5af',
                maxWidth: 560,
                margin: 0,
              }}
            >
              {slide.body}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginTop: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {SLIDES.map((item, idx) => (
                <button
                  key={item.title}
                  aria-label={`${idx + 1}번 페이지로 이동`}
                  onClick={() => setPage(idx)}
                  style={{
                    width: idx === page ? 26 : 8,
                    height: 8,
                    borderRadius: 999,
                    border: 'none',
                    background: idx === page ? item.accent : 'rgba(255,255,255,0.18)',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                onClick={onClose}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#8d8b86',
                  cursor: 'pointer',
                  fontSize: 14,
                  padding: '10px 12px',
                }}
              >
                건너뛰기
              </button>

              {page > 0 && (
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  style={{
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.04)',
                    color: '#ddd',
                    borderRadius: 12,
                    cursor: 'pointer',
                    fontSize: 14,
                    padding: '10px 14px',
                  }}
                >
                  이전
                </button>
              )}

              {!isLast ? (
                <button
                  onClick={() => setPage((p) => Math.min(SLIDES.length - 1, p + 1))}
                  style={{
                    border: 'none',
                    background: slide.accent,
                    color: '#fff',
                    borderRadius: 12,
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: 700,
                    padding: '10px 16px',
                    boxShadow: `0 8px 24px ${slide.accent}33`,
                  }}
                >
                  다음
                </button>
              ) : (
                <button
                  onClick={onClose}
                  style={{
                    border: 'none',
                    background: slide.accent,
                    color: '#fff',
                    borderRadius: 12,
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: 700,
                    padding: '10px 16px',
                    boxShadow: `0 8px 24px ${slide.accent}33`,
                  }}
                >
                  시작하기
                </button>
              )}
            </div>
          </div>

          <div style={{ marginTop: 14, fontSize: 12, color: '#6f6d68' }}>
            {page + 1} / {SLIDES.length}
          </div>
        </div>
      </div>
    </div>
  )
}