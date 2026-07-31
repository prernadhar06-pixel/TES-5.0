// ============================================================
// SectionHeading — Reusable section title with eyebrow tag
// ============================================================
import './SectionHeading.css';

const SectionHeading = ({
  tag,            // eyebrow text above heading
  title,          // main heading (can include JSX for gradient spans)
  subtitle,       // optional subtitle paragraph
  align = 'left', // 'left' | 'center'
  className = '',
}) => {
  return (
    <div className={`section-heading section-heading--${align} ${className}`}>
      {tag && <span className="section-tag">{tag}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
