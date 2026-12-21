import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#334155]/15 bg-[#F8FAFC] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-[#0F172A]">ResumeMate</p>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-[#334155]">
            Prepare for your next opportunity with practical tools for resumes, ATS checks, and interview practice.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#334155]">
          <Link className="hover:text-[#0D9488]" to="/resume-builder">Resume Builder</Link>
          <Link className="hover:text-[#0D9488]" to="/ats-check">ATS Check</Link>
          <Link className="hover:text-[#0D9488]" to="/interview-prep">Interview Preparation</Link>
          <Link className="hover:text-[#0D9488]" to="/about">About</Link>
        </nav>
      </div>
      <div className="mx-auto mt-6 max-w-7xl border-t border-[#334155]/15 pt-4 text-xs text-[#334155]">
        © {currentYear} ResumeMate. All rights reserved.
      </div>
    </footer>
  );
};
