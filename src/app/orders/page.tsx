
'use client'

import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { MoreHorizontal } from "lucide-react"
import { type Order } from "@/lib/data"
import { useSearch } from "@/context/SearchContext"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"
import { useData } from "@/context/DataContext"

const statusVariantMap: Record<Order['status'], "default" | "secondary" | "outline" | "destructive"> = {
  'Pending': 'secondary',
  'Shipped': 'default',
  'Delivered': 'outline',
  'Canceled': 'destructive',
}

export default function OrdersPage() {
  const { searchQuery } = useSearch();
  const { toast } = useToast()
  const { orders, setOrders } = useData();
  const [isUpdateStatusDialogOpen, setIsUpdateStatusDialogOpen] = useState(false)
  const [isViewDetailsDialogOpen, setIsViewDetailsDialogOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<Order['status'] | ''>('')

  const filteredOrders = orders.filter((order) =>
    order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.date.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpdateStatusClick = (order: Order) => {
    setSelectedOrder(order)
    setSelectedStatus(order.status)
    setIsUpdateStatusDialogOpen(true)
  }

  const handleViewDetailsClick = (order: Order) => {
    setSelectedOrder(order)
    setIsViewDetailsDialogOpen(true)
  }

  const handleStatusChange = (status: Order['status']) => {
    setSelectedStatus(status)
  }

  const handleSaveChanges = () => {
    if (selectedOrder && selectedStatus) {
      setOrders(orders.map(o => o.id === selectedOrder.id ? { ...o, status: selectedStatus } : o))
      setIsUpdateStatusDialogOpen(false)
      setSelectedOrder(null)
      toast({
        title: "Order Updated",
        description: `Order ${selectedOrder.id} status has been changed to ${selectedStatus}.`,
      })
    }
  }

  const handleActionClick = (action: string) => {
    toast({
      title: "Coming Soon!",
      description: `The "${action}" functionality is not yet implemented.`,
    })
  }
  
  const OrderActions = ({ order }: { order: Order }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button aria-haspopup="true" size="icon" variant="ghost">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => handleViewDetailsClick(order)}>View Details</DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleUpdateStatusClick(order)}>Update Status</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive" onClick={() => handleActionClick('Cancel Order')}>
          Cancel Order
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Orders</CardTitle>
          <CardDescription>
            A list of all recent orders in your store.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Mobile View */}
          <div className="md:hidden">
            {filteredOrders.map((order) => (
              <Card key={order.id} className="mb-4">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{order.customer.name}</CardTitle>
                      <CardDescription>{order.id}</CardDescription>
                    </div>
                    <OrderActions order={order} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant={statusVariantMap[order.status]} className={statusVariantMap[order.status] === 'default' ? 'bg-primary text-primary-foreground' : ''}>{order.status}</Badge>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Date</span>
                    <span>{order.date}</span>
                  </div>
                  <div className="flex justify-between items-center font-semibold">
                    <span className="text-muted-foreground">Total</span>
                    <span>₹{order.total.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Desktop View */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>
                      <div className="font-medium">{order.customer.name}</div>
                      <div className="text-sm text-muted-foreground">{order.customer.email}</div>
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariantMap[order.status]} className={statusVariantMap[order.status] === 'default' ? 'bg-primary text-primary-foreground' : ''}>{order.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">₹{order.total.toFixed(2)}</TableCell>
                    <TableCell>
                      <OrderActions order={order} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Update Status Dialog */}
      <Dialog open={isUpdateStatusDialogOpen} onOpenChange={setIsUpdateStatusDialogOpen}>
        <DialogContent className="sm:max-w-md w-[calc(100%-2rem)] rounded-lg">
          <DialogHeader>
            <DialogTitle>Update Status for Order {selectedOrder?.id}</DialogTitle>
            <DialogDescription>
              Select a new status for the order. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Select onValueChange={(value: Order['status']) => handleStatusChange(value)} defaultValue={selectedStatus || undefined}>
              <SelectTrigger>
                <SelectValue placeholder="Select a status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Shipped">Shipped</SelectItem>
                <SelectItem value="Delivered">Delivered</SelectItem>
                <SelectItem value="Canceled">Canceled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-end gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* View Details Dialog */}
      <Dialog open={isViewDetailsDialogOpen} onOpenChange={setIsViewDetailsDialogOpen}>
        <DialogContent className="w-[calc(100%-2rem)] sm:max-w-lg rounded-lg">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <DialogDescription>
              Order ID: {selectedOrder?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-4">
                <div className="grid gap-1">
                  <h3 className="font-semibold">Customer</h3>
                  <p>{selectedOrder.customer.name}</p>
                  <p className="text-sm text-muted-foreground break-all">{selectedOrder.customer.email}</p>
                </div>
                <div className="grid gap-1">
                  <h3 className="font-semibold">Order Info</h3>
                  <p>Date: {selectedOrder.date}</p>
                  <p>Status: <Badge variant={statusVariantMap[selectedOrder.status]} className={statusVariantMap[selectedOrder.status] === 'default' ? 'bg-primary text-primary-foreground' : ''}>{selectedOrder.status}</Badge></p>
                </div>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Products</h3>
                <div className="space-y-4">
                  {selectedOrder.products.map((product) => (
                    <div key={product.id} className="flex items-start justify-between gap-4">
                      <Image
                        alt={product.name}
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={product.image.url}
                        width="64"
                        data-ai-hint={product.image.hint}
                      />
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {product.quantity}</p>
                      </div>
                      <p className="font-medium text-right whitespace-nowrap">₹{(product.price * product.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Separator />
              <div className="flex justify-end items-center">
                <h3 className="font-semibold mr-2">Total:</h3>
                <p className="text-lg font-bold">₹{selectedOrder.total.toFixed(2)}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

    