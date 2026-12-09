import { DESIGNS, useDesign } from '../../contexts/DesignContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './DesignSwitch.css';

// 문서형 ↔ 쇼케이스 디자인을 바꾸는 토글 (두 디자인의 헤더·사이드바에 함께 쓴다)
function DesignSwitch({ className = '' }) {
  const { design, setDesign } = useDesign();
  const { t } = useLanguage();

  return (
    <div className={`design-switch ${className}`.trim()} role="group" aria-label={t.design.label}>
      {DESIGNS.map((name) => (
        <button
          key={name}
          type="button"
          className={`design-switch__option${design === name ? ' is-active' : ''}`}
          aria-pressed={design === name}
          onClick={() => setDesign(name)}
        >
          {t.design[name]}
        </button>
      ))}
    </div>
  );
}

export default DesignSwitch;
