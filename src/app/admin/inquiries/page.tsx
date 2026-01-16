"use client";

export const dynamic = "force-dynamic";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Eye, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  new: "bg-rose/10 text-rose",
  contacted: "bg-blue-100 text-blue-700",
  quoted: "bg-amber-100 text-amber-700",
  booked: "bg-green-100 text-green-700",
};

export default function AdminInquiriesPage() {
  const inquiries = useQuery(api.inquiries.list, {});
  const updateStatus = useMutation(api.inquiries.updateStatus);
  const deleteInquiry = useMutation(api.inquiries.remove);

  const handleStatusChange = async (
    id: Id<"inquiries">,
    status: string
  ) => {
    try {
      await updateStatus({ id, status });
      toast.success("Status updated");
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id: Id<"inquiries">) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      await deleteInquiry({ id });
      toast.success("Inquiry deleted");
    } catch (error) {
      toast.error("Failed to delete inquiry");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-serif text-brown mb-8">Inquiries</h1>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Event Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries === undefined ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : inquiries.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-8 text-brown-light"
                  >
                    No inquiries yet
                  </TableCell>
                </TableRow>
              ) : (
                inquiries.map((inquiry) => (
                  <TableRow key={inquiry._id}>
                    <TableCell className="whitespace-nowrap">
                      {formatDate(inquiry._creationTime)}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{inquiry.fullName}</p>
                        <p className="text-sm text-brown-light">
                          {inquiry.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{inquiry.serviceType || "-"}</TableCell>
                    <TableCell>
                      {inquiry.eventDate
                        ? new Date(inquiry.eventDate).toLocaleDateString()
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={inquiry.status}
                        onValueChange={(value) =>
                          handleStatusChange(inquiry._id, value)
                        }
                      >
                        <SelectTrigger className="w-28">
                          <Badge className={statusColors[inquiry.status]}>
                            {inquiry.status}
                          </Badge>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="contacted">Contacted</SelectItem>
                          <SelectItem value="quoted">Quoted</SelectItem>
                          <SelectItem value="booked">Booked</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Inquiry Details</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="text-sm font-medium text-brown-light">
                                    Name
                                  </h4>
                                  <p>{inquiry.fullName}</p>
                                </div>
                                <div>
                                  <h4 className="text-sm font-medium text-brown-light">
                                    Email
                                  </h4>
                                  <a
                                    href={`mailto:${inquiry.email}`}
                                    className="text-rose hover:underline"
                                  >
                                    {inquiry.email}
                                  </a>
                                </div>
                                {inquiry.phone && (
                                  <div>
                                    <h4 className="text-sm font-medium text-brown-light">
                                      Phone
                                    </h4>
                                    <a
                                      href={`tel:${inquiry.phone}`}
                                      className="text-rose hover:underline"
                                    >
                                      {inquiry.phone}
                                    </a>
                                  </div>
                                )}
                                <div>
                                  <h4 className="text-sm font-medium text-brown-light">
                                    Event Date
                                  </h4>
                                  <p>
                                    {inquiry.eventDate
                                      ? new Date(
                                          inquiry.eventDate
                                        ).toLocaleDateString()
                                      : "-"}
                                  </p>
                                </div>
                                <div>
                                  <h4 className="text-sm font-medium text-brown-light">
                                    Service Type
                                  </h4>
                                  <p>{inquiry.serviceType || "-"}</p>
                                </div>
                                <div>
                                  <h4 className="text-sm font-medium text-brown-light">
                                    Heard From
                                  </h4>
                                  <p>{inquiry.heardFrom || "-"}</p>
                                </div>
                              </div>
                              {inquiry.message && (
                                <div>
                                  <h4 className="text-sm font-medium text-brown-light mb-1">
                                    Message
                                  </h4>
                                  <p className="text-sm bg-cream p-3 rounded-lg">
                                    {inquiry.message}
                                  </p>
                                </div>
                              )}
                              <div className="flex items-center gap-2 text-sm text-brown-light">
                                <span>Newsletter opt-in:</span>
                                <span>
                                  {inquiry.newsletterOptIn ? "Yes" : "No"}
                                </span>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(inquiry._id)}
                          className="text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
