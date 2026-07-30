"use client";
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaXmark, FaFileLines } from 'react-icons/fa6';

interface PRDPageProps {
    isOpen: boolean;
    projectTitle: string | null;
    onClose: () => void;
}

const AnimatedSection = ({ children, delay = 0, title }: { children: React.ReactNode, delay?: number, title: string }) => (
    <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="mb-12"
    >
        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-3 mb-6">{title}</h3>
        {children}
    </motion.section>
);

const PRDModal: React.FC<PRDPageProps> = ({ isOpen, projectTitle, onClose }) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            const modalContent = document.getElementById('prd-modal-content');
            if (modalContent) modalContent.scrollTop = 0;
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!mounted) return null;

    let prdContent = null;
    let prdSubtitle = "";

    if (projectTitle === "Disaster Management System") {
        prdSubtitle = "DisasterSOS – Rapid Disaster Response Platform";
        prdContent = (
            <div className="prose prose-invert max-w-none">
                <AnimatedSection title="1. Executive Summary" delay={0.1}>
                    <p className="leading-relaxed text-slate-300 text-lg">DisasterSOS is a web-based emergency response platform that connects people affected by disasters with nearby volunteers who can provide immediate help. The primary goal is to reduce response time during emergencies by focusing on fast incident reporting, local volunteer activation, real-time coordination, and community-driven disaster response.</p>
                    <div className="mt-6 p-5 bg-[#13162d] rounded-xl border border-white/10">
                        <p className="font-semibold text-white mb-3 text-lg">Key Objectives:</p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-300">
                            <li>Enable victims to report disasters in under 60 seconds.</li>
                            <li>Notify nearby volunteers instantly.</li>
                            <li>Provide real-time status tracking.</li>
                            <li>Build a reliable volunteer response network.</li>
                        </ul>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="2. Target Users" delay={0.2}>
                    <div className="grid md:grid-cols-3 gap-6">
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-red-900/20 border border-red-500/30 rounded-xl">
                            <h4 className="text-xl font-bold text-red-300 mb-3">Affected Individuals</h4>
                            <p className="text-slate-300 mb-4">People facing emergencies who need quick help.</p>
                            <p className="text-xs font-bold text-red-200/70 uppercase tracking-wider">Needs: Simple reporting, fast assistance, clear status.</p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-green-900/20 border border-green-500/30 rounded-xl">
                            <h4 className="text-xl font-bold text-green-300 mb-3">Volunteers</h4>
                            <p className="text-slate-300 mb-4">Trained or willing helpers ready to respond.</p>
                            <p className="text-xs font-bold text-green-200/70 uppercase tracking-wider">Needs: Instant alerts, location assignments, status tools.</p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-blue-900/20 border border-blue-500/30 rounded-xl">
                            <h4 className="text-xl font-bold text-blue-300 mb-3">Admin</h4>
                            <p className="text-slate-300 mb-4">Platform operators managing safety.</p>
                            <p className="text-xs font-bold text-blue-200/70 uppercase tracking-wider">Needs: Incident monitoring, volunteer control, analytics.</p>
                        </motion.div>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="3. Core Features & Modules" delay={0.3}>
                    <div className="space-y-6">
                        <div className="bg-orange-900/20 p-6 rounded-xl border border-orange-500/30">
                            <h4 className="text-xl font-bold text-orange-300 mb-3">Disaster Reporting & Incident Management</h4>
                            <p className="text-slate-300">Fast reporting via form (Type, Severity, Location via GPS, Details). Tracks incident lifecycle (Reported → Assigned → En Route → In Progress → Resolved) with real-time updates for victims and volunteers.</p>
                        </div>
                        <div className="bg-green-900/20 p-6 rounded-xl border border-green-500/30">
                            <h4 className="text-xl font-bold text-green-300 mb-3">Volunteer Module</h4>
                            <p className="text-slate-300">Volunteer registration with skills and service radius, requiring admin approval. Alerts are dispatched to eligible volunteers based on location matching, allowing them to accept/decline and mark en-route.</p>
                        </div>
                        <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/30">
                            <h4 className="text-xl font-bold text-blue-300 mb-3">Map & Location System</h4>
                            <p className="text-slate-300">Interactive map displaying active disasters, volunteer locations, and severity color coding with live refresh.</p>
                        </div>
                        <div className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                            <h4 className="text-xl font-bold text-white mb-3">Admin Panel</h4>
                            <p className="text-slate-300">Comprehensive controls for User Management, Incident Monitoring, Analytics Dashboard, and full Audit Logs for all actions.</p>
                        </div>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="4. Technical Architecture" delay={0.4}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="p-5 bg-[#13162d] rounded-lg border border-white/10 text-center">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Frontend</p>
                            <p className="font-semibold text-cyan-400">React, Tailwind CSS</p>
                        </div>
                        <div className="p-5 bg-[#13162d] rounded-lg border border-white/10 text-center">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Backend</p>
                            <p className="font-semibold text-green-400">Node.js, Express</p>
                        </div>
                        <div className="p-5 bg-[#13162d] rounded-lg border border-white/10 text-center">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Database</p>
                            <p className="font-semibold text-blue-400 text-lg">MySQL</p>
                        </div>
                        <div className="p-5 bg-[#13162d] rounded-lg border border-white/10 text-center">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Infra</p>
                            <p className="font-semibold text-red-400 text-sm">Redis, Maps API</p>
                        </div>
                    </div>
                    <div className="bg-[#13162d] p-6 rounded-lg border border-white/10">
                        <h4 className="font-bold text-white text-lg mb-3">Non-Functional Requirements</h4>
                        <ul className="space-y-2 text-slate-300 list-disc pl-5">
                            <li><strong>Performance:</strong> Submit reports &lt; 2s, notifications &lt; 5s, supports 10k users.</li>
                            <li><strong>Security:</strong> JWT auth, RBAC, Encrypted passwords, Rate limiting.</li>
                            <li><strong>Reliability:</strong> 99.9% uptime, graceful failures, backup strategy.</li>
                        </ul>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="5. Additional Context" delay={0.5}>
                    <h4 className="font-bold text-white mt-4 mb-3 text-lg">Risks & Mitigations</h4>
                    <ul className="list-disc pl-5 text-slate-300 space-y-2 mb-8">
                        <li><strong>False Reports:</strong> Mitigated via report verification flow and rate limiting.</li>
                        <li><strong>Volunteer Reliability:</strong> Addressed via a volunteer rating system.</li>
                        <li><strong>High Traffic:</strong> Modular services and horizontal scaling.</li>
                    </ul>

                    <h4 className="font-bold text-white mb-3 text-lg">Future Enhancements</h4>
                    <div className="flex flex-wrap gap-3">
                        <span className="px-4 py-2 bg-[#13162d] border border-white/10 rounded-lg text-slate-300 text-sm">Mobile apps</span>
                        <span className="px-4 py-2 bg-[#13162d] border border-white/10 rounded-lg text-slate-300 text-sm">AI severity prediction</span>
                        <span className="px-4 py-2 bg-[#13162d] border border-white/10 rounded-lg text-slate-300 text-sm">Auto volunteer routing</span>
                        <span className="px-4 py-2 bg-[#13162d] border border-white/10 rounded-lg text-slate-300 text-sm">Offline reporting mode</span>
                    </div>
                </AnimatedSection>
            </div>
        );
    } else if (projectTitle === "CodeWise – Smart Learning") {
        prdSubtitle = "CodeWise — A Full-Stack Technical Interview Preparation Platform";
        prdContent = (
            <div className="prose prose-invert max-w-none">
                <AnimatedSection title="1. Executive Summary" delay={0.1}>
                    <p className="leading-relaxed text-slate-300 text-lg">CodeWise is a comprehensive learning management platform built to bridge the gap between academic learning and real-world industry expectations for aspiring software engineers.</p>
                    <div className="mt-6 p-6 bg-[#13162d] rounded-xl border border-white/10">
                        <p className="font-semibold text-white mb-3 text-lg">The Problem</p>
                        <p className="text-slate-300">Students preparing for technical placements often juggle scattered resources — random coding sites, unstructured notes, generic mock tests, and little visibility into what specific companies actually look for. CodeWise brings all of this into one structured, intelligent platform.</p>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="2. Target Users" delay={0.2}>
                    <div className="grid md:grid-cols-3 gap-6">
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-blue-900/20 border border-blue-500/30 rounded-xl">
                            <h4 className="text-xl font-bold text-blue-300 mb-3 flex items-center gap-2">👨‍🎓 Students</h4>
                            <p className="text-slate-300">A personalized dashboard tracking progress, recent activity, and recommended topics.</p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-purple-900/20 border border-purple-500/30 rounded-xl">
                            <h4 className="text-xl font-bold text-purple-300 mb-3 flex items-center gap-2">✍️ Content Managers</h4>
                            <p className="text-slate-300">A full CMS to create languages, topics, questions, exams, notes, and company modules with rich text support.</p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-[#13162d] border border-white/10 rounded-xl">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2">🛡️ Administrators</h4>
                            <p className="text-slate-300">A global dashboard with audit logs, content review workflows, user management, and platform-wide analytics.</p>
                        </motion.div>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="3. Core Features & Modules" delay={0.3}>
                    <div className="space-y-6">
                        <div className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2">🎯 Structured Language Practice</h4>
                            <p className="text-slate-300">A hierarchical learning path — Language → Topic → Subtopic → Coding Questions — powered by an integrated Monaco Editor with live code execution and test case validation.</p>
                        </div>
                        <div className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2">📄 Smart Study Notes</h4>
                            <p className="text-slate-300">Curated PDF study materials accessible directly within the platform via an interactive viewer, so students never leave their workflow.</p>
                        </div>
                        <div className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2">🏢 Company-Specific Preparation</h4>
                            <p className="text-slate-300">Detailed company profiles covering hiring processes, technical rounds, HR questions, aptitude sections, and insider preparation strategies.</p>
                        </div>
                        <div className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2">🤖 AI Coding Assistant</h4>
                            <p className="text-slate-300">Integrated Google Gemini AI helps students debug code, understand concepts, and receive contextual hints without ever leaving the platform.</p>
                        </div>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="4. Technical Architecture" delay={0.4}>
                    <div className="overflow-x-auto rounded-xl border border-white/10 shadow-sm mb-6 bg-[#13162d]">
                        <table className="w-full text-left text-slate-300">
                            <thead className="text-sm text-slate-400 uppercase bg-white/5 border-b border-white/10">
                                <tr>
                                    <th scope="col" className="px-6 py-4 font-bold border-r border-white/10 w-1/4">Layer</th>
                                    <th scope="col" className="px-6 py-4 font-bold">Technology</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                                <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-white border-r border-white/10">Frontend</td>
                                    <td className="px-6 py-4">React 19, React Router v7, Tailwind, Monaco Editor, React PDF</td>
                                </tr>
                                <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-white border-r border-white/10">Backend</td>
                                    <td className="px-6 py-4">Node.js, Express.js</td>
                                </tr>
                                <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-white border-r border-white/10">Database</td>
                                    <td className="px-6 py-4">MySQL</td>
                                </tr>
                                <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-white border-r border-white/10">Auth & AI</td>
                                    <td className="px-6 py-4">JWT, Google OAuth, bcrypt, Google Gemini API</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="bg-[#13162d] p-6 rounded-lg border border-white/10">
                        <h4 className="font-bold text-white text-lg mb-3">Security & Architecture</h4>
                        <p className="text-slate-300">The platform is built with production-grade security in mind — bcrypt password hashing, JWT-based stateless authentication, parameterized SQL queries to prevent injection, and role-based middleware enforcing strict access control across all routes.</p>
                    </div>
                </AnimatedSection>
            </div>
        );
    } else if (projectTitle === "Expense Monitor") {
        prdSubtitle = "Expense Monitor — Personal Finance Command Center";
        prdContent = (
            <div className="prose prose-invert max-w-none">
                <AnimatedSection title="1. Executive Summary" delay={0.1}>
                    <p className="leading-relaxed text-slate-300 text-lg"><strong>Expense Monitor</strong> is a personal finance command center designed for daily use on mobile devices. It helps individuals track every rupee they spend, manage their bank savings across multiple accounts, log educational fee receipts, and receive automated daily financial summaries — all inside a beautifully designed, offline-capable Progressive Web App.</p>
                    <p className="mt-4 text-slate-400"><strong>Core Philosophy:</strong> Every feature must be immediately useful, data must be real (no fake placeholders), and the UI must feel premium and responsive on a phone.</p>
                </AnimatedSection>

                <AnimatedSection title="2. Target Users" delay={0.2}>
                    <ul className="list-disc pl-6 space-y-3 text-slate-300 text-lg">
                        <li>Individual users (primary: students and working professionals in India)</li>
                        <li>Uses UPI for most payments</li>
                        <li>Wants to understand spending patterns without using a spreadsheet</li>
                        <li>Manages savings across 1-3 bank accounts</li>
                        <li>May pay educational/hostel fees periodically and needs to keep receipts</li>
                    </ul>
                </AnimatedSection>

                <AnimatedSection title="3. Core Features & Modules" delay={0.3}>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <motion.div whileHover={{ y: -5 }} className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                            <h4 className="text-xl font-bold text-white mb-4">📊 Command Center Dashboard</h4>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>Real-time financial metrics (Today, Monthly, Annual)</li>
                                <li>Interactive Month-view Expense Calendar (Heatmap styling)</li>
                                <li>Doughnut chart for category breakdown</li>
                                <li>Recent transactions feed</li>
                            </ul>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="bg-emerald-900/20 p-6 rounded-xl border border-emerald-500/30">
                            <h4 className="text-xl font-bold text-emerald-300 mb-4">📸 Smart Add Expense + OCR</h4>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>Full logging (Name, Amount, Category, Payment Mode, etc.)</li>
                                <li>Tesseract.js OCR auto-extracts Transaction IDs from receipts</li>
                                <li>PWA Share Target: directly share UPI screenshots to the app</li>
                                <li>"Elite Pro" multi-step submission animation</li>
                            </ul>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/30">
                            <h4 className="text-xl font-bold text-blue-300 mb-4">🏦 Savings Vault</h4>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>Manage balances across 1-3 bank accounts</li>
                                <li>3D Tilt effect premium bank cards</li>
                                <li>Transfer money between accounts with a Digital Ticket receipt</li>
                                <li>"Liquid Wealth" visual distribution bar</li>
                            </ul>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="bg-purple-900/20 p-6 rounded-xl border border-purple-500/30">
                            <h4 className="text-xl font-bold text-purple-300 mb-4">🎓 Educational Fees Tracker</h4>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>4-level hierarchy (Year → Semester → Folder → Records)</li>
                                <li>Attach and OCR receipt images</li>
                                <li>Export to PDF or Excel</li>
                                <li>Audit mode for quick review</li>
                            </ul>
                        </motion.div>
                    </div>

                    <h4 className="font-bold text-white mt-10 mb-6 text-2xl">Advanced Capabilities</h4>
                    <div className="space-y-6 mb-6">
                        <div className="flex items-start gap-4 p-5 bg-[#13162d] rounded-xl border border-white/10">
                            <div className="text-3xl shrink-0">📱</div>
                            <div>
                                <h4 className="font-bold text-white text-lg mb-2">Progressive Web App (PWA)</h4>
                                <p className="text-slate-300">Installable on iOS/Android, works offline via Workbox service worker caching, and uses the Share Target API to accept images natively.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-5 bg-[#13162d] rounded-xl border border-white/10">
                            <div className="text-3xl shrink-0">🔔</div>
                            <div>
                                <h4 className="font-bold text-white text-lg mb-2">Automated Push Notifications</h4>
                                <p className="text-slate-300">Vercel Cron jobs trigger daily financial summaries and monthly reports sent directly to devices via Firebase Cloud Messaging.</p>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="4. Technical Architecture" delay={0.4}>
                    <div className="space-y-6">
                        <div className="p-6 bg-[#13162d] rounded-xl border border-white/10">
                            <h4 className="text-xl font-bold text-white mb-4">Frontend Stack</h4>
                            <div className="flex flex-wrap gap-3">
                                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg font-medium text-slate-200">React 19</span>
                                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg font-medium text-slate-200">Vite 8</span>
                                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg font-medium text-slate-200">Tailwind CSS v4</span>
                                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg font-medium text-slate-200">React Router v7</span>
                                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg font-medium text-slate-200">Recharts</span>
                                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg font-medium text-slate-200">Tesseract.js (OCR)</span>
                            </div>
                        </div>
                        <div className="p-6 bg-[#13162d] rounded-xl border border-white/10">
                            <h4 className="text-xl font-bold text-white mb-4">Backend & Database</h4>
                            <div className="flex flex-wrap gap-3">
                                <span className="px-4 py-2 bg-emerald-900/20 text-emerald-300 border border-emerald-500/30 rounded-lg font-medium">Supabase (PostgreSQL, Auth, Storage)</span>
                                <span className="px-4 py-2 bg-orange-900/20 text-orange-300 border border-orange-500/30 rounded-lg font-medium">Firebase (Push Notifications)</span>
                                <span className="px-4 py-2 bg-blue-900/20 text-blue-300 border border-blue-500/30 rounded-lg font-medium">Vercel (Hosting & Serverless Functions)</span>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        );
    } else if (projectTitle === "RISE Placement Prep Platform") {
        prdSubtitle = "RISE — Enterprise-grade Placement Preparation Platform";
        prdContent = (
            <div className="prose prose-invert max-w-none">
                <AnimatedSection title="1. Executive Summary" delay={0.1}>
                    <p className="leading-relaxed text-slate-300 text-lg"><strong>RISE</strong> is a comprehensive, enterprise-grade Placement Preparation Platform designed to bridge the gap between students and corporate expectations. The platform provides end-to-end preparation tools, including strictly proctored mock tests, an AI-driven voice mock interview system, previous year question banks, and a structured learning hub. It is split into two primary interfaces: the <strong>Student Portal</strong> for learning and assessment, and the <strong>Enterprise Admin Suite</strong> for content management, user administration, and analytics.</p>
                </AnimatedSection>

                <AnimatedSection title="2. Target Users" delay={0.2}>
                    <div className="grid md:grid-cols-3 gap-6">
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-blue-900/20 border border-blue-500/30 rounded-xl">
                            <h4 className="text-xl font-bold text-blue-300 mb-3">👨‍🎓 Students</h4>
                            <p className="text-slate-300">Primary users who access the Student Portal for learning, practicing mock tests, and AI voice mock interviews.</p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-purple-900/20 border border-purple-500/30 rounded-xl">
                            <h4 className="text-xl font-bold text-purple-300 mb-3">🛡️ Admins</h4>
                            <p className="text-slate-300">Manage mock tests, question banks, AI rubrics, and monitor student performance via the Enterprise Admin Suite.</p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="p-6 bg-[#13162d] border border-white/10 rounded-xl">
                            <h4 className="text-xl font-bold text-white mb-3">👑 Super Admins</h4>
                            <p className="text-slate-300">Platform owners with global oversight, access to system settings, and the ability to bypass maintenance mode.</p>
                        </motion.div>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="3. Core Features & Modules" delay={0.3}>
                    <h4 className="font-bold text-white mb-5 text-2xl">Student Portal Features</h4>
                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                        <motion.div whileHover={{ scale: 1.02 }} className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                            <h4 className="font-bold text-white text-xl mb-4">Student Dashboard & Learning</h4>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>Overview metrics, recent activity resume links, and in-app notifications.</li>
                                <li><strong>PYQ:</strong> Company-wise filtering and built-in PDF/Document viewer.</li>
                                <li><strong>Learning Hub:</strong> Structured learning paths, progress tracking, and embedded video player.</li>
                            </ul>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                            <h4 className="font-bold text-white text-xl mb-4">Proctored Mock Test Engine</h4>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>Tab switching detection, full-screen enforcement, webcam snapshotting, and AI face detection.</li>
                                <li>Timer countdown, section-wise navigation, and built-in basic calculator overlay.</li>
                                <li>Detailed post-test scorecard and analytics.</li>
                            </ul>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} className="bg-purple-900/20 p-6 rounded-xl border border-purple-500/30 sm:col-span-2">
                            <h4 className="font-bold text-purple-300 text-xl mb-4">AI Mock Interviews (Voice-Enabled)</h4>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>Global Practice Modules or specific Companies → Interview Rounds.</li>
                                <li>Conversational AI utilizing Speech-to-Text (STT) and Text-to-Speech (TTS).</li>
                                <li>Real-time feedback and grading against predefined rubrics.</li>
                            </ul>
                        </motion.div>
                    </div>

                    <h4 className="font-bold text-white mb-5 text-2xl">Admin Portal Features</h4>
                    <div className="bg-[#13162d] p-6 rounded-xl border border-white/10 mb-8">
                        <ul className="list-disc pl-5 text-slate-300 space-y-3">
                            <li><strong>System Overview & Users:</strong> Live metrics dashboard, student and admin management with isolated session handling.</li>
                            <li><strong>Communications Center:</strong> In-app notification broadcaster and Resend API email broadcasts.</li>
                            <li><strong>Content Management:</strong> Upload PYQ PDFs with metadata tagging, and a Course Builder for the Learning Hub.</li>
                            <li><strong>Assessment Config:</strong> Configure mock tests, build sections/questions, set marking rules, and review proctoring logs.</li>
                            <li><strong>AI Mock Interviews Admin:</strong> Manage Companies, Rounds, Global Modules, and Question Banks with ideal answers/rubrics.</li>
                        </ul>
                    </div>
                </AnimatedSection>

                <AnimatedSection title="4. Technical Architecture" delay={0.4}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="p-5 bg-[#13162d] border border-white/10 rounded-xl text-center">
                            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Frontend</p>
                            <p className="text-lg font-semibold text-white">React (Vite)<br/>Tailwind CSS</p>
                        </div>
                        <div className="p-5 bg-[#13162d] border border-white/10 rounded-xl text-center">
                            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Backend</p>
                            <p className="text-lg font-semibold text-emerald-400">Supabase<br/>(PostgreSQL)</p>
                        </div>
                        <div className="p-5 bg-[#13162d] border border-white/10 rounded-xl text-center">
                            <p className="text-xs font-bold text-slate-400 uppercase mb-2">AI & Integrations</p>
                            <p className="text-lg font-semibold text-purple-400">OpenAI / Gemini<br/>Resend (Emails)</p>
                        </div>
                        <div className="p-5 bg-[#13162d] border border-white/10 rounded-xl text-center">
                            <p className="text-xs font-bold text-slate-400 uppercase mb-2">State & Routing</p>
                            <p className="text-lg font-semibold text-blue-400">React Context<br/>React Router DOM</p>
                        </div>
                    </div>
                    <div className="bg-[#13162d] p-6 rounded-xl border border-white/10">
                        <h4 className="font-bold text-white text-xl mb-4">Authentication & Authorization</h4>
                        <ul className="list-disc pl-5 text-slate-300 space-y-2">
                            <li><strong>Role-Based Access Control (RBAC):</strong> Three distinct roles: student, admin, and super_admin.</li>
                            <li><strong>Session Management:</strong> Secure Supabase authentication with JWT tokens and automatic session persistence.</li>
                            <li><strong>Role-based Redirection:</strong> Users are automatically routed to /dashboard or /admin upon login.</li>
                        </ul>
                    </div>
                </AnimatedSection>
            </div>
        );
    } else {
        prdSubtitle = "Documentation Not Available";
        prdContent = (
            <div className="prose prose-invert max-w-none text-center py-20">
                <h3 className="text-2xl font-bold text-white mb-4">No PRD Available</h3>
                <p className="text-slate-400 text-lg">The Product Requirements Document for this project is not available.</p>
            </div>
        );
    }

    const modalContentContainer = (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="fixed inset-0 z-[2147483647] bg-[#04071D]/90 backdrop-blur-xl text-white overflow-y-auto block"
                    id="prd-modal-content"
                >
                    <div className="w-full bg-[#0a0e27]/80 backdrop-blur-md sticky top-0 z-[2147483647] border-b border-white/10 shadow-2xl flex items-center px-4 sm:px-10 py-4 justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-purple/20 rounded-xl shrink-0 shadow-inner">
                                <FaFileLines className="w-7 h-7 text-purple" />
                            </div>
                            <div>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight tracking-wide">Product Requirements Document</h2>
                                <p className="text-sm md:text-base text-purple font-semibold mt-1">{prdSubtitle}</p>
                            </div>
                        </div>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onClose();
                            }}
                            className="p-3 bg-[#13162d] text-white hover:bg-purple hover:text-white shadow-lg rounded-full transition-all flex items-center gap-2 shrink-0 border border-white/10 ml-4 group"
                            aria-label="Back / Close"
                            title="Close PRD"
                        >
                            <span className="hidden sm:inline font-bold text-sm tracking-wide">Close</span>
                            <FaXmark className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="w-full max-w-5xl mx-auto px-6 py-14 sm:px-10 text-slate-200">
                        {prdContent}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return createPortal(modalContentContainer, document.body);
};

export default PRDModal;
