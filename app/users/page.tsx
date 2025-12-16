"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  UserPlus,
  Users,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Shield,
  Mail,
  Key,
  RefreshCw,
  CheckCircle,
  XCircle,
  Filter,
  Download,
  Save,
} from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

// Sample user data
const sampleUsers = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    role: "Admin",
    status: "Active",
    lastActive: "Today at 2:34 PM",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Manager",
    status: "Active",
    lastActive: "Yesterday at 11:20 AM",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    role: "Staff",
    status: "Active",
    lastActive: "May 10, 2023 at 9:00 AM",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    role: "Cashier",
    status: "Inactive",
    lastActive: "April 28, 2023 at 3:15 PM",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david@example.com",
    role: "Staff",
    status: "Active",
    lastActive: "Today at 10:45 AM",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 6,
    name: "Jessica Martinez",
    email: "jessica@example.com",
    role: "Cashier",
    status: "Active",
    lastActive: "Yesterday at 5:30 PM",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 7,
    name: "Robert Taylor",
    email: "robert@example.com",
    role: "Manager",
    status: "Active",
    lastActive: "May 11, 2023 at 1:20 PM",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 8,
    name: "Jennifer Anderson",
    email: "jennifer@example.com",
    role: "Staff",
    status: "Inactive",
    lastActive: "April 15, 2023 at 11:10 AM",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

// Sample roles with permissions
const roles = [
  {
    id: "admin",
    name: "Administrator",
    description: "Full access to all features and settings",
    permissions: [
      "manage_users",
      "manage_inventory",
      "manage_suppliers",
      "manage_orders",
      "manage_settings",
      "view_reports",
      "process_sales",
    ],
  },
  {
    id: "manager",
    name: "Store Manager",
    description: "Manage inventory, suppliers, and view reports",
    permissions: ["manage_inventory", "manage_suppliers", "manage_orders", "view_reports", "process_sales"],
  },
  {
    id: "staff",
    name: "Staff Member",
    description: "Update inventory and process sales",
    permissions: ["manage_inventory", "process_sales"],
  },
  {
    id: "cashier",
    name: "Cashier",
    description: "Process sales only",
    permissions: ["process_sales"],
  },
]

// All available permissions
const allPermissions = [
  { id: "manage_users", name: "Manage Users", description: "Create, edit, and delete user accounts" },
  { id: "manage_inventory", name: "Manage Inventory", description: "Add, edit, and remove inventory items" },
  { id: "manage_suppliers", name: "Manage Suppliers", description: "Add, edit, and remove suppliers" },
  { id: "manage_orders", name: "Manage Orders", description: "Create and manage purchase orders" },
  { id: "manage_settings", name: "Manage Settings", description: "Configure system settings" },
  { id: "view_reports", name: "View Reports", description: "Access and generate reports" },
  { id: "process_sales", name: "Process Sales", description: "Process sales transactions" },
]

