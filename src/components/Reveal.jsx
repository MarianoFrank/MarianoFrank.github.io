import { useEffect, useRef, useState } from "react";

const Reveal = ({ children, className = "", delay = 0 }) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined") {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{
                transitionDuration: "550ms",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                transitionDelay: delay ? `${delay}ms` : undefined,
            }}
            className={`transition-[opacity,transform] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 will-change-[opacity,transform]"
            } ${className}`}
        >
            {children}
        </div>
    );
};

export default Reveal;
