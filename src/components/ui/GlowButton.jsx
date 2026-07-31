// ============================================================
// GlowButton — Primary CTA button component
// ============================================================
import './GlowButton.css';

const GlowButton = ({
  children,
  variant = 'primary',   // 'primary' | 'secondary'
  size = 'md',           // 'sm' | 'md' | 'lg'
  href,                  // renders as <a> if provided
  icon,                  // optional icon element (right side)
  iconLeft,              // optional icon element (left side)
  className = '',
  onClick,
  disabled = false,
  ...props
}) => {
  const classes = [
    'glow-btn',
    `glow-btn--${variant}`,
    size !== 'md' ? `glow-btn--${size}` : '',
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {iconLeft && <span className="glow-btn__icon">{iconLeft}</span>}
      {children}
      {icon && <span className="glow-btn__icon">{icon}</span>}
    </>
  );

  if (href && !disabled) {
    return (
      <a href={href} className={classes} onClick={onClick} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} disabled={disabled} {...props}>
      {content}
    </button>
  );
};

export default GlowButton;
