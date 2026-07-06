import { PlatformProvider } from "../context/PlatformContext";
import AppShell from "../components/AppShell";

export default function Home() {
  return (
    <PlatformProvider>
      <AppShell />
    </PlatformProvider>
  );
}
