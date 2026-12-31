import { useState } from 'react';

const Tooltip = ({ children, content }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <div>{children}</div>

            <span
                role="tooltip"
                className={`pointer-events-none whitespace-nowrap absolute text-xs font-medium rounded-none px-2.5 py-1 z-50 transition-all duration-150 ease-out -top-2 left-1/2 -translate-x-1/2 bg-slate-900 text-slate-50 dark:bg-slate-800 dark:text-slate-100 border border-slate-700/60 shadow-md ${
                    isOpen ? 'opacity-100 -translate-y-7' : 'opacity-0 -translate-y-5'
                }`}
            >
                {content}
            </span>
        </div>
    );
};

export default Tooltip;
