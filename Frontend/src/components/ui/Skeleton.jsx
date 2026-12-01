import React from 'react';

export const Skeleton = ({
  width = 'w-full',
  height = 'h-4',
  rounded = 'rounded-md',
  className = '',
  count = 1,
}) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`animate-pulse bg-slate-200 dark:bg-slate-700 ${width} ${height} ${rounded} ${className} ${
            index > 0 ? 'mt-2' : ''
          }`}
        />
      ))}
    </>
  );
};

export default Skeleton;
