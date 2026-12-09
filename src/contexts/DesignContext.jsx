import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// 메인 화면 디자인: 'docs'(문서형, 기본) 또는 'showcase'(3D 사원증이 있는 기존 디자인)
// 고른 디자인은 브라우저에 기억해, 상세 페이지에 갔다 돌아와도 그대로 보여준다
// eslint-disable-next-line react-refresh/only-export-components
export const DESIGNS = ['docs', 'showcase'];
const DEFAULT_DESIGN = 'docs';
const STORAGE_KEY = 'portfolio-design';

const DesignContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useDesign = () => useContext(DesignContext);

function readSavedDesign() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return DESIGNS.includes(saved) ? saved : DEFAULT_DESIGN;
  } catch {
    return DEFAULT_DESIGN;
  }
}

export function DesignProvider({ children }) {
  const [design, setDesign] = useState(readSavedDesign);

  useEffect(() => {
    // 문서형은 배경색이 달라서 body에도 표시해 둔다 (스크롤 끝의 여백 색까지 맞추기 위해)
    document.body.dataset.design = design;
    try {
      window.localStorage.setItem(STORAGE_KEY, design);
    } catch {
      // 저장이 막힌 브라우저에서는 이번 방문 동안만 기억한다
    }
  }, [design]);

  const value = useMemo(() => ({ design, setDesign }), [design]);

  return <DesignContext.Provider value={value}>{children}</DesignContext.Provider>;
}
