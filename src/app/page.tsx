import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 gap-6">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-slate-900">
        Demograph<span className="text-blue-600">AI</span>
      </h1>
      <p className="text-slate-500 text-lg">
        Ahmet Karadaş Gururla Sunar 🚀
      </p>

      <Card className="w-[350px] shadow-lg">
        <CardContent className="p-6 flex flex-col gap-4">
          <div className="text-sm text-slate-500 font-medium">Sistem Durumu</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-purple-500 animate-pulse"></div>
            <span className="text-sm font-bold text-slate-700">Çalışmaya başladık</span>
          </div>
          <Button className="w-full bg-blue-600 hover:bg-blue-700 mt-2">
            Buton Denemesi
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}