import React from 'react';

interface SvgIconProps {
  name: string;
  color?: string;
  className?: string;
  width?: string | number;
  height?: string | number;
}

/**
 * SvgIcon component that renders SVG icons from the sprite sheet
 */
export const SvgIcon: React.FC<SvgIconProps> = ({
  name,
  color,
  className = '',
  width = '1em',
  height = '1em'
}) => {
  return (
    <svg
      className={`icon ${className}`}
      aria-hidden="true"
      width={width}
      height={height}
      fill={color}
    >
      <use href={`#icon-${name}`} />
    </svg>
  );
};

export default SvgIcon; 