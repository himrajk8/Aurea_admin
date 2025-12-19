'use client'

import React, { useState } from "react"
import {
  Card,
  CardContent,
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
import { MoreHorizontal, PlusCircle } from "lucide-react"
import { users as initialUsers, User } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"

const roleVariantMap: Record<User['role'], "default" | "secondary" | "outline"> = {
  'Administrator': 'default',
  'Editor': 'secondary',
  'Viewer': 'outline',
}

export default function UsersPage() {
  const { toast } = useToast()
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedRole, setSelectedRole] = useState<User['role'] | ''>('')

  const handleEditClick = (user: User) => {
    setSelectedUser(user)
    setSelectedRole(user.role)
    setIsEditDialogOpen(true)
  }

  const handleRoleChange = (role: User['role']) => {
    setSelectedRole(role)
  }

  const handleSaveChanges = () => {
    if (selectedUser && selectedRole) {
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, role: selectedRole } : u))
      setIsEditDialogOpen(false)
      setSelectedUser(null)
      toast({
        title: "User Updated",
        description: `${selectedUser.name}'s role has been changed to ${selectedRole}.`,
      })
    }
  }

  const handleActionClick = (action: string) => {
    toast({
      title: "Coming Soon!",
      description: `The "${action}" functionality is not yet implemented.`,
    })
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center">
          <div className="flex-1">
            <h1 className="font-semibold text-lg md:text-2xl">Users</h1>
            <p className="text-sm text-muted-foreground">
              Manage users and their roles.
            </p>
          </div>
          <Button size="sm" className="ml-auto gap-1" onClick={() => handleActionClick('Add User')}>
            <PlusCircle className="h-4 w-4" />
            Add User
          </Button>
        </div>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="hidden md:table-cell">Last Login</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="grid gap-0.5">
                          <p className="font-medium leading-none">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={roleVariantMap[user.role]} className={roleVariantMap[user.role] === 'default' ? 'bg-primary text-primary-foreground' : ''}>{user.role}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{user.lastLogin}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleEditClick(user)}>Edit Role</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleActionClick('View Permissions')}>View Permissions</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={() => handleActionClick('Delete User')}>Delete User</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Role for {selectedUser?.name}</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Select onValueChange={(value: User['role']) => handleRoleChange(value)} defaultValue={selectedRole || undefined}>
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Administrator">Administrator</SelectItem>
                <SelectItem value="Editor">Editor</SelectItem>
                <SelectItem value="Viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
