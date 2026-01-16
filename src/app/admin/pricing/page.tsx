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
import { Plus, Pencil, Trash2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

const categories = [
  { value: "single-tier", label: "Single Tier" },
  { value: "two-tier", label: "Two Tier" },
  { value: "multi-tier", label: "Multi-Tier" },
  { value: "faux-tiers", label: "Faux Tiers" },
  { value: "slab-cakes", label: "Slab Cakes" },
];

export default function AdminPricingPage() {
  const pricing = useQuery(api.pricing.list, {});
  const createPricing = useMutation(api.pricing.create);
  const updatePricing = useMutation(api.pricing.update);
  const deletePricing = useMutation(api.pricing.remove);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<
    NonNullable<typeof pricing>[0] | null
  >(null);
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    servings: "",
    price: "",
    description: "",
  });

  const resetForm = () => {
    setFormData({
      category: "",
      name: "",
      servings: "",
      price: "",
      description: "",
    });
    setEditingItem(null);
  };

  const handleEdit = (item: NonNullable<typeof pricing>[0]) => {
    setEditingItem(item);
    setFormData({
      category: item.category,
      name: item.name,
      servings: item.servings || "",
      price: item.price.toString(),
      description: item.description || "",
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      category: formData.category,
      name: formData.name,
      servings: formData.servings || undefined,
      price: parseFloat(formData.price),
      description: formData.description || undefined,
      sortOrder: editingItem?.sortOrder ?? (pricing?.length ?? 0),
    };

    try {
      if (editingItem) {
        await updatePricing({ id: editingItem._id, ...data });
        toast.success("Pricing updated");
      } else {
        await createPricing(data);
        toast.success("Pricing created");
      }
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      toast.error("Failed to save pricing");
    }
  };

  const handleDelete = async (id: Id<"pricing">) => {
    if (!confirm("Are you sure you want to delete this pricing item?")) return;
    try {
      await deletePricing({ id });
      toast.success("Pricing deleted");
    } catch (error) {
      toast.error("Failed to delete pricing");
    }
  };

  // Group by category
  const groupedPricing = pricing?.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, typeof pricing>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif text-brown">Pricing</h1>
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
              Add Pricing
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingItem ? "Edit Pricing" : "Add Pricing"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Category *</Label>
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
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder='e.g., 6" Round'
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="servings">Servings</Label>
                  <Input
                    id="servings"
                    value={formData.servings}
                    onChange={(e) =>
                      setFormData({ ...formData, servings: e.target.value })
                    }
                    placeholder="e.g., 8-10 servings"
                  />
                </div>
                <div>
                  <Label htmlFor="price">Price *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Optional description"
                />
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

      {pricing === undefined ? (
        <p className="text-brown-light">Loading...</p>
      ) : pricing.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-brown-light mb-4">No pricing items yet</p>
            <Button
              onClick={() => setIsDialogOpen(true)}
              variant="outline"
              className="border-rose text-rose"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Pricing Item
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {categories.map((cat) => {
            const items = groupedPricing?.[cat.value];
            if (!items || items.length === 0) return null;

            return (
              <Card key={cat.value}>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">
                    {cat.label}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Servings</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {items.map((item) => (
                        <TableRow key={item._id}>
                          <TableCell className="font-medium">
                            {item.name}
                          </TableCell>
                          <TableCell>{item.servings || "-"}</TableCell>
                          <TableCell className="font-serif">
                            {formatPrice(item.price)}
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
