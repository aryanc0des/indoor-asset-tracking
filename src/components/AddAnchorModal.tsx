import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface AddAnchorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddAnchorModal = ({ open, onOpenChange }: AddAnchorModalProps) => {
  const [name, setName] = useState("");
  const [xCoord, setXCoord] = useState("");
  const [yCoord, setYCoord] = useState("");
  const [zCoord, setZCoord] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Anchor "${name}" configuration saved (UI Demo)`);
    onOpenChange(false);
    // Reset form
    setName("");
    setXCoord("");
    setYCoord("");
    setZCoord("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border/50">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Add New Anchor</DialogTitle>
          <DialogDescription>
            Configure a new tracking anchor (UI Demo Only)
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="anchor-name">Anchor Name</Label>
            <Input
              id="anchor-name"
              placeholder="e.g., Anchor A2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-secondary/50 border-border/50"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="x-coord">X Coordinate</Label>
              <Input
                id="x-coord"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={xCoord}
                onChange={(e) => setXCoord(e.target.value)}
                className="bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="y-coord">Y Coordinate</Label>
              <Input
                id="y-coord"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={yCoord}
                onChange={(e) => setYCoord(e.target.value)}
                className="bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="z-coord">Z Coordinate</Label>
              <Input
                id="z-coord"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={zCoord}
                onChange={(e) => setZCoord(e.target.value)}
                className="bg-secondary/50 border-border/50"
              />
            </div>
          </div>
          <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
            Add Anchor
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};