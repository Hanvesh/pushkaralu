import { signIn } from '../../auth';
export default function SignInPage() {
  return <main className="signin"><section><p className="eyebrow">AUTHORISED GOVERNMENT USE ONLY</p><h1>సమన్వయ <span>/ Samanvaya</span></h1><p>Godavari Pushkaralu 2027 Operations Portal</p><form action={async () => { 'use server'; await signIn('keycloak', { redirectTo: '/' }); }}><button className="primary">Sign in with RMC identity</button></form><small>Use your government/RMC identity. Multi-factor authentication is required for privileged operations. Activity is logged under the approved-use policy.</small></section></main>;
}
