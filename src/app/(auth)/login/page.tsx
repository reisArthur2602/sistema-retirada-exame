import { FileText, ScrollText, ShieldCheck } from 'lucide-react';
import { type Metadata } from 'next';
import { redirect } from 'next/navigation';

import { Logo } from '@/components/logo';
import { getSession } from '@/utils/session';

import { LoginForm } from './login-form';

export const metadata: Metadata = {
    title: 'Entrar',
    description: 'Acesse o sistema MeuExame com suas credenciais.',
};

const HIGHLIGHTS = [
    {
        icon: FileText,
        title: 'Cadastre e entregue resultados',
        description: 'Suba o laudo em PDF e gere o link de acesso do paciente em segundos.',
    },
    {
        icon: ShieldCheck,
        title: 'Acesso protegido',
        description:
            'Cada paciente acessa apenas o próprio resultado, validado por CPF e protocolo.',
    },
    {
        icon: ScrollText,
        title: 'Tudo registrado',
        description: 'Cadastros, downloads e acessos ficam guardados na auditoria do sistema.',
    },
];

const LoginPage = async () => {
    const session = await getSession();
    if (session) redirect('/upload');

    return (
        <div className="min-h-dvh grid lg:grid-cols-2">
            {/* ── Lado esquerdo: formulário ── */}
            <div className="flex flex-col bg-background px-6 py-10 sm:px-12">
                <div className="flex-1 flex flex-col justify-center">
                    <div className="w-full max-w-sm mx-auto">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-foreground tracking-tight">
                                Bem-vindo de volta
                            </h1>
                            <p className="text-sm text-muted-foreground mt-1.5">
                                Entre com suas credenciais para acessar o painel.
                            </p>
                        </div>

                        <LoginForm />
                    </div>
                </div>

                <p className="text-xs text-muted-foreground text-center">© 2026 MeuExame</p>
            </div>

            {/* ── Lado direito: painel da marca ── */}
            <div className="hidden lg:flex relative flex-col justify-between overflow-hidden bg-[#101a3d] text-white px-12 py-12">
                {/* Glows de fundo */}
                <div className="absolute -top-32 -right-20 size-96 rounded-full bg-primary/25 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 -left-24 size-80 rounded-full bg-sky-400/10 blur-3xl pointer-events-none" />

                <div className="relative z-10">
                    <Logo variant="light" />
                </div>

                <div className="relative z-10 max-w-md">
                    <h2 className="text-4xl font-extrabold leading-[1.1] tracking-tight">
                        Resultados de exames,
                        <br />
                        <span className="inline-block rounded-2xl bg-sky-300 px-3 pb-1 text-[#101a3d] mt-2">
                            online e seguros
                        </span>
                    </h2>
                    <p className="mt-6 text-lg text-white/65 leading-relaxed">
                        O painel da equipe para cadastrar laudos e entregar resultados aos pacientes
                        com rastreabilidade total.
                    </p>

                    <div className="mt-10 space-y-5">
                        {HIGHLIGHTS.map((item) => (
                            <div key={item.title} className="flex items-start gap-4">
                                <div className="size-10 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                                    <item.icon className="size-5 text-sky-300" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">{item.title}</p>
                                    <p className="text-sm text-white/55 mt-0.5 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="relative z-10 text-sm text-white/40">
                    Acesso restrito à equipe da clínica.
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
