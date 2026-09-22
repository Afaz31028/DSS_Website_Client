"use client";
import { authClient } from "@/lib/auth-client";
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const LoginPage = () => {

    const router = useRouter();

    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const userData = Object.fromEntries(formData);

        console.log(userData)

        if(userData.email==="dssadmin@gmail.com" && userData.password==="Admin123"){
            router.push("/admin/dashboard");
            toast.success("Welcome Back!", { theme: "dark" });
        }
        else{
            toast.error("Login Failed! Please check your credentials.", { theme: "dark" });
        }
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-slate-950 p-4 overflow-hidden selection:bg-cyan-500 selection:text-white">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

            {/* Decorative Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Glass Card Container */}
            <div className="relative w-full max-w-md p-8 md:p-10 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl shadow-cyan-950/20">
                {/* Header */}
                <div className="mb-8 text-center">
                    <div className="inline-flex p-3 mb-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                        Admin Login Form
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Enter your credentials to access the admin portal
                    </p>
                </div>

                {/* Form */}
                <Form className="flex w-full flex-col gap-6" onSubmit={onSubmit}>
                    <TextField
                        isRequired
                        name="email"
                        type="email"
                        validate={(value) => {
                            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                                return "Please enter a valid email address";
                            }
                            return null;
                        }}
                        className="group flex flex-col gap-2"
                    >
                        <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Email</Label>
                        <Input
                            placeholder="john@example.com"
                            className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200"
                        />
                        <FieldError className="text-xs text-rose-400 font-medium mt-1" />
                    </TextField>

                    <TextField
                        isRequired
                        minLength={8}
                        name="password"
                        type="password"
                        validate={(value) => {
                            if (value.length < 8) {
                                return "Password must be at least 8 characters";
                            }
                            if (!/[A-Z]/.test(value)) {
                                return "Password must contain at least one uppercase letter";
                            }
                            if (!/[0-9]/.test(value)) {
                                return "Password must contain at least one number";
                            }
                            return null;
                        }}
                        className="group flex flex-col gap-2"
                    >
                        <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Password</Label>
                        <Input
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200"
                        />
                        <Description className="text-xs text-slate-400 leading-relaxed mt-0.5">
                            Must be at least 8 characters with 1 uppercase and 1 number
                        </Description>
                        <FieldError className="text-xs text-rose-400 font-medium mt-1" />
                    </TextField>

                    <div className="flex gap-2 pt-2">
                        <Button
                            type="submit"
                            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 hover:brightness-110 active:scale-[0.99] transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
                        >
                            Submit
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default LoginPage;