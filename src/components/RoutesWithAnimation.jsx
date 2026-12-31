import { useEffect, lazy, Suspense } from 'react';
import { useLocation, Routes, Route } from 'react-router';
import Home from '../views/Home';
import Navbar from './Navbar';

export const preloadProjectPage = () => import('../views/ProjectPage');
const ProjectPage = lazy(preloadProjectPage);

function RoutesWithAnimation() {
    const location = useLocation();

    useEffect(() => {
        if (location.pathname === "/") {
            const savedScroll = sessionStorage.getItem("scrollPosition");
            if (savedScroll) {
                requestAnimationFrame(() => {
                    window.scrollTo(0, parseInt(savedScroll, 10));
                });
            }
            return () => {
                sessionStorage.setItem("scrollPosition", String(window.scrollY));
            };
        } else {
            window.scrollTo(0, 0);
        }
    }, [location.pathname]);

    return (
        <div className="min-h-screen flex flex-col bg-lightMode-bg dark:bg-darkMode-bg text-lightMode-text dark:text-darkMode-text">
            <Navbar />
            <div key={location.pathname} className="flex-1 animate-page-enter">
                <Suspense
                    fallback={
                        <div className="max-w-4xl mx-auto px-5 sm:px-6 py-20 text-sm font-mono text-lightMode-text_muted dark:text-darkMode-text_muted">
                            Loading...
                        </div>
                    }
                >
                    <Routes location={location}>
                        <Route path="/" element={<Home />} />
                        <Route path="/project/:id" element={<ProjectPage />} />
                    </Routes>
                </Suspense>
            </div>
        </div>
    );
}

export default RoutesWithAnimation;
