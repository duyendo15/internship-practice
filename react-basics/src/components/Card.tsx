import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
};

function Card({ children }: CardProps) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '16px',
        marginBottom: '12px',
      }}
    >
      {children}
    </div>
  );
}

export default Card;
