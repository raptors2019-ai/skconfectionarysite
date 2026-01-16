"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

const categories = [
  { value: "classic", label: "Classic" },
  { value: "premium", label: "Premium" },
  { value: "seasonal", label: "Seasonal" },
];

export default function AdminFlavoursPage() {
  const flavours = useQuery(api.flavours.list, {});
  const createFlavour = useMutation(api.flavours.create);
  const updateFlavour = useMutation(api.flavours.update);
  const deleteFlavour = useMutation(api.flavours.remove);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<
    NonNullable<typeof flavours>[0] | null
  >(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    available: true,
  });

  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      description: "",
      available: true,
    });
    setEditingItem(null);
  };

  const handleEdit = (item: NonNullable<typeof flavours>[0]) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category || "",
      description: item.description || "",
      available: item.available,
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      name: formData.name,
      category: formData.category || undefined,
      description: formData.description || undefined,
      available: formData.available,
      sortOrder: editingItem?.sortOrder ?? (flavours?.length ?? 0),
    };

    try {
      if (editingItem) {
        await updateFlavour({ id: editingItem._id, ...data });
        toast.success("Flavour updated");
      } else {
        await createFlavour(data);
        toast.success("Flavour created");
      }
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      toast.error("Failed to save flavour");
    }
  };

  const handleDelete = async (id: Id<"flavours">) => {
    if (!confirm("Are you sure you want to delete this flavour?")) return;
    try {
      await deleteFlavour({ id });
      toast.success("Flavour deleted");
    } catch (error) {
      toast.error("Failed to delete flavour");
    }
  };

  const handleToggleAvailability = async (item: NonNullable<typeof flavours>[0]) => {
    try {
      await updateFlavour({ id: item._id, available: !item.available });
      toast.success(
        item.available ? "Flavour marked unavailable" : "Flavour marked available"
      );
    } catch (error) {
      toast.error("Failed to update availability");
    }
  };

  // Group by category
  const groupedFlavours = flavours?.reduce(
    (acc, item) => {
      const cat = item.category || "classic";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    },
    {} as Record<string, typeof flavours>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif text-brown">Flavours</h1>
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}
        >
          <DialogTrigger asChild>
            <Button className="bg-rose hover:bg-rose-dark text-white">
              <Plus className="mr-2 h-4 w-4" />
              Add Flavour
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingItem ? "Edit Flavour" : "Add Flavour"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Vanilla Bean"
                  required
                />
              </div>
              <div>
                <Label>Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Brief description of the flavour"
                />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="available"
                  checked={formData.available}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, available: checked as boolean })
                  }
                />
                <Label htmlFor="available">Available</Label>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-rose hover:bg-rose-dark text-white"
                >
                  {editingItem ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {flavours === undefined ? (
        <p className="text-brown-light">Loading...</p>
      ) : flavours.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-brown-light mb-4">No flavours yet</p>
            <Button
              onClick={() => setIsDialogOpen(true)}
              variant="outline"
              className="border-rose text-rose"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Flavour
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {categories.map((cat) => {
            const items = groupedFlavours?.[cat.value];
            if (!items || items.length === 0) return null;

            return (
              <Card key={cat.value}>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">
                    {cat.label} Flavours
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {items.map((item) => (
                        <TableRow key={item._id}>
                          <TableCell className="font-medium">
                            {item.name}
                          </TableCell>
                          <TableCell className="text-brown-light">
                            {item.description || "-"}
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                item.available
                                  ? "bg-green-100 text-green-700 cursor-pointer"
                                  : "bg-gray-100 text-gray-600 cursor-pointer"
                              }
                              onClick={() => handleToggleAvailability(item)}
                            >
                              {item.available ? "Available" : "Unavailable"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEdit(item)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete(item._id)}
                                className="text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
