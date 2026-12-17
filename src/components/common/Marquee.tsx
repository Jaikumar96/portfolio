import React from 'react';

interface MarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  bgClass?: string;
  textClass?: string;
}

const Marquee: React.FC<MarqueeProps> = ({
  items,
  direction = 'left',
  bgClass = 'bg-neo-yellow dark:bg-neo-yellow text-black',
  textClass = 'font-display font-black uppercase text-sm sm:text-base tracking-wider',
}) => {
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className={`w-full overflow-hidden border-y-[3px] border-black dark:border-white py-3 ${bgClass} select-none shadow-[0px_4px_0px_#000]`}>
      <div
        className={`flex whitespace-nowrap gap-8 w-max ${
          direction === 'left' ? 'animate-marquee' : 'animate-marquee [animation-direction:reverse]'
        }`}
      >
        {repeatedItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-6">
            <span className={textClass}>{item}</span>
            <span className="text-xl">⚡</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
