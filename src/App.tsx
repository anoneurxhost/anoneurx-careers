import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import SiteRouter from './lib/SiteRouter';
import { signInUrl } from './lib/authHandoff';
import PageLoader from './components/PageLoader';
import RequireAuth from './components/RequireAuth';
import { Toaster } from './components/ui/toaster';
import { Toaster as SonnerToaster } from './components/ui/sonner';
import CookieConsent from './components/cookies/CookieConsent';
import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserProvider } from './contexts/UserContext';
import PublicLayout from './layouts/PublicLayout';
import { ApplyGate } from './components/Applications';

const Collaboration = React.lazy(() => import('./pages/collaboration/Collaboration'));
const CollaborationForm = React.lazy(() => import('./pages/collaboration/CollaborationForm'));
const CareerHub = React.lazy(() => import('./pages/career/CareerHub'));
const JoinUs = React.lazy(() => import('./pages/career/JoinUs'));
const Internships = React.lazy(() => import('./pages/career/Internships'));
const InternshipApply = React.lazy(() => import('./pages/career/InternshipApply'));
const PartnershipInquiry = React.lazy(() => import('./pages/collaboration/PartnershipInquiry'));
const InvestmentOpportunities = React.lazy(() => import('./pages/marketing/InvestmentOpportunities'));
const ProtectedInternshipApply = React.lazy(() => import('./pages/career/ProtectedInternshipApply'));
const SubmittedProjects = React.lazy(() => import('./pages/projects/SubmittedProjects'));
const OtherOpportunities = React.lazy(() => import('./pages/career/OtherOpportunities'));
const Fellowships = React.lazy(() => import('./pages/opportunities/Fellowships'));
const ResearchGrants = React.lazy(() => import('./pages/opportunities/ResearchGrants'));
const TechPartnerships = React.lazy(() => import('./pages/opportunities/TechPartnerships'));
const StartupIncubation = React.lazy(() => import('./pages/opportunities/StartupIncubation'));
const GlobalExchange = React.lazy(() => import('./pages/opportunities/GlobalExchange'));
const Hackathon = React.lazy(() => import('./pages/hackathon/Hackathon'));
const HackathonEnroll = React.lazy(() => import('./pages/hackathon/HackathonEnroll'));
const OtherOpportunitiesApply = React.lazy(() => import('./pages/opportunities/OtherOpportunitiesApply'));
const CareersHackathon = React.lazy(() => import('./pages/careers/Hackathon'));
const CareersHackathonApply = React.lazy(() => import('./pages/careers/HackathonApply'));
const CareersJoinDevTeam = React.lazy(() => import('./pages/careers/JoinDevTeam'));
const CareersJoinDevTeamApply = React.lazy(() => import('./pages/careers/JoinDevTeamApply'));
const LabCareers = React.lazy(() => import('./pages/lab/LabCareers'));
const NotFound = React.lazy(() => import('./pages/other/NotFound'));

/** /auth, /login and /signup -> auth.anoneurx.com, and back to this site afterwards */
const ToAuth = ({ mode }: { mode?: string }) => {
  const { search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    window.location.replace(signInUrl(mode ?? params.get('mode'), params.get('redirect')));
  }, [mode, search]);
  return <PageLoader />;
};

/** Routes use app paths, which src/lib/site.ts maps to this site's addresses. */
function App() {
  return (
    <SiteRouter>
      <AuthProvider>
        <NavigationProvider>
          <UserProvider>
            <NotificationProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<PublicLayout />}>
                    <Route path="careers/submissions" element={<SubmittedProjects />} />
                    <Route path="collaboration" element={<Collaboration />} />
                    <Route path="collaboration/form/:type" element={<CollaborationForm />} />
                    <Route path="careers" element={<CareerHub />} />
                    <Route path="careers/hackathon" element={<CareersHackathon />} />
                    <Route path="careers/hackathon/verify" element={<Navigate to="/verify?mode=hackathon" replace />} />
                    <Route path="careers/hackathon/apply" element={<ApplyGate><RequireAuth><CareersHackathonApply /></RequireAuth></ApplyGate>} />
                    <Route path="careers/join-dev-team" element={<CareersJoinDevTeam />} />
                    <Route path="careers/join-dev-team/verify" element={<Navigate to="/verify?mode=dev-team" replace />} />
                    <Route path="careers/join-dev-team/apply" element={<ApplyGate><RequireAuth><CareersJoinDevTeamApply /></RequireAuth></ApplyGate>} />
                    <Route path="careers/other-opportunities/verify" element={<Navigate to="/verify?mode=other" replace />} />
                    <Route path="careers/join" element={<ApplyGate><JoinUs /></ApplyGate>} />
                    <Route path="internships" element={<Internships />} />
                    <Route path="internships/apply" element={<ApplyGate><RequireAuth><InternshipApply /></RequireAuth></ApplyGate>} />
                    <Route path="internships/apply/:id" element={<ApplyGate><RequireAuth><ProtectedInternshipApply /></RequireAuth></ApplyGate>} />
                    <Route path="internship-apply" element={<ApplyGate><RequireAuth><InternshipApply /></RequireAuth></ApplyGate>} />
                    <Route path="partnership-inquiry" element={<PartnershipInquiry />} />
                    <Route path="investment-opportunities" element={<InvestmentOpportunities />} />
                    <Route path="other-opportunities" element={<OtherOpportunities />} />
                    <Route path="opportunities/fellowships" element={<Fellowships />} />
                    <Route path="opportunities/research-grants" element={<ResearchGrants />} />
                    <Route path="opportunities/tech-partnerships" element={<TechPartnerships />} />
                    <Route path="opportunities/startup-incubation" element={<StartupIncubation />} />
                    <Route path="opportunities/global-exchange" element={<GlobalExchange />} />
                    <Route path="opportunities/apply" element={<ApplyGate><RequireAuth><OtherOpportunitiesApply /></RequireAuth></ApplyGate>} />
                    <Route path="hackathon" element={<Hackathon />} />
                    <Route path="hackathon/verify" element={<Navigate to="/verify?mode=hackathon" replace />} />
                    <Route path="hackathon/enroll" element={<ApplyGate><HackathonEnroll /></ApplyGate>} />
                    <Route path="careers" element={<LabCareers />} />
                    <Route path="collaboration/form" element={<Navigate to="/collaboration" replace />} />
                    <Route path="careers/internship/apply" element={<Navigate to="/internships/apply" replace />} />
                    <Route path="other-opportunities/verify" element={<Navigate to="/verify?mode=other" replace />} />
                    <Route path="auth" element={<ToAuth />} />
                    <Route path="login" element={<ToAuth mode="login" />} />
                    <Route path="signup" element={<ToAuth mode="signup" />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <Toaster />
              <SonnerToaster />
              <CookieConsent />
            </NotificationProvider>
          </UserProvider>
        </NavigationProvider>
      </AuthProvider>
    </SiteRouter>
  );
}

export default App;
