
'use client'

import React, { useState } from "react"
import {
  Card,
  CardContent,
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
import { MoreHorizontal, PlusCircle, CheckCircle, XCircle } from "lucide-react"
import { useData } from "@/context/DataContext"
import { type User } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"

const roleVariantMap: Record<User['role'], "default" | "secondary" | "outline"> = {
  'Administrator': 'default',
  'Editor': 'secondary',
  'Viewer': 'outline',
}

const defaultNewUser: Omit<User, 'id' | 'lastLogin'> = {
  name: '',
  email: '',
  role: 'Viewer'
}

const permissionsByRole = {
  Administrator: {
    dashboard: { view: true },
    orders: { view: true, edit: true, delete: true },
    products: { view: true, add: true, edit: true, delete: true },
    users: { view: true, add: true, edit: true, delete: true },
  },
  Editor: {
    dashboard: { view: true },
    orders: { view: true, edit: true, delete: false },
    products: { view: true, add: true, edit: true, delete: false },
    users: { view: false, add: false, edit: false, delete: false },
  },
  Viewer: {
    dashboard: { view: true },
    orders: { view: true, edit: false, delete: false },
    products: { view: true, add: false, edit: false, delete: false },
    users: { view: false, add: false, edit: false, delete: false },
  },
};

const permissionLabels = {
  view: 'View',
  add: 'Add',
  edit: 'Edit',
  delete: 'Delete',
};

const permissionSections = ['dashboard', 'orders', 'products', 'users'];


export default function UsersPage() {
  const { toast } = useToast()
  const { users, setUsers } = useData()
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false)
  const [isPermissionsDialogOpen, setIsPermissionsDialogOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedRole, setSelectedRole] = useState<User['role'] | ''>('')
  const [newUserData, setNewUserData] = useState(defaultNewUser)

  const handleEditClick = (user: User) => {
    setSelectedUser(user)
    setSelectedRole(user.role)
    setIsEditDialogOpen(true)
  }

  const handleViewPermissionsClick = (user: User) => {
    setSelectedUser(user);
    setIsPermissionsDialogOpen(true);
  };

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

  const handleAddUser = () => {
    if (newUserData.name && newUserData.email) {
      const newUser: User = {
        id: `USR00${users.length + 1}`,
        ...newUserData,
        lastLogin: 'Never',
      }
      setUsers([...users, newUser])
      setIsAddUserDialogOpen(false)
      setNewUserData(defaultNewUser)
      toast({
        title: 'User Added',
        description: `${newUser.name} has been added successfully.`,
      })
    } else {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please fill out all fields.',
      })
    }
  }

  const handleActionClick = (action: string) => {
    toast({
      title: "Coming Soon!",
      description: `The "${action}" functionality is not yet implemented.`,
    })
  }
  
  const UserActions = ({ user }: { user: User }) => (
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
        <DropdownMenuItem onClick={() => handleViewPermissionsClick(user)}>View Permissions</DropdownMenuItem>
        <DropdownMenuItem className="text-destructive" onClick={() => handleActionClick('Delete User')}>Delete User</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-semibold text-lg md:text-2xl">Users</h1>
            <p className="text-sm text-muted-foreground">
              Manage users and their roles.
            </p>
          </div>
          <Button size="sm" className="gap-1 shrink-0" onClick={() => setIsAddUserDialogOpen(true)}>
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Add User</span>
          </Button>
        </div>
        <Card>
          <CardContent className="pt-6">
            {/* Mobile View */}
            <div className="md:hidden">
              {users.map((user) => (
                <Card key={user.id} className="mb-4">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{user.name}</CardTitle>
                        <CardDescription>{user.email}</CardDescription>
                      </div>
                      <UserActions user={user} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Role</span>
                      <Badge variant={roleVariantMap[user.role]} className={roleVariantMap[user.role] === 'default' ? 'bg-primary text-primary-foreground' : ''}>{user.role}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Last Login</span>
                      <span>{user.lastLogin}</span>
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
                        <UserActions user={user} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Role Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-md w-[calc(100%-2rem)] rounded-lg">
          <DialogHeader>
            <DialogTitle>Edit Role for {selectedUser?.name}</DialogTitle>
            <DialogDescription>
              Select a new role for this user.
            </DialogDescription>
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
          <DialogFooter className="flex-col-reverse sm:flex-row gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Add User Dialog */}
      <Dialog open={isAddUserDialogOpen} onOpenChange={setIsAddUserDialogOpen}>
        <DialogContent className="sm:max-w-md w-[calc(100%-2rem)] rounded-lg">
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>
              Enter the details for the new user.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={newUserData.name}
                onChange={(e) => setNewUserData({ ...newUserData, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={newUserData.email}
                onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="role" className="text-right">
                Role
              </Label>
              <Select 
                onValueChange={(value: User['role']) => setNewUserData({ ...newUserData, role: value })} 
                defaultValue={newUserData.role}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Administrator">Administrator</SelectItem>
                  <SelectItem value="Editor">Editor</SelectItem>
                  <SelectItem value="Viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="flex-col-reverse sm:flex-row gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleAddUser}>Add User</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Permissions Dialog */}
      <Dialog open={isPermissionsDialogOpen} onOpenChange={setIsPermissionsDialogOpen}>
        <DialogContent className="sm:max-w-lg w-[calc(100%-2rem)] rounded-lg">
          <DialogHeader>
            <DialogTitle>Permissions for {selectedUser?.name}</DialogTitle>
            <DialogDescription>
              Role: <Badge variant={selectedUser ? roleVariantMap[selectedUser.role] : 'outline'} className={selectedUser && roleVariantMap[selectedUser.role] === 'default' ? 'bg-primary text-primary-foreground' : ''}>
                {selectedUser?.role}
              </Badge>
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="py-4 space-y-4">
              {permissionSections.map((section) => (
                <div key={section}>
                  <h4 className="font-semibold capitalize mb-2">{section}</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                    {Object.entries(permissionLabels).map(([key, label]) => {
                      const hasPermission = (permissionsByRole[selectedUser.role] as any)[section]?.[key] ?? false;
                      return (
                        <div key={key} className="flex items-center gap-2">
                          {hasPermission ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-destructive" />
                          )}
                          <span>{label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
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
  );
}

    