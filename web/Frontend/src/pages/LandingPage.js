import React, { useEffect } from 'react';
// In a real project, you would install these libraries via npm/yarn.
// For this demo, we'll load them dynamically from a CDN.

const LandingPage = () => {
    
    // This useEffect hook runs once after the component mounts.
    // It's where we'll initialize our animation libraries.
    useEffect(() => {
        const loadScript = (src, onLoad) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = onLoad;
            document.body.appendChild(script);
            return script;
        };

        const aosScript = loadScript("https://unpkg.com/aos@2.3.1/dist/aos.js", () => {
            if (window.AOS) {
                window.AOS.init({
                    duration: 1200,
                    once: true,
                    offset: 100,
                });
            }
        });

        const typedScript = loadScript("https://cdn.jsdelivr.net/npm/typed.js@2.0.12", () => {
            if (window.Typed && document.getElementById('typed-headline')) {
                 new window.Typed('#typed-headline', {
                    strings: ["Your Cute & Smart <span class='text-primary'>Financial Partner.</span>"],
                    typeSpeed: 70,
                    showCursor: false,
                    loop: false,
                });
            }
        });

        const tiltScript = loadScript("https://cdn.jsdelivr.net/npm/vanilla-tilt@1.7.2/dist/vanilla-tilt.min.js", () => {
            if (window.VanillaTilt) {
                window.VanillaTilt.init(document.querySelectorAll(".feature-card, .about-card, .faq-card, .footer-card"), {
                    max: 10,
                    speed: 600,
                    glare: true,
                    "max-glare": 0.1,
                });
            }
        });
        
        // Event listeners for interactive components
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        const savingSlider = document.getElementById('daily-saving');
        const faqItems = document.querySelectorAll('.faq-item');

        const handleMobileMenu = () => mobileMenu.classList.toggle('hidden');
        
        if (mobileMenuButton) {
            mobileMenuButton.addEventListener('click', handleMobileMenu);
        }

        const handleSavingSlider = (e) => {
            const savingAmountDisplay = document.getElementById('saving-amount-display');
            const yearlyTotalDisplay = document.getElementById('yearly-total');
            const piggyBank = document.getElementById('piggy-bank-svg');
            const resultCard = document.getElementById('result-card');
            
            const dailyAmount = parseInt(e.target.value);
            const maxAmount = parseInt(e.target.max);
            const yearlyAmount = dailyAmount * 365;
            
            if(savingAmountDisplay) savingAmountDisplay.textContent = `${dailyAmount.toLocaleString()} UGX`;
            if(yearlyTotalDisplay) yearlyTotalDisplay.textContent = `${yearlyAmount.toLocaleString()} UGX`;
            
            const scale = 1 + (dailyAmount / maxAmount) * 0.5;
            if(piggyBank) piggyBank.style.transform = `scale(${scale})`;

            if(resultCard) {
                resultCard.classList.add('scale-105');
                setTimeout(() => {
                    resultCard.classList.remove('scale-105');
                }, 300);
            }
        };

        if (savingSlider) {
            savingSlider.addEventListener('input', handleSavingSlider);
        }

        const handleFaqClick = (item) => {
            const isOpen = item.classList.contains('open');
            faqItems.forEach(i => i.classList.remove('open'));
            if (!isOpen) {
                item.classList.add('open');
            }
        };

        faqItems.forEach(item => {
            const button = item.querySelector('button');
            if (button) {
                button.addEventListener('click', () => handleFaqClick(item));
            }
        });


        // Cleanup function to remove scripts and event listeners when component unmounts
        return () => {
            if (aosScript.parentNode) document.body.removeChild(aosScript);
            if (typedScript.parentNode) document.body.removeChild(typedScript);
            if (tiltScript.parentNode) document.body.removeChild(tiltScript);
            if (mobileMenuButton) mobileMenuButton.removeEventListener('click', handleMobileMenu);
            if (savingSlider) savingSlider.removeEventListener('input', handleSavingSlider);
            faqItems.forEach(item => {
                const button = item.querySelector('button');
                if (button) button.removeEventListener('click', () => handleFaqClick(item));
            });
        }

    }, []);

    return (
        <div className="bg-gray-50 text-gray-800 overflow-x-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
            {/* Header Section */}
            <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
                 <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <a href="#home" className="text-2xl font-bold text-primary">Mali Hub</a>
                    <div className="hidden md:flex items-center space-x-6">
                        <a href="#features" className="text-gray-600 hover:text-primary transition duration-300">Features</a>
                        <a href="#calculator" className="text-gray-600 hover:text-primary transition duration-300">Calculator</a>
                        <a href="#about" className="text-gray-600 hover:text-primary transition duration-300">About Us</a>
                        <a href="#faq" className="text-gray-600 hover:text-primary transition duration-300">FAQ</a>
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        <a href="#" className="text-gray-600 hover:text-primary font-medium transition duration-300">Login</a>
                        <a href="#" className="bg-primary text-white px-5 py-2 rounded-full shadow-md hover:bg-primary-dark transition duration-300">Sign Up</a>
                    </div>
                    <div className="md:hidden">
                        <button id="mobile-menu-button" className="text-gray-600 hover:text-primary focus:outline-none">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                        </button>
                    </div>
                </nav>
                 <div id="mobile-menu" className="md:hidden hidden px-6 pb-4 space-y-2">
                    <a href="#features" className="block text-gray-600 hover:text-primary transition duration-300">Features</a>
                    <a href="#calculator" className="block text-gray-600 hover:text-primary transition duration-300">Calculator</a>
                    <a href="#about" className="block text-gray-600 hover:text-primary transition duration-300">About Us</a>
                    <a href="#faq" className="block text-gray-600 hover:text-primary transition duration-300">FAQ</a>
                    <div className="border-t pt-4 space-y-2">
                         <a href="#" className="block text-gray-600 hover:text-primary font-medium transition duration-300">Login</a>
                        <a href="#" className="block bg-primary text-white text-center px-4 py-2 rounded-full shadow-md hover:bg-primary-dark transition duration-300">Sign Up</a>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main>
                {/* Hero Section */}
                <section className="animated-gradient pt-20 pb-16 md:pt-28 md:pb-24">
                    <div className="container mx-auto px-6 text-center">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                            <span id="typed-headline">Your Cute & Smart <span className='text-primary'>Financial Partner.</span></span>
                        </h1>
                        <p data-aos="fade-up" data-aos-delay="200" className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                            Mali Hub helps you track, pay, save, and invest your money with friendly tools. Go from basic budgeting to long-term wealth creation, all in one place.
                        </p>
                        <div data-aos="fade-up" data-aos-delay="400" className="mt-10">
                            <a href="#" className="bg-primary text-white px-8 py-4 rounded-full shadow-lg text-lg font-semibold hover:bg-primary-dark transition duration-300 transform hover:scale-105">
                                Get Started for Free
                            </a>
                        </div>
                        <div data-aos="fade-up" data-aos-delay="500" className="mt-8 flex justify-center items-center space-x-4">
                            <a href="#" className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition duration-300">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M19.665 16.335c-.71 2.23-2.48 4.21-4.22 4.21-1.21 0-2.02-.73-3.23-.73-.98 0-1.95.7-3.22.7-1.78 0-3.61-1.88-4.32-4.07-.93-2.85.12-5.97 2.3-7.9 1.1-.98 2.3-1.57 3.72-1.57 1.25 0 2.23.67 3.15.67.88 0 1.9-.72 3.28-.67 1.6-.05 3.03.88 3.93 2.2.33.48.57 1.03.73 1.58-.02.01-.5 0-1.4.04zM15.135 4.815c.8-.93 1.3-2.23 1.15-3.52-.95.05-2.23.62-3.03 1.55-.73.85-1.4 2.13-1.25 3.43.98.1 2.28-.55 3.13-1.46z"/></svg>
                                <div>
                                    <p className="text-xs">Download on the</p>
                                    <p className="text-lg font-semibold">App Store</p>
                                </div>
                            </a>
                            <a href="#" className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition duration-300">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M21.53,10.26,5.15,1.55a1.3,1.3,0,0,0-1.9,1.13V21.32a1.3,1.3,0,0,0,1.9,1.13l16.38-8.71A1.3,1.3,0,0,0,21.53,10.26ZM6.45,20.09V3.91L18.8,12Z"/></svg>
                                <div>
                                    <p className="text-xs">GET IT ON</p>
                                    <p className="text-lg font-semibold">Google Play</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </section>
                
                {/* How It Works Section */}
                <section id="how-it-works" className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-gray-900">How Mali Hub Works</h2>
                            <p data-aos="fade-up" data-aos-delay="100" className="mt-4 text-gray-600">Get started on your financial journey in three simple steps.</p>
                        </div>
                        <div className="relative">
                            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-gray-300" style={{transform: 'translateY(-50%)'}}></div>
                            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
                                <div className="text-center group" data-aos="fade-up">
                                    <div className="relative z-10 flex items-center justify-center h-20 w-20 rounded-full bg-primary-light mx-auto mb-4 border-4 border-white shadow-lg group-hover:bg-primary transition-colors duration-300 transform group-hover:scale-110">
                                        <span className="text-2xl font-bold text-primary group-hover:text-white">1</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Connect Your Accounts</h3>
                                    <p className="text-gray-600">Securely link your bank and mobile money accounts for a complete financial picture.</p>
                                </div>
                                <div className="text-center group" data-aos="fade-up" data-aos-delay="200">
                                    <div className="relative z-10 flex items-center justify-center h-20 w-20 rounded-full bg-primary-light mx-auto mb-4 border-4 border-white shadow-lg group-hover:bg-primary transition-colors duration-300 transform group-hover:scale-110">
                                        <span className="text-2xl font-bold text-primary group-hover:text-white">2</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Get Smart Insights</h3>
                                    <p className="text-gray-600">Our app automatically categorizes spending and gives you personalized insights.</p>
                                </div>
                                <div className="text-center group" data-aos="fade-up" data-aos-delay="400">
                                    <div className="relative z-10 flex items-center justify-center h-20 w-20 rounded-full bg-primary-light mx-auto mb-4 border-4 border-white shadow-lg group-hover:bg-primary transition-colors duration-300 transform group-hover:scale-110">
                                        <span className="text-2xl font-bold text-primary group-hover:text-white">3</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Grow Your Wealth</h3>
                                    <p className="text-gray-600">Use features like automated savings and micro-investing to build your future effortlessly.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Interactive Savings Calculator Section */}
                <section id="calculator" className="py-20 bg-cute-pattern">
                    <div className="container mx-auto px-6 text-center">
                        <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-gray-900">See How Your Savings Can Grow</h2>
                        <p data-aos="fade-up" data-aos-delay="100" className="mt-4 text-gray-600 max-w-2xl mx-auto">Even small amounts, saved consistently, can add up to something big. See for yourself!</p>
                        <div data-aos="fade-up" data-aos-delay="200" className="mt-12 max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-xl">
                            <div id="piggy-bank-container" className="mb-6 transition-transform duration-500">
                                 <svg id="piggy-bank-svg" className="w-24 h-24 mx-auto text-primary" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M49,34c0-3.866-3.134-7-7-7H22c-3.866,0-7,3.134-7,7v12c0,3.866,3.134,7,7,7h20c3.866,0,7-3.134,7-7V34z" fill="#EAF2FB"/><path d="M42,27v-4c0-2.209-1.791-4-4-4h-4" stroke="#357ABD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M15,41v-2c0-2.209-1.791-4-4-4h2" stroke="#357ABD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M53,38c1.657,0,3-1.343,3-3s-1.343-3-3-3" stroke="#357ABD" strokeWidth="2" strokeLinecap="round"/><circle cx="40" cy="38" r="2" fill="#357ABD"/><path d="M22,53h20" stroke="#357ABD" strokeWidth="2" strokeLinecap="round"/><path d="M26,53v-2" stroke="#357ABD" strokeWidth="2" strokeLinecap="round"/><path d="M38,53v-2" stroke="#357ABD" strokeWidth="2" strokeLinecap="round"/><circle cx="32" cy="22" r="4" fill="#87D3F8"/></svg>
                            </div>
                            <div className="flex justify-between items-center mb-4">
                                <label htmlFor="daily-saving" className="font-medium">Daily Saving Amount:</label>
                                <span id="saving-amount-display" className="font-bold text-primary text-2xl">5,000 UGX</span>
                            </div>
                            <input type="range" id="daily-saving" min="500" max="20000" step="500" defaultValue="5000" className="w-full h-2 bg-primary-light rounded-lg appearance-none cursor-pointer accent-primary"/>
                            <div className="mt-8 text-left p-6 bg-white rounded-xl transform transition-transform duration-300" id="result-card">
                                <p className="text-gray-600">In one year, you could save:</p>
                                <p id="yearly-total" className="text-3xl font-bold text-gray-900 mt-1">1,825,000 UGX</p>
                                <p className="text-gray-500 text-sm mt-2">Enough for a new phone or a business startup!</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-gray-900">All The Tools You Need to Succeed</h2>
                            <p data-aos="fade-up" data-aos-delay="100" className="mt-4 text-gray-600">From smart predictions to automated savings, we've got you covered.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                            <div data-aos="fade-up" data-aos-delay="200" className="feature-card bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center">
                                <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary-light mx-auto mb-6">
                                    <svg className="w-12 h-12 text-primary" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4,36c0-5.523,4.477-10,10-10h36c5.523,0,10,4.477,10,10v18H4V36z" fill="#EAF2FB"/><path d="M60,40v10H4V40c0-3.314,2.686-6,6-6h44C57.314,34,60,36.686,60,40z" fill="#4A90E2"/><path d="M14,34v-4c0-2.209,1.791-4,4-4h28c2.209,0,4,1.791,4,4v4" stroke="#357ABD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M24,14l-4,8h24l-4-8" stroke="#357ABD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M32,14V4" stroke="#357ABD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M26,4h12" stroke="#357ABD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Predictive Cash Flow</h3>
                                <p className="text-gray-600">Our AI predicts cash shortfalls before they happen.</p>
                            </div>
                            <div data-aos="fade-up" data-aos-delay="300" className="feature-card bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center">
                                <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary-light mx-auto mb-6">
                                    <svg className="w-12 h-12 text-primary" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20,54V26c0-6.627,5.373-12,12-12s12,5.373,12,12v28" stroke="#357ABD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20,32h24" stroke="#357ABD" strokeWidth="2" strokeLinecap="round"/><circle cx="32" cy="54" r="6" fill="#4A90E2"/><path d="M32,48v-8" stroke="#357ABD" strokeWidth="2" strokeLinecap="round"/><circle cx="32" cy="10" r="4" fill="#87D3F8"/></svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Micro-Investing</h3>
                                <p className="text-gray-600">Automatically invest your spare change to grow your wealth.</p>
                            </div>
                            <div data-aos="fade-up" data-aos-delay="400" className="feature-card bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center">
                                <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary-light mx-auto mb-6">
                                   <svg className="w-12 h-12 text-primary" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12,52h40L32,12L12,52z" fill="#EAF2FB"/><path d="M32,12v40" stroke="#357ABD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M22,36h20" stroke="#4A90E2" strokeWidth="2" strokeLinecap="round"/><circle cx="32" cy="8" r="4" fill="#87D3F8"/></svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Smart Goal Setting</h3>
                                <p className="text-gray-600">Create visual goals and track your progress automatically.</p>
                            </div>
                            <div data-aos="fade-up" data-aos-delay="500" className="feature-card bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center">
                                <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary-light mx-auto mb-6">
                                   <svg className="w-12 h-12 text-primary" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="18" width="44" height="28" rx="4" fill="#EAF2FB"/><rect x="10" y="24" width="44" height="8" fill="#4A90E2"/><path d="M18,38h12" stroke="#357ABD" strokeWidth="2" strokeLinecap="round"/></svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Seamless Payments</h3>
                                <p className="text-gray-600">Pay bills and send money directly from the app.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section id="testimonials" className="py-20 bg-cute-pattern">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                             <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-gray-900">Loved by Users Across Uganda</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div data-aos="fade-up" data-aos-delay="200" className="bg-white p-8 rounded-2xl shadow-lg">
                                <svg className="w-8 h-8 text-primary opacity-20 mb-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 110-4 2 2 0 010 4zm0-6a2 2 0 110-4 2 2 0 010 4zM2 12a2 2 0 110-4 2 2 0 010 4zm16 0a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/></svg>
                                <p className="text-gray-600 mb-6 font-medium">"Mali Hub completely changed how I see my money. For the first time, I feel in control and I'm finally saving consistently."</p>
                                <div className="flex items-center">
                                    <img className="w-12 h-12 rounded-full mr-4" src="https://placehold.co/100x100/EAF2FB/4A90E2?text=A" alt="User Avatar" />
                                    <div>
                                        <p className="font-bold text-gray-900">Aisha N.</p>
                                        <p className="text-sm text-gray-500">Kampala</p>
                                    </div>
                                </div>
                            </div>
                             <div data-aos="fade-up" data-aos-delay="300" className="bg-white p-8 rounded-2xl shadow-lg">
                                <svg className="w-8 h-8 text-primary opacity-20 mb-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 110-4 2 2 0 010 4zm0-6a2 2 0 110-4 2 2 0 010 4zM2 12a2 2 0 110-4 2 2 0 010 4zm16 0a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/></svg>
                                <p className="text-gray-600 mb-6 font-medium">"The predictive cash flow feature is a lifesaver! I run a small business and it helps me avoid surprises. Highly recommended."</p>
                                <div className="flex items-center">
                                    <img className="w-12 h-12 rounded-full mr-4" src="https://placehold.co/100x100/EAF2FB/4A90E2?text=D" alt="User Avatar" />
                                    <div>
                                        <p className="font-bold text-gray-900">David O.</p>
                                        <p className="text-sm text-gray-500">Gulu</p>
                                    </div>
                                </div>
                            </div>
                             <div data-aos="fade-up" data-aos-delay="400" className="bg-white p-8 rounded-2xl shadow-lg">
                                <svg className="w-8 h-8 text-primary opacity-20 mb-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 110-4 2 2 0 010 4zm0-6a2 2 0 110-4 2 2 0 010 4zM2 12a2 2 0 110-4 2 2 0 010 4zm16 0a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/></svg>
                                <p className="text-gray-600 mb-6 font-medium">"I love the community challenges. It makes saving fun and competitive. My friends and I are all using it."</p>
                                <div className="flex items-center">
                                    <img className="w-12 h-12 rounded-full mr-4" src="https://placehold.co/100x100/EAF2FB/4A90E2?text=S" alt="User Avatar" />
                                    <div>
                                        <p className="font-bold text-gray-900">Sarah M.</p>
                                        <p className="text-sm text-gray-500">Mbarara</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Us Section */}
                <section id="about" className="py-20">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="text-center mb-16">
                             <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-gray-900">Made with Love, for You</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="about-card bg-white p-8 rounded-2xl shadow-lg" data-aos="fade-up">
                                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary-light mx-auto mb-6">
                                    <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <h3 className="text-2xl font-bold text-center mb-4 text-primary">Our Story</h3>
                                <p className="text-gray-600 text-center">Mali Hub started with a simple idea: managing money in Uganda should be easier. As young professionals ourselves, we were tired of juggling multiple apps and spreadsheets. We wanted one simple, beautiful place to see everything, so we decided to build it.</p>
                            </div>
                             <div className="about-card bg-white p-8 rounded-2xl shadow-lg" data-aos="fade-up" data-aos-delay="200">
                                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary-light mx-auto mb-6">
                                    <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                                </div>
                                <h3 className="text-2xl font-bold text-center mb-4 text-primary">Our Mission</h3>
                                <p className="text-gray-600 text-center">Our mission is to empower young Ugandans to build financial independence. We believe that with the right tools, anyone can take control of their finances, reduce money-related stress, and build the future they want.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section id="faq" className="py-20 bg-cute-pattern">
                    <div className="container mx-auto px-6 max-w-3xl">
                        <div className="text-center mb-12">
                             <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="faq-card bg-white rounded-xl faq-item shadow" data-aos="fade-up" data-aos-delay="200">
                                <button className="w-full flex justify-between items-center text-left text-lg font-semibold p-6">
                                    <span>Is my data secure with Mali Hub?</span>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </button>
                                <div className="faq-answer px-6">
                                    <p className="text-gray-600">Absolutely. We use bank-level 256-bit encryption and the latest security protocols to protect your data. We never store your bank credentials and we will never sell your information.</p>
                                </div>
                            </div>
                            <div className="faq-card bg-white rounded-xl faq-item shadow" data-aos="fade-up" data-aos-delay="300">
                                <button className="w-full flex justify-between items-center text-left text-lg font-semibold p-6">
                                    <span>Which banks can I connect?</span>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </button>
                                <div className="faq-answer px-6">
                                    <p className="text-gray-600">We are constantly working to expand our network. Currently, we support major commercial banks and mobile money providers in Uganda. You can see the full list inside the app.</p>
                                </div>
                            </div>
                            <div className="faq-card bg-white rounded-xl faq-item shadow" data-aos="fade-up" data-aos-delay="400">
                                <button className="w-full flex justify-between items-center text-left text-lg font-semibold p-6">
                                    <span>Is Mali Hub free to use?</span>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </button>
                                <div className="faq-answer px-6">
                                    <p className="text-gray-600">Mali Hub offers a free plan with all the essential features for tracking and budgeting. We also have a premium subscription that unlocks advanced features like unlimited investment goals and in-depth analytics.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            
            {/* Footer Section */}
            <footer className="bg-gray-800 text-white py-12">
                {/* ... Footer JSX ... */}
            </footer>
        </div>
    );
}

export default LandingPage;
