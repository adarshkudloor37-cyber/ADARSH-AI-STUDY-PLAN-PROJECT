import React, { useRef, useState } from 'react';
import { Link, LinkProps } from 'react-router-dom';

export type GlassVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
export type GlassSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

const VARIANT_CLASSES: Record<GlassVariant, string> = {
  primary: 'glass-btn glass-btn-primary',
  secondary: 'glass-btn glass-btn-secondary',
  ghost: 'glass-btn glass-btn-ghost',
  danger: 'glass-btn glass-btn-danger',
  success: 'glass-btn glass-btn-success',
};

const SIZE_CLASSES: Record<GlassSize, string> = {
  xs: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  sm: 'px-3.5 py-2 text-xs rounded-xl gap-2',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3.5 text-sm rounded-2xl gap-2',
  icon: 'h-9 w-9 p-0 rounded-xl justify-center',
};

export function getGlassButtonClass(
  variant: GlassVariant = 'secondary',
  size: GlassSize = 'md',
  className = '',
): string {
  return `${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} inline-flex items-center justify-center font-semibold whitespace-nowrap select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 focus-visible:ring-offset-2 ${className}`;
}

function useLiquidGlassInteraction() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(1);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const handleClickRipple = (event: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.9;
    const id = nextId.current++;
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
    const y = event.clientY ? event.clientY - rect.top : rect.height / 2;

    setRipples((prev) => [...prev.slice(-2), { id, x, y, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 640);
  };

  const rippleNodes = ripples.map((ripple) => (
    <span
      key={ripple.id}
      aria-hidden="true"
      className="glass-btn-ripple"
      style={{
        left: ripple.x,
        top: ripple.y,
        width: ripple.size,
        height: ripple.size,
      }}
    />
  ));

  return { handleMouseMove, handleClickRipple, rippleNodes };
}

interface BaseGlassProps {
  variant?: GlassVariant;
  size?: GlassSize;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

export type GlassButtonProps = BaseGlassProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export const GlassButton: React.FC<GlassButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  onMouseMove,
  onClick,
  disabled,
  children,
  ...rest
}) => {
  const { handleMouseMove, handleClickRipple, rippleNodes } = useLiquidGlassInteraction();

  return (
    <button
      type={type}
      disabled={disabled}
      onMouseMove={(event) => {
        if (!disabled) handleMouseMove(event);
        onMouseMove?.(event);
      }}
      onClick={(event) => {
        if (!disabled) handleClickRipple(event);
        onClick?.(event);
      }}
      className={`${getGlassButtonClass(variant, size, className)} ${fullWidth ? 'w-full' : ''}`}
      {...rest}
    >
      {rippleNodes}
      {children}
    </button>
  );
};

export type GlassLinkProps = BaseGlassProps &
  Omit<LinkProps, 'className' | 'children'>;

export const GlassLink: React.FC<GlassLinkProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  onMouseMove,
  onClick,
  children,
  ...rest
}) => {
  const { handleMouseMove, handleClickRipple, rippleNodes } = useLiquidGlassInteraction();

  return (
    <Link
      onMouseMove={(event) => {
        handleMouseMove(event);
        onMouseMove?.(event);
      }}
      onClick={(event) => {
        handleClickRipple(event);
        onClick?.(event);
      }}
      className={`${getGlassButtonClass(variant, size, className)} ${fullWidth ? 'w-full' : ''}`}
      {...rest}
    >
      {rippleNodes}
      {children}
    </Link>
  );
};

export type GlassAnchorProps = BaseGlassProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>;

export const GlassAnchor: React.FC<GlassAnchorProps> = ({
  variant = 'secondary',
  size = 'md',
  fullWidth = false,
  className = '',
  onMouseMove,
  onClick,
  children,
  ...rest
}) => {
  const { handleMouseMove, handleClickRipple, rippleNodes } = useLiquidGlassInteraction();

  return (
    <a
      onMouseMove={(event) => {
        handleMouseMove(event);
        onMouseMove?.(event);
      }}
      onClick={(event) => {
        handleClickRipple(event);
        onClick?.(event);
      }}
      className={`${getGlassButtonClass(variant, size, className)} ${fullWidth ? 'w-full' : ''}`}
      {...rest}
    >
      {rippleNodes}
      {children}
    </a>
  );
};
