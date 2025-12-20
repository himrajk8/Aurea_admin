
'use client'

import React, { useState } from "react"
import Image from "next/image"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MoreHorizontal, PlusCircle } from "lucide-react"
import { type Product } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"
import { useSearch } from "@/context/SearchContext"
import { useData } from "@/context/DataContext"

const statusVariantMap: Record<Product['status'], "default" | "secondary" | "outline"> = {
  'In Stock': 'default',
  'Low Stock': 'secondary',
  'Out of Stock': 'outline',
}

const defaultNewProduct: Omit<Product, 'id' | 'image'> = {
  name: '',
  price: 0,
  stock: 0,
  status: 'In Stock',
}

export default function ProductsPage() {
  const { toast } = useToast()
  const { products, setProducts, setOrders } = useData();
  const [isAddProductDialogOpen, setIsAddProductDialogOpen] = useState(false)
  const [newProductData, setNewProductData] = useState(defaultNewProduct)
  const { searchQuery } = useSearch();

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const handleAddProduct = () => {
    if (newProductData.name && newProductData.price > 0) {
      const newProduct: Product = {
        id: `PROD00${products.length + 1}`,
        ...newProductData,
        image: { url: `https://picsum.photos/seed/${products.length + 1}/64/64`, hint: 'placeholder' }
      }
      setProducts([...products, newProduct])
      setIsAddProductDialogOpen(false)
      setNewProductData(defaultNewProduct)
      toast({
        title: 'Product Added',
        description: `${newProduct.name} has been added successfully.`,
      })
    } else {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please fill out at least Name and Price.',
      })
    }
  }

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setIsEditDialogOpen(true);
  };
  
  const handleUpdateProduct = () => {
    if (editingProduct) {
      if (!editingProduct.name || editingProduct.price <= 0) {
        toast({
          variant: 'destructive',
          title: 'Validation Error',
          description: 'Name and Price fields are required.',
        });
        return;
      }

      setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));

      // Update orders with the new product price
      setOrders(prevOrders => {
        return prevOrders.map(order => {
          let orderTotal = 0;
          let productFoundInOrder = false;
          const updatedProducts = order.products.map(p => {
            if (p.id === editingProduct.id) {
              productFoundInOrder = true;
              const updatedProduct = { ...p, price: editingProduct.price, name: editingProduct.name };
              orderTotal += updatedProduct.price * updatedProduct.quantity;
              return updatedProduct;
            }
            orderTotal += p.price * p.quantity;
            return p;
          });

          if (productFoundInOrder) {
            return { ...order, products: updatedProducts, total: orderTotal };
          }
          return order;
        });
      });


      toast({
        title: 'Product Updated',
        description: `${editingProduct.name} has been updated successfully.`,
      });
      setIsEditDialogOpen(false);
      setEditingProduct(null);
    }
  };

  const handleActionClick = (action: string) => {
    toast({
      title: "Coming Soon!",
      description: `The "${action}" functionality is not yet implemented.`,
    })
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const ProductActions = ({ product }: { product: Product }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button aria-haspopup="true" size="icon" variant="ghost">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => handleEditClick(product)}>Edit</DropdownMenuItem>
        <DropdownMenuItem className="text-destructive" onClick={() => handleActionClick('Delete')}>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-semibold text-lg md:text-2xl">Products</h1>
            <p className="text-sm text-muted-foreground">
              Manage your products and view their sales performance.
            </p>
          </div>
          <Button size="sm" className="gap-1 shrink-0" onClick={() => setIsAddProductDialogOpen(true)}>
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Add Product</span>
          </Button>
        </div>
        <Card>
          <CardContent className="pt-6">
            {/* Mobile View */}
            <div className="md:hidden">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="mb-4">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-4">
                         <Image
                          alt="Product image"
                          className="aspect-square rounded-md object-cover"
                          height="64"
                          src={product.image.url}
                          width="64"
                          data-ai-hint={product.image.hint}
                        />
                        <div>
                          <CardTitle className="text-lg leading-tight">{product.name}</CardTitle>
                          <CardDescription>₹{product.price.toFixed(2)}</CardDescription>
                        </div>
                      </div>
                      <ProductActions product={product} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Status</span>
                      <Badge variant={statusVariantMap[product.status]} className={statusVariantMap[product.status] === 'default' ? 'bg-primary text-primary-foreground' : ''}>{product.status}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Stock</span>
                      <span>{product.stock}</span>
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
                    <TableHead className="w-[80px] sm:table-cell">
                      <span className="sr-only">Image</span>
                    </TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="sm:table-cell">
                        <Image
                          alt="Product image"
                          className="aspect-square rounded-md object-cover"
                          height="64"
                          src={product.image.url}
                          width="64"
                          data-ai-hint={product.image.hint}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariantMap[product.status]} className={statusVariantMap[product.status] === 'default' ? 'bg-primary text-primary-foreground' : ''}>{product.status}</Badge>
                      </TableCell>
                      <TableCell>
                        ₹{product.price.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        {product.stock}
                      </TableCell>
                      <TableCell>
                        <ProductActions product={product} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
          <CardFooter>
            <div className="text-xs text-muted-foreground">
              Showing <strong>1-{filteredProducts.length}</strong> of <strong>{products.length}</strong> products
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Add Product Dialog */}
      <Dialog open={isAddProductDialogOpen} onOpenChange={setIsAddProductDialogOpen}>
        <DialogContent className="sm:max-w-md w-[calc(100%-2rem)] rounded-lg">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
            <DialogDescription>
              Enter the details for the new product.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={newProductData.name}
                onChange={(e) => setNewProductData({ ...newProductData, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="price" className="text-right">
                Price
              </Label>
              <Input
                id="price"
                type="number"
                value={newProductData.price}
                onChange={(e) => setNewProductData({ ...newProductData, price: parseFloat(e.target.value) || 0 })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="stock" className="text-right">
                Stock
              </Label>
              <Input
                id="stock"
                type="number"
                value={newProductData.stock}
                onChange={(e) => setNewProductData({ ...newProductData, stock: parseInt(e.target.value) || 0 })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Status
              </Label>
              <Select
                onValueChange={(value: Product['status']) => setNewProductData({ ...newProductData, status: value })}
                defaultValue={newProductData.status}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="In Stock">In Stock</SelectItem>
                  <SelectItem value="Low Stock">Low Stock</SelectItem>
                  <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="flex-col-reverse sm:flex-row gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleAddProduct}>Add Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-md w-[calc(100%-2rem)] rounded-lg">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>
              Update the details for {editingProduct?.name}.
            </DialogDescription>
          </DialogHeader>
          {editingProduct && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">
                  Name
                </Label>
                <Input
                  id="edit-name"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-price" className="text-right">
                  Price
                </Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={editingProduct.price}
                  onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-stock" className="text-right">
                  Stock
                </Label>
                <Input
                  id="edit-stock"
                  type="number"
                  value={editingProduct.stock}
                  onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) || 0 })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-status" className="text-right">
                  Status
                </Label>
                <Select
                  onValueChange={(value: Product['status']) => setEditingProduct({ ...editingProduct, status: value })}
                  defaultValue={editingProduct.status}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="In Stock">In Stock</SelectItem>
                    <SelectItem value="Low Stock">Low Stock</SelectItem>
                    <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter className="flex-col-reverse sm:flex-row gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleUpdateProduct}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