export default function UsersPage() {
  const [users, setUsers] = useState(sampleUsers)
  const [filteredUsers, setFilteredUsers] = useState(sampleUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [roleFilter, setRoleFilter] = useState("all")
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)
  const [showUserDialog, setShowUserDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showRoleDialog, setShowRoleDialog] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Filter users based on search term, status, and role
    const filtered = users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || user.status.toLowerCase() === statusFilter.toLowerCase()
      const matchesRole = roleFilter === "all" || user.role.toLowerCase() === roleFilter.toLowerCase()
      return matchesSearch && matchesStatus && matchesRole
    })
    setFilteredUsers(filtered)
  }, [users, searchTerm, statusFilter, roleFilter])

  const handleAddUser = (e) => {
    e.preventDefault()
    setSaving(true)

    // Simulate adding a user
    setTimeout(() => {
      const formData = new FormData(e.target)
      const newUser = {
        id: users.length + 1,
        name: formData.get("name"),
        email: formData.get("email"),
        role: formData.get("role"),
        status: "Active",
        lastActive: "Just now",
        avatar: "/placeholder.svg?height=40&width=40",
      }

      setUsers([...users, newUser])
      setSaving(false)
      setShowUserDialog(false)

      toast({
        title: "User Added",
        description: `${newUser.name} has been added successfully.`,
      })
    }, 1500)
  }

  const handleEditUser = (e) => {
    e.preventDefault()
    setSaving(true)

    // Simulate editing a user
    setTimeout(() => {
      const formData = new FormData(e.target)
      const updatedUser = {
        ...selectedUser,
        name: formData.get("name"),
        email: formData.get("email"),
        role: formData.get("role"),
        status: formData.get("status"),
      }

      setUsers(users.map((user) => (user.id === updatedUser.id ? updatedUser : user)))
      setSaving(false)
      setShowUserDialog(false)
      setSelectedUser(null)

      toast({
        title: "User Updated",
        description: `${updatedUser.name}'s information has been updated.`,
      })
    }, 1500)
  }

  const handleDeleteUser = () => {
    setSaving(true)

    // Simulate deleting a user
    setTimeout(() => {
      setUsers(users.filter((user) => user.id !== selectedUser.id))
      setSaving(false)
      setShowDeleteDialog(false)

      toast({
        title: "User Deleted",
        description: `${selectedUser.name} has been removed.`,
      })

      setSelectedUser(null)
    }, 1500)
  }

  const handleSaveRole = (e) => {
    e.preventDefault()
    setSaving(true)

    // Simulate saving role
    setTimeout(() => {
      setSaving(false)
      setShowRoleDialog(false)
      setSelectedRole(null)

      toast({
        title: "Role Updated",
        description: "Role permissions have been updated successfully.",
      })
    }, 1500)
  }

  const openEditDialog = (user) => {
    setSelectedUser(user)
    setShowUserDialog(true)
  }

  const openDeleteDialog = (user) => {
    setSelectedUser(user)
    setShowDeleteDialog(true)
  }

  const openRoleDialog = (role) => {
    setSelectedRole(role)
    setShowRoleDialog(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold tracking-tight">User Management</h2>
        <div className="flex items-center gap-2">
          <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
            <DialogTrigger asChild>
              <Button className="bg-navy-700 hover:bg-navy-800 text-white">
                <UserPlus className="mr-2 h-4 w-4" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>{selectedUser ? "Edit User" : "Add New User"}</DialogTitle>
                <DialogDescription>
                  {selectedUser ? "Update user information" : "Create a new user account"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={selectedUser ? handleEditUser : handleAddUser}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      defaultValue={selectedUser?.name || ""}
                      className="col-span-3"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      defaultValue={selectedUser?.email || ""}
                      className="col-span-3"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="role" className="text-right">
                      Role
                    </Label>
                    <Select name="role" defaultValue={selectedUser?.role?.toLowerCase() || "staff"}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Administrator</SelectItem>
                        <SelectItem value="manager">Store Manager</SelectItem>
                        <SelectItem value="staff">Staff Member</SelectItem>
                        <SelectItem value="cashier">Cashier</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {selectedUser && (
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="status" className="text-right">
                        Status
                      </Label>
                      <Select name="status" defaultValue={selectedUser?.status?.toLowerCase() || "active"}>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  {!selectedUser && (
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="password" className="text-right">
                        Password
                      </Label>
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        className="col-span-3"
                        required={!selectedUser}
                      />
                    </div>
                  )}
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowUserDialog(false)} type="button">
                    Cancel
                  </Button>
                  <Button type="submit" disabled={saving}>
                    {saving ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        {selectedUser ? "Updating..." : "Creating..."}
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        {selectedUser ? "Update User" : "Create User"}
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-white">
          <TabsTrigger value="users" className="data-[state=active]:bg-navy-700 data-[state=active]:text-white">
            <Users className="mr-2 h-4 w-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="roles" className="data-[state=active]:bg-navy-700 data-[state=active]:text-white">
            <Shield className="mr-2 h-4 w-4" />
            Roles & Permissions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="mt-6 space-y-4">
          <Card className="overflow-hidden shadow-md border-primary/10">
            <CardHeader className="bg-primary/5 pb-3">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <CardTitle>User Accounts</CardTitle>
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      className="pl-9"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[130px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-[130px]">
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="manager">Manager</SelectItem>
                      <SelectItem value="staff">Staff</SelectItem>
                      <SelectItem value="cashier">Cashier</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-4 space-y-4">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <div key={i} className="flex items-center space-x-4">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-[250px]" />
                          <Skeleton className="h-4 w-[200px]" />
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Active</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No users found. Try adjusting your filters.
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredUsers.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-9 w-9">
                                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                                  <AvatarFallback>
                                    {user.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{user.name}</p>
                                  <p className="text-sm text-muted-foreground">{user.email}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={
                                  user.role === "Admin"
                                    ? "bg-red-50 text-red-700 border-red-200"
                                    : user.role === "Manager"
                                      ? "bg-blue-50 text-blue-700 border-blue-200"
                                      : user.role === "Staff"
                                        ? "bg-green-50 text-green-700 border-green-200"
                                        : "bg-purple-50 text-purple-700 border-purple-200"
                                }
                              >
                                {user.role}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div
                                  className={`h-2 w-2 rounded-full ${
                                    user.status === "Active" ? "bg-green-500" : "bg-gray-300"
                                  }`}
                                />
                                <span>{user.status}</span>
                              </div>
                            </TableCell>
                            <TableCell>{user.lastActive}</TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                  <DropdownMenuItem onClick={() => openEditDialog(user)}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Key className="mr-2 h-4 w-4" />
                                    Reset Password
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Mail className="mr-2 h-4 w-4" />
                                    Send Email
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="text-red-600" onClick={() => openDeleteDialog(user)}>
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between p-4 bg-muted/10">
              <div className="text-sm text-muted-foreground">
                Showing {filteredUsers.length} of {users.length} users
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Advanced Filters
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="mt-6 space-y-4">
          <Card className="overflow-hidden shadow-md border-primary/10">
            <CardHeader className="bg-primary/5">
              <CardTitle>Roles & Permissions</CardTitle>
              <CardDescription>Manage user roles and their permissions</CardDescription>
            </CardHeader>
            <CardContent className="p-4">
              {loading ? (
                <div className="space-y-4">
                  {Array(4)
                    .fill(0)
                    .map((_, i) => (
                      <div key={i} className="space-y-2">
                        <Skeleton className="h-6 w-[200px]" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-20 w-full" />
                      </div>
                    ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {roles.map((role) => (
                    <div key={role.id} className="rounded-lg border p-4 bg-white">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-1">
                          <h3 className="text-lg font-medium">{role.name}</h3>
                          <p className="text-sm text-muted-foreground">{role.description}</p>
                        </div>
                        <Button variant="outline" className="bg-white" onClick={() => openRoleDialog(role)}>
                          Edit Permissions
                        </Button>
                      </div>
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {allPermissions.map((permission) => (
                          <div key={permission.id} className="flex items-center gap-2">
                            {role.permissions.includes(permission.id) ? (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-gray-300" />
                            )}
                            <span className="text-sm">{permission.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Delete User Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete User</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this user? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {selectedUser && (
              <div className="flex items-center gap-3 p-4 rounded-lg border">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedUser.avatar || "/placeholder.svg"} alt={selectedUser.name} />
                  <AvatarFallback>
                    {selectedUser.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedUser.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteUser} disabled={saving}>
              {saving ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete User
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Role Dialog */}
      <Dialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Role Permissions</DialogTitle>
            <DialogDescription>
              {selectedRole ? `Configure permissions for the ${selectedRole.name} role` : "Configure role permissions"}
            </DialogDescription>
          </DialogHeader>
          {selectedRole && (
            <form onSubmit={handleSaveRole}>
              <div className="py-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="role-name">Role Name</Label>
                    <Input id="role-name" defaultValue={selectedRole.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role-description">Description</Label>
                    <Input id="role-description" defaultValue={selectedRole.description} />
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label>Permissions</Label>
                    <ScrollArea className="h-[300px] rounded-md border p-4">
                      <div className="space-y-4">
                        {allPermissions.map((permission) => (
                          <div key={permission.id} className="flex items-start space-x-2">
                            <Checkbox
                              id={permission.id}
                              defaultChecked={selectedRole.permissions.includes(permission.id)}
                            />
                            <div className="grid gap-1.5 leading-none">
                              <Label
                                htmlFor={permission.id}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              >
                                {permission.name}
                              </Label>
                              <p className="text-sm text-muted-foreground">{permission.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowRoleDialog(false)} type="button">
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </>
                  )}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
