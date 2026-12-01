import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, ArrowRight, Headphones, ShieldCheck, PackageCheck, Sparkles } from "lucide-react";

import { loginSchema, type LoginFormValues } from "../schemas/auth.schema";
import { useLogin } from "../hooks/useAuthMutations";
import { getApiError } from "../../../lib/getApiError";

export default function LoginPage() {
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginFormValues) => {
    setApiError("");
    try {
      await loginMutation.mutateAsync(values);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setApiError(getApiError(error));
    }
  };

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#101c46] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -left-36 top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-48 right-0 h-[32rem] w-[32rem] rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:48px_48px]" />
        <Link to="/login" className="relative z-10 flex w-fit items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15"><Headphones size={22} /></span>
          <span><span className="block text-lg font-bold tracking-tight">SupportIQ</span><span className="text-xs text-indigo-200">Customer care, made clear</span></span>
        </Link>
        <div className="relative z-10 max-w-xl pb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-indigo-100"><Sparkles size={14} /> YOUR SUPPORT, IN ONE PLACE</span>
          <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight xl:text-5xl">A little less waiting.<br /><span className="text-indigo-300">A lot more clarity.</span></h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">Track an order, get a straight answer about a policy, or bring in a person when you need one.</p>
          <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur"><PackageCheck className="text-indigo-300" size={20} /><p className="mt-3 text-sm font-semibold">Order updates</p><p className="mt-1 text-xs leading-5 text-slate-300">Your delivery details, when you need them.</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur"><ShieldCheck className="text-indigo-300" size={20} /><p className="mt-3 text-sm font-semibold">Answers you can trust</p><p className="mt-1 text-xs leading-5 text-slate-300">Clear guidance from real store policies.</p></div>
          </div>
        </div>
        <p className="relative z-10 text-xs text-slate-400">Helpful support, without the runaround.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center bg-[#f7f8fc] px-5 py-10 sm:px-8 lg:bg-white">
        <div className="w-full max-w-[420px]">
          <Link to="/login" className="mb-10 flex w-fit items-center gap-2.5 lg:hidden"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white"><Headphones size={20} /></span><span className="text-lg font-bold tracking-tight text-slate-900">SupportIQ</span></Link>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,.24)] sm:p-9 lg:border-0 lg:p-0 lg:shadow-none">
            <div className="mb-8"><p className="text-sm font-semibold text-brand-600">Welcome back</p><h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Sign in to continue</h2><p className="mt-2 text-sm leading-6 text-slate-500">Your orders and support conversations are waiting.</p></div>
            {apiError && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{apiError}</div>}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div><label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label><input id="email" {...register("email")} type="email" autoComplete="email" placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100" />{errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email.message}</p>}</div>
              <div><div className="mb-2 flex items-center justify-between"><label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label></div><div className="relative"><input id="password" {...register("password")} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100" /><button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{errors.password && <p className="mt-1.5 text-sm text-red-600">{errors.password.message}</p>}</div>
              <button type="submit" disabled={loginMutation.isPending} className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-indigo-600/25 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60">{loginMutation.isPending ? <><Loader2 size={18} className="animate-spin" />Signing in…</> : <>Sign in <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" /></>}</button>
            </form>
            <p className="mt-7 text-center text-sm text-slate-500">New to SupportIQ? <Link to="/register" className="font-semibold text-brand-700 hover:text-brand-600">Create an account</Link></p>
            <div className="mt-8 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400"><ShieldCheck size={14} /> Your account information stays private.</div>
          </div>
        </div>
      </section>
    </main>
  );
}
