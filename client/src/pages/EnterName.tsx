import { useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import { WireAvatar } from "@/components/wireframe/WireAvatar";
import { usePlayerStore } from "@/store/playerStore";

export default function EnterName() {
  const [params] = useSearchParams();
  const flow = useMemo(() => params.get("flow") ?? "create", [params]);
  const navigate = useNavigate();
  const name = usePlayerStore((s) => s.name);
  const setName = usePlayerStore((s) => s.setName);

  const next = () => {
    if (!name.trim()) return;
    navigate(flow === "join" ? "/join" : "/create");
  };

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar />
        <div className="flex flex-1 items-center justify-center px-8 py-10">
          <div className="w-full max-w-[380px]">
            <p className="m-0 text-[20px] font-medium text-white">What&apos;s your name?</p>
            <p className="mb-6 mt-1.5 text-[13px] text-white/40">Shown to all players during the game</p>
            <div className="mb-5 flex items-center gap-3.5">
              <WireAvatar name={name || "?"} size={52} />
              <Input
                className="flex-1"
                placeholder="Your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <Button className="block w-full py-2.5 text-center" onClick={next}>
              Continue →
            </Button>
            <div className="mt-4 flex justify-center">
              <Link to="/" className="text-[12px] text-white/35 hover:text-white/60">
                Back
              </Link>
            </div>
          </div>
        </div>
      </MafiaFrame>
    </PageLayout>
  );
}
