import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut, Plus, Activity, Usb } from "lucide-react";
import { toast } from "sonner";
import { AddAnchorModal } from "@/components/AddAnchorModal";
import { AddTagModal } from "@/components/AddTagModal";
import { DistanceDisplay } from "@/components/DistanceDisplay";

interface DistanceReading {
  anchor: string;
  tag: string;
  distance: number;
  rssi?: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [latestReading, setLatestReading] = useState<DistanceReading | null>(null);
  const [showAnchorModal, setShowAnchorModal] = useState(false);
  const [showTagModal, setShowTagModal] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const portRef = useRef<SerialPort | null>(null);
  const readerRef = useRef<ReadableStreamDefaultReader<string> | null>(null);

  // 🔐 Simple offline login check
  useEffect(() => {
    const loggedIn = sessionStorage.getItem("loggedIn");
    if (!loggedIn) navigate("/");
  }, [navigate]);

  const connectToDevice = async () => {
    if (!("serial" in navigator)) {
      toast.error("Your browser does not support Web Serial API. Use Chrome.");
      return;
    }

    try {
      setIsConnecting(true);
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 115200 });

      portRef.current = port;
      setIsConnected(true);
      toast.success("Device connected successfully!");

      readSerialData(port);
    } catch (error) {
      console.error("Error connecting:", error);
      toast.error("Failed to connect");
      setIsConnecting(false);
    }
  };

  const readSerialData = async (port: SerialPort) => {
    try {
      if (!port.readable) return;

      const textDecoder = new TextDecoderStream();
      const readableStreamClosed = (port.readable as any).pipeTo(textDecoder.writable);
      const reader = textDecoder.readable.getReader();

      readerRef.current = reader;
      let buffer = "";

      setIsConnecting(false);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += value;
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.trim()) parseSerialLine(line.trim());
        }
      }

      await readableStreamClosed.catch(() => {});
    } catch (error) {
      console.error("Read error:", error);
      toast.error("Connection lost");
      setIsConnected(false);
    }
  };

  const parseSerialLine = (line: string) => {
    try {
      const parts = line.split("|");
      if (parts.length >= 4) {
        const tag = parts[0].split(":")[1]?.trim();
        const rssi = parts[1].split(":")[1]?.trim();
        const distanceStr = parts[2].split(":")[1]?.replace("m", "").trim();
        const anchor = parts[3].split(":")[1]?.trim();

        const distance = parseFloat(distanceStr);

        if (tag && anchor && !isNaN(distance)) {
          setLatestReading({ tag, anchor, distance, rssi });
        }
      }
    } catch (error) {
      console.error("Parse error:", error);
    }
  };

  const disconnectDevice = async () => {
    try {
      if (readerRef.current) {
        await readerRef.current.cancel();
        readerRef.current = null;
      }

      if (portRef.current) {
        await portRef.current.close();
        portRef.current = null;
      }

      setIsConnected(false);
      setLatestReading(null);
      toast.success("Device disconnected");
    } catch (error) {
      console.error("Disconnect error:", error);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("loggedIn");
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="relative">
        {/* Header */}
        <header className="border-b border-border/50 backdrop-blur-sm bg-card/30">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Indoor Asset Tracking System</h1>
                <p className="text-sm text-muted-foreground">Real-time IoT Monitoring</p>
              </div>
            </div>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-border/50 hover:bg-destructive hover:text-destructive-foreground"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>

        {/* Main content */}
        <main className="container mx-auto px-4 py-8">
          {/* Connect Device */}
          <div className="mb-8 flex justify-center">
            {!isConnected ? (
              <Button
                onClick={connectToDevice}
                disabled={isConnecting}
                size="lg"
                className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
              >
                <Usb className="w-5 h-5 mr-2" />
                {isConnecting ? "Connecting..." : "Connect Device"}
              </Button>
            ) : (
              <Button
                onClick={disconnectDevice}
                size="lg"
                variant="outline"
                className="border-border/50 hover:bg-destructive hover:text-destructive-foreground"
              >
                <Usb className="w-5 h-5 mr-2" />
                Disconnect Device
              </Button>
            )}
          </div>

          {!isConnected && !latestReading && (
            <div className="mb-8 text-center">
              <p className="text-lg text-muted-foreground">
                No device connected. Click "Connect Device" to begin reading live data.
              </p>
            </div>
          )}

          {/* Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
            {/* Anchor */}
            <Card className="bg-gradient-card border-border/50 shadow-lg hover:shadow-glow transition-all">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Anchor Information</CardTitle>
                <CardDescription>Current tracking anchor</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">
                  {latestReading?.anchor || "Waiting..."}
                </p>
              </CardContent>
            </Card>

            {/* Tag */}
            <Card className="bg-gradient-card border-border/50 shadow-glow hover:shadow-glow transition-all">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Tag Information</CardTitle>
                <CardDescription>Tracked asset tag</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">
                  {latestReading?.tag || "Waiting..."}
                </p>
              </CardContent>
            </Card>

            {/* Distance */}
            <Card className="bg-gradient-card border-border/50 shadow-glow transition-all">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Live Distance</CardTitle>
                <CardDescription>Real-time measurement</CardDescription>
              </CardHeader>
              <CardContent>
                <DistanceDisplay distance={latestReading?.distance} />
              </CardContent>
            </Card>

            {/* RSSI */}
            {latestReading?.rssi && (
              <Card className="bg-gradient-card border-border/50 shadow-glow transition-all">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">Signal Strength</CardTitle>
                  <CardDescription>RSSI value</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">
                    {latestReading.rssi} dBm
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button
              onClick={() => setShowAnchorModal(true)}
              className="bg-gradient-primary shadow-glow"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Anchor
            </Button>

            <Button
              onClick={() => setShowTagModal(true)}
              className="bg-gradient-primary shadow-glow"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Tag
            </Button>
          </div>
        </main>
      </div>

      <AddAnchorModal open={showAnchorModal} onOpenChange={setShowAnchorModal} />
      <AddTagModal open={showTagModal} onOpenChange={setShowTagModal} />
    </div>
  );
};

export default Dashboard;