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

interface AddTagModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddTagModal = ({ open, onOpenChange }: AddTagModalProps) => {
  const [name, setName] = useState("");
  const [assetType, setAssetType] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Tag "${name}" configuration saved (UI Demo)`);
    onOpenChange(false);
    // Reset form
    setName("");
    setAssetType("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border/50">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Add New Tag</DialogTitle>
          <DialogDescription>
            Configure a new asset tag (UI Demo Only)
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tag-name">Tag Name</Label>
            <Input
              id="tag-name"
              placeholder="e.g., Tag T2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-secondary/50 border-border/50"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="asset-type">Asset Type</Label>
            <Input
              id="asset-type"
              placeholder="e.g., Equipment, Patient, Device"
              value={assetType}
              onChange={(e) => setAssetType(e.target.value)}
              className="bg-secondary/50 border-border/50"
            />
          </div>
          <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
            Add Tag
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};