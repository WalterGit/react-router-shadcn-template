import { SimpleModeToggle } from "~/components/simple-mode-toggle";
import { SimpleThemeProvider } from "~/components/simple-theme-provider";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import logoDark from "./_images/logo-dark.svg";
import logoLight from "./_images/logo-light.svg";
import type { Route } from "./+types/index";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "Task Master - React Router App" },
    { name: "description", content: "Welcome to Task Master!" },
  ];
}

export default function Welcome() {
  return (
    <SimpleThemeProvider defaultTheme="system">
      <div className="min-h-screen bg-background text-foreground">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-[120px]">
                <img src={logoLight} alt="React Router" className="block w-full dark:hidden" />
                <img src={logoDark} alt="React Router" className="hidden w-full dark:block" />
              </div>
              <h1 className="text-2xl font-bold">Task Master</h1>
            </div>
            <SimpleModeToggle />
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>🌙 Dark Mode Configurado!</CardTitle>
                <CardDescription>Sistema de temas completo e funcional</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Use o botão no canto superior direito para alternar entre temas claro, escuro e
                  automático.
                </p>
                <Button>Testar Componente</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>✨ Features Implementadas</CardTitle>
                <CardDescription>O que foi configurado</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2">
                  <li>✅ Theme Provider simplificado</li>
                  <li>✅ LocalStorage para persistência</li>
                  <li>✅ Toggle component funcional</li>
                  <li>✅ Suporte ao tema do sistema</li>
                  <li>✅ Transições suaves</li>
                  <li>✅ Sem dependência de cookies</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>🚀 Como usar</CardTitle>
                <CardDescription>Implementação em outros componentes</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2">
                  <li>• Importe `SimpleThemeProvider`</li>
                  <li>• Use `SimpleModeToggle` onde necessário</li>
                  <li>• Classes `dark:` funcionam automaticamente</li>
                  <li>• Tema é salvo no localStorage</li>
                  <li>• Funciona offline</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 lg:col-span-3">
              <CardHeader>
                <CardTitle>📚 Próximos Passos</CardTitle>
                <CardDescription>Como expandir o dark mode para toda a aplicação</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Para usar globalmente:</h4>
                    <ul className="text-sm space-y-1">
                      <li>1. Adicione `SimpleThemeProvider` no root.tsx</li>
                      <li>2. Substitua qualquer outro theme provider</li>
                      <li>3. Use `SimpleModeToggle` em layouts</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Classes Tailwind úteis:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• `dark:bg-gray-900` para fundos escuros</li>
                      <li>• `dark:text-white` para texto claro</li>
                      <li>• `dark:border-gray-700` para bordas</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SimpleThemeProvider>
  );
}
