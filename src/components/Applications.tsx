import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import { SocialRow } from "@/components/BrandSection";
import PageTransition from "@/components/PageTransition";
import { Button, type ButtonProps } from "@/components/ui/button";

/** Set to true to open every apply button and form on this site again. */
export const APPLICATIONS_OPEN: boolean = false;

/** An apply button. While applications are closed it is disabled and says so. */
export const ApplyButton = ({ to, children, ...props }: ButtonProps & { to?: string }) => {
  if (!APPLICATIONS_OPEN) {
    return (
      <Button {...props} onClick={undefined} disabled>
        <Lock className="mr-2 h-4 w-4" /> Applications closed
      </Button>
    );
  }
  return to ? <Button {...props} asChild><Link to={to}>{children}</Link></Button> : <Button {...props}>{children}</Button>;
};

/** "Stay updated with us", with the social accounts. Shown only while applications are closed. */
export const StayUpdated = ({ className = "" }: { className?: string }) =>
  APPLICATIONS_OPEN ? null : (
    <div className={`mx-auto w-full max-w-xl rounded-2xl border border-white/10 bg-black/40 px-6 py-6 text-center backdrop-blur-xl ${className}`}>
      <h2 className="text-lg font-semibold text-white">Stay updated with us</h2>
      <p className="mt-1 text-sm text-gray-300">Applications are closed right now. Follow us to hear when they open.</p>
      <SocialRow className="mt-2 flex-wrap justify-center" />
    </div>
  );

/** Wraps an application form's route: shows the closed page until applications open. */
export const ApplyGate = ({ children }: { children: ReactNode }) =>
  APPLICATIONS_OPEN ? <>{children}</> : (
    <PageTransition>
      <section className="mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">Applications are closed</h1>
        <StayUpdated className="mt-10" />
        <Button variant="outline" asChild className="mt-8">
          <Link to="/careers"><ArrowLeft className="mr-2 h-4 w-4" /> Back to careers</Link>
        </Button>
      </section>
    </PageTransition>
  );
