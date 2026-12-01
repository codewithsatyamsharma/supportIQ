import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowRight, Headphones, ShieldCheck, Sparkles } from "lucide-react";

import { registerSchema, type RegisterFormValues } from "../schemas/auth.schema";
import { useRegister } from "../hooks/useAuthMutations";
import { getApiError } from "../../../lib/getApiError";

export default function RegisterPage() {
  const navigate = useNavigate();
  const registerMutation = useRegister();
  const [apiError, setApiError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterFormValues) => {
    setApiError("");
    try {
      await registerMutation.mutateAsync(values);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setApiError(getApiError(error));
    }
  };

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#101c46] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -left-36 top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" /><div className="absolute -bottom-48 right-0 h-[32rem] w-[32rem] rounded-full bg-blue-400/20 blur-3xl" /><div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:48px_48px]" />
        <Link to="/login" className="relative z-10 flex w-fit items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15"><Headphones size={22} /></span><span><span className="block text-lg font-bold tracking-tight">SupportIQ</span><span className="text-xs text-indigo-200">Customer care, made clear</span></span></Link>
        <div className="relative z-10 max-w-xl pb-10"><span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-indigo-100"><Sparkles size={14} /> SUPPORT THAT MOVES WITH YOU</span><h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight xl:text-5xl">Get back to what<br /><span className="text-indigo-300">you came to do.</span></h1><p className="mt-5 max-w-lg text-base leading-7 text-slate-300">Create your account for a simpler way to track orders, understand store policies and get help.</p><div className="mt-9 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4"><ShieldCheck className="shrink-0 text-indigo-300" size={20} /><p className="text-sm leading-6 text-slate-200">Your support history stays connected to your account, so you can pick up where you left off.</p></div></div>
        <p className="relative z-10 text-xs text-slate-400">Helpful support, without the runaround.</p>
      </section>
      <section className="flex min-h-screen items-center justify-center bg-[#f7f8fc] px-5 py-10 sm:px-8 lg:bg-white"><div className="w-full max-w-[440px]">
        <Link to="/login" className="mb-8 flex w-fit items-center gap-2.5 lg:hidden"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white"><Headphones size={20} /></span><span className="text-lg font-bold tracking-tight text-slate-900">SupportIQ</span></Link>
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,.24)] sm:p-9 lg:border-0 lg:p-0 lg:shadow-none"><div className="mb-7"><p className="text-sm font-semibold text-brand-600">Get started</p><h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Create your account</h2><p className="mt-2 text-sm leading-6 text-slate-500">A better support experience starts here.</p></div>
          {apiError && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{apiError}</div>}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div><label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">Full name</label><input id="name" {...register("name")} type="text" autoComplete="name" placeholder="Your name" className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100" />{errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name.message}</p>}</div>
            <div><label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label><input id="email" {...register("email")} type="email" autoComplete="email" placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100" />{errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email.message}</p>}</div>
            <div><label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">Password</label><input id="password" {...register("password")} type="password" autoComplete="new-password" placeholder="At least 8 characters" className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100" />{errors.password && <p className="mt-1.5 text-sm text-red-600">{errors.password.message}</p>}<p className="mt-1.5 text-xs text-slate-400">Use at least 8 characters.</p></div>
            <button type="submit" disabled={registerMutation.isPending} className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:-translate-y-0.5 hover:bg-brand-700 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60">{registerMutation.isPending ? <><Loader2 size={18} className="animate-spin" />Creating account…</> : <>Create account <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" /></>}</button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-semibold text-brand-700 hover:text-brand-600">Sign in</Link></p>
          <div className="mt-7 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400"><ShieldCheck size={14} /> Your account information stays private.</div>
        </div></div></section>
    </main>
  );
}
