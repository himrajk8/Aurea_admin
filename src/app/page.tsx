
'use client'

import React, { useState, useMemo } from 'react'
import Image from 'next/image'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Activity,
  ChevronDown,
  CreditCard,
  DollarSign,
  MoreHorizontal,
} from "lucide-react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import type { ChartConfig } from "@/components/ui/chart"
import { type RecentSale, type Order } from "@/lib/data";
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useIsMobile } from '@/hooks/use-mobile'
import { useData } from '@/context/DataContext'
import { format, subMonths } from 'date-fns'
import { Separator } from '@/components/ui/separator'

const chartConfig = {
  sales: {
    label: "Sales (₹)",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

type ChartView = "month" | "product"

export default function DashboardPage() {
  const { orders } = useData();
  const [chartView, setChartView] = useState<ChartView>("month");
  const isMobile = useIsMobile();
  const [selectedSale, setSelectedSale] = useState<RecentSale | null>(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);

  const { totalRevenue, salesCount, activeNow, revenueGrowth, salesGrowth, activeGrowth, monthlySalesData, productSalesData, recentSales } = useMemo(() => {
    const now = new Date();
    const lastMonth = subMonths(now, 1);

    const currentMonthOrders = orders.filter(o => {
        const orderDate = new Date(o.date);
        return orderDate >= lastMonth && orderDate <= now;
    });

    const previousMonthOrders = orders.filter(o => {
      const orderDate = new Date(o.date);
      return orderDate >= subMonths(now, 2) && orderDate < lastMonth;
    });
    
    const totalRevenue = currentMonthOrders.reduce((sum, order) => sum + order.total, 0);
    const prevMonthRevenue = previousMonthOrders.reduce((sum, order) => sum + order.total, 0);
    
    const salesCount = currentMonthOrders.length;
    const prevMonthSalesCount = previousMonthOrders.length;

    const revenueGrowth = prevMonthRevenue > 0 ? ((totalRevenue - prevMonthRevenue) / prevMonthRevenue) * 100 : totalRevenue > 0 ? 100 : 0;
    const salesGrowth = prevMonthSalesCount > 0 ? ((salesCount - prevMonthSalesCount) / prevMonthSalesCount) * 100 : salesCount > 0 ? 100 : 0;
    
    // Placeholder static data for Active Now
    const activeNow = 573;
    const activeGrowth = 201;

    // Monthly sales data
    const monthlySales = Array.from({ length: 6 }, (_, i) => {
      const d = subMonths(now, 5 - i);
      return { month: format(d, 'MMMM'), sales: 0 };
    });
    orders.forEach(order => {
      const orderMonth = format(new Date(order.date), 'MMMM');
      const monthData = monthlySales.find(m => m.month === orderMonth);
      if (monthData) {
        monthData.sales += order.total;
      }
    });

    // Product sales data
    const productSales: { [key: string]: number } = {};
    orders.forEach(order => {
      order.products.forEach(p => {
        if (productSales[p.name]) {
          productSales[p.name] += p.price * p.quantity;
        } else {
          productSales[p.name] = p.price * p.quantity;
        }
      });
    });
    const productSalesData = Object.entries(productSales).map(([product, sales]) => ({ product, sales })).slice(0, 5);


    const recentSales: RecentSale[] = [...orders]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);

    return {
      totalRevenue,
      salesCount,
      activeNow,
      revenueGrowth,
      salesGrowth,
      activeGrowth,
      monthlySalesData: monthlySales,
      productSalesData,
      recentSales
    };
  }, [orders]);
  
  const chartData = chartView === 'month' ? monthlySalesData : productSalesData;
  const dataKey = chartView === 'month' ? 'month' : 'product';

  const handleViewDetailsClick = (sale: RecentSale) => {
    setSelectedSale(sale);
    setIsDetailsDialogOpen(true);
  };

  const RecentSalesContent = ({ sale }: { sale: RecentSale }) => {
    const content = (
      <div className="flex items-start gap-4">
        <Avatar className="h-9 w-9 border flex-shrink-0">
          <AvatarFallback>{sale.customer.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-none truncate">{sale.customer.name}</p>
          {!isMobile && (
             <p className="text-sm text-muted-foreground truncate">
              {sale.customer.email}
            </p>
          )}
           <div className="mt-2 space-y-2">
            {sale.products.map(product => (
              <div key={product.id} className="flex items-center gap-2 text-xs">
                <Image 
                  src={product.image.url}
                  alt={product.name}
                  width={24}
                  height={24}
                  className="rounded-sm"
                />
                <span className="text-muted-foreground">{product.quantity} x</span>
                <span className="truncate flex-1">{product.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="font-medium text-right whitespace-nowrap flex-shrink-0">+₹{sale.total.toFixed(2)}</div>
      </div>
    );

    if (isMobile) {
      return (
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">{content}</div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button aria-haspopup="true" size="icon" variant="ghost">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleViewDetailsClick(sale)}>View Details</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }
    
    return content;
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}% from last month
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sales</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{salesCount}</div>
            <p className="text-xs text-muted-foreground">
               {salesGrowth >= 0 ? '+' : ''}{salesGrowth.toFixed(1)}% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{activeNow}</div>
            <p className="text-xs text-muted-foreground">
              +{activeGrowth} since last hour
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Sales Overview</CardTitle>
              <CardDescription>An overview of your sales revenue.</CardDescription>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-auto gap-1"
                >
                  {chartView === 'month' ? 'By Month' : 'By Product'}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setChartView('month')}>
                  By Month
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setChartView('product')}>
                  By Product
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey={dataKey}
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => chartView === 'month' ? value.slice(0, 3) : value}
                />
                <YAxis 
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `₹${value / 1000}K`}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent 
                    indicator="dot" 
                    formatter={(value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value as number)}
                  />}
                />
                <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>
              You made {salesCount} sales this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSales.map((sale, index) => (
                <RecentSalesContent key={index} sale={sale} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sale Details</DialogTitle>
            <DialogDescription>
              Details for the recent sale.
            </DialogDescription>
          </DialogHeader>
          {selectedSale && (
            <div className="grid gap-4 py-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border">
                    <AvatarFallback>{selectedSale.customer.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedSale.customer.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedSale.customer.email}</p>
                </div>
                <div className="ml-auto font-medium">+₹{selectedSale.total.toFixed(2)}</div>
              </div>
              <Separator />
               <div>
                <h3 className="font-semibold mb-2">Products</h3>
                <div className="space-y-4">
                  {selectedSale.products.map((product) => (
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
