import { ShieldCheck } from 'lucide-react';

export default function AuthDemoNotice() {
  return (
    <div className="auth-demo-notice">
      <ShieldCheck size={17} />
      <p>
        <strong>Browser-only demo account</strong>
        <span>Profile data stays in this browser. Don’t reuse a password from another service.</span>
      </p>
    </div>
  );
}
