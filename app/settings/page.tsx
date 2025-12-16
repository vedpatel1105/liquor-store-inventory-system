"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/components/ui/use-toast"
import {
  Bell,
  User,
  Lock,
  Palette,
  Database,
  Printer,
  CreditCard,
  BarChart,
  Save,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Trash,
  Download,
  Upload,
  Shield,
  Mail,
  Phone,
  Building,
  FileText,
  SettingsIcon,
  HelpCircle,
  LogOut,
  Computer,
  Smartphone,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"

export default function SettingsPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [progress, setProgress] = useState(13)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Simulate progress increase
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleSaveProfile = (e) => {
    e.preventDefault()
    setSaving(true)
    // Simulate saving
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Profile Updated",
        description: "Your profile information has been updated successfully.",
      })
    }, 1500)
  }

  const handleSavePassword = (e) => {
    e.preventDefault()
    setSaving(true)
    // Simulate saving
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Password Updated",
        description: "Your password has been changed successfully.",
      })
    }, 1500)
  }

  const handleSaveNotifications = (e) => {
    e.preventDefault()
    setSaving(true)
    // Simulate saving
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Notification Settings Updated",
        description: "Your notification preferences have been saved.",
      })
    }, 1500)
  }

  const handleSaveAppearance = (e) => {
    e.preventDefault()
    setSaving(true)
    // Simulate saving
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Appearance Settings Updated",
        description: "Your appearance preferences have been saved.",
      })
    }, 1500)
  }

  const handleBackupData = () => {
    setSaving(true)
    // Simulate backup
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Backup Created",
        description: "Your data has been backed up successfully.",
      })
    }, 2000)
  }

  const handleRestoreData = () => {
    setSaving(true)
    // Simulate restore
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Data Restored",
        description: "Your data has been restored successfully.",
      })
    }, 2000)
  }

  const handleExportData = () => {
    setSaving(true)
    // Simulate export
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Data Exported",
        description: "Your data has been exported successfully.",
      })
    }, 1500)
  }

  const handleImportData = () => {
    setSaving(true)
    // Simulate import
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Data Imported",
        description: "Your data has been imported successfully.",
      })
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-white">
            <CheckCircle className="mr-1 h-3 w-3 text-green-500" />
            All systems operational
          </Badge>
          <Badge className="bg-navy-700">
            <AlertCircle className="mr-1 h-3 w-3" />
            Updates available
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <div className="col-span-7 md:col-span-5">
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-white">
              <TabsTrigger value="profile" className="data-[state=active]:bg-navy-700 data-[state=active]:text-black">
                <User className="mr-2 h-4 w-4" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-navy-700 data-[state=active]:text-black">
                <Lock className="mr-2 h-4 w-4" />
                Security
              </TabsTrigger>
              <TabsTrigger
                value="notifications"
                className="data-[state=active]:bg-navy-700 data-[state=active]:text-black"
              >
                <Bell className="mr-2 h-4 w-4" />
                Notifications
              </TabsTrigger>
              <TabsTrigger
                value="appearance"
                className="data-[state=active]:bg-navy-700 data-[state=active]:text-black"
              >
                <Palette className="mr-2 h-4 w-4" />
                Appearance
              </TabsTrigger>
              <TabsTrigger value="data" className="data-[state=active]:bg-navy-700 data-[state=active]:text-black">
                <Database className="mr-2 h-4 w-4" />
                Data
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Profile Information</CardTitle>
                  <CardDescription>Update your account profile information and preferences.</CardDescription>
                </CardHeader>
                {loading ? (
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-20 w-full" />
                    </div>
                  </CardContent>
                ) : (
                  <form onSubmit={handleSaveProfile}>
                    <CardContent className="space-y-4">
                      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                        <Avatar className="h-20 w-20 border-2 border-navy-200">
                          <AvatarImage src="/placeholder.svg?height=80&width=80" alt="@user" />
                          <AvatarFallback className="bg-navy-700 text-white text-xl">JS</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <h3 className="text-lg font-medium text-navy-900">Profile Picture</h3>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-white">
                              Change
                            </Button>
                            <Button variant="outline" size="sm" className="bg-white text-red-500">
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue="John Smith" className="bg-white" />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input id="email" type="email" defaultValue="john@example.com" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" defaultValue="+1 (555) 123-4567" className="bg-white" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="role">Role</Label>
                          <Select defaultValue="manager">
                            <SelectTrigger id="role" className="bg-white">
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
                        <div className="space-y-2">
                          <Label htmlFor="language">Language</Label>
                          <Select defaultValue="en">
                            <SelectTrigger id="language" className="bg-white">
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="es">Spanish</SelectItem>
                              <SelectItem value="fr">French</SelectItem>
                              <SelectItem value="de">German</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea
                          id="bio"
                          placeholder="Tell us about yourself"
                          defaultValue="Store manager with 5+ years of experience in liquor retail."
                          className="min-h-32 bg-white"
                        />
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" className="bg-white">
                        Cancel
                      </Button>
                      <Button type="submit" className="bg-navy-700 hover:bg-navy-800 text-white" disabled={saving}>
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
                    </CardFooter>
                  </form>
                )}
              </Card>

              <Card className="glass-card mt-6">
                <CardHeader>
                  <CardTitle className="text-navy-900">Business Information</CardTitle>
                  <CardDescription>Update your store and business details.</CardDescription>
                </CardHeader>
                {loading ? (
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </CardContent>
                ) : (
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="business-name">Business Name</Label>
                      <Input id="business-name" defaultValue="Premium Liquor Store" className="bg-white" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="tax-id">Tax ID / Business Number</Label>
                        <Input id="tax-id" defaultValue="123-45-6789" className="bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="license">Liquor License Number</Label>
                        <Input id="license" defaultValue="LIQ-2023-78901" className="bg-white" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Business Address</Label>
                      <Textarea
                        id="address"
                        defaultValue="123 Main Street, Suite 101, Anytown, CA 12345"
                        className="bg-white"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch id="business-active" defaultChecked />
                      <Label htmlFor="business-active">Business is currently active</Label>
                    </div>
                  </CardContent>
                )}
                <CardFooter className="flex justify-between">
                  <Button variant="outline" className="bg-white">
                    Cancel
                  </Button>
                  <Button className="bg-navy-700 hover:bg-navy-800 text-white">
                    <Save className="mr-2 h-4 w-4" />
                    Save Business Info
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="mt-6 space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Change Password</CardTitle>
                  <CardDescription>Update your password to maintain account security.</CardDescription>
                </CardHeader>
                {loading ? (
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </CardContent>
                ) : (
                  <form onSubmit={handleSavePassword}>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" className="bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" className="bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input id="confirm-password" type="password" className="bg-white" />
                      </div>

                      <div className="space-y-2">
                        <Label>Password Strength</Label>
                        <Progress value={85} className="h-2" />
                        <p className="text-sm text-navy-600">
                          Strong password: Use a mix of letters, numbers, and symbols.
                        </p>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" className="bg-white">
                        Cancel
                      </Button>
                      <Button type="submit" className="bg-navy-700 hover:bg-navy-800 text-white" disabled={saving}>
                        {saving ? (
                          <>
                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                            Updating...
                          </>
                        ) : (
                          <>
                            <Save className="mr-2 h-4 w-4" />
                            Update Password
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </form>
                )}
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Two-Factor Authentication</CardTitle>
                  <CardDescription>Add an extra layer of security to your account.</CardDescription>
                </CardHeader>
                {loading ? (
                  <CardContent className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                ) : (
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-4 bg-white">
                      <div className="space-y-0.5">
                        <div className="flex items-center">
                          <Shield className="mr-2 h-5 w-5 text-navy-700" />
                          <span className="text-sm font-medium">Two-Factor Authentication</span>
                        </div>
                        <p className="text-sm text-navy-600">
                          Protect your account with an additional verification step.
                        </p>
                      </div>
                      <Switch id="2fa" />
                    </div>

                    <div className="flex items-center justify-between rounded-lg border p-4 bg-white">
                      <div className="space-y-0.5">
                        <div className="flex items-center">
                          <Mail className="mr-2 h-5 w-5 text-navy-700" />
                          <span className="text-sm font-medium">Email Authentication</span>
                        </div>
                        <p className="text-sm text-navy-600">Receive security codes via email.</p>
                      </div>
                      <Switch id="email-auth" defaultChecked />
                    </div>

                    <div className="flex items-center justify-between rounded-lg border p-4 bg-white">
                      <div className="space-y-0.5">
                        <div className="flex items-center">
                          <Phone className="mr-2 h-5 w-5 text-navy-700" />
                          <span className="text-sm font-medium">SMS Authentication</span>
                        </div>
                        <p className="text-sm text-navy-600">Receive security codes via text message.</p>
                      </div>
                      <Switch id="sms-auth" />
                    </div>
                  </CardContent>
                )}
                <CardFooter>
                  <Button className="w-full bg-navy-700 hover:bg-navy-800 text-white">
                    <Shield className="mr-2 h-4 w-4" />
                    Configure Security Options
                  </Button>
                </CardFooter>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Login Sessions</CardTitle>
                  <CardDescription>Manage your active login sessions.</CardDescription>
                </CardHeader>
                {loading ? (
                  <CardContent className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                ) : (
                  <CardContent className="space-y-4">
                    <div className="rounded-lg border p-4 bg-white">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-green-100 p-2 rounded-full">
                            <Computer className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">Current Session</p>
                            <p className="text-xs text-navy-600">Windows 11 • Chrome • New York, USA</p>
                            <p className="text-xs text-navy-600">Started: May 9, 2023 at 9:41 AM</p>
                          </div>
                        </div>
                        <Badge className="bg-green-500">Active Now</Badge>
                      </div>
                    </div>

                    <div className="rounded-lg border p-4 bg-white">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-gray-100 p-2 rounded-full">
                            <Smartphone className="h-5 w-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">Mobile Session</p>
                            <p className="text-xs text-navy-600">iOS 16 • Safari • Boston, USA</p>
                            <p className="text-xs text-navy-600">Last active: May 8, 2023 at 3:12 PM</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="text-red-500 bg-white">
                          Revoke
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                )}
                <CardFooter>
                  <Button variant="outline" className="w-full bg-white text-red-500">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log Out All Other Sessions
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="mt-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Notification Preferences</CardTitle>
                  <CardDescription>Configure how and when you receive notifications.</CardDescription>
                </CardHeader>
                {loading ? (
                  <CardContent className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                ) : (
                  <form onSubmit={handleSaveNotifications}>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-navy-900">Inventory Notifications</h3>
                        <div className="grid gap-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="low-stock">Low Stock Alerts</Label>
                              <p className="text-sm text-navy-600">
                                Receive notifications when products are running low.
                              </p>
                            </div>
                            <Switch id="low-stock" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="expiring">Expiring Products</Label>
                              <p className="text-sm text-navy-600">
                                Receive notifications about products nearing expiration.
                              </p>
                            </div>
                            <Switch id="expiring" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="price-changes">Price Changes</Label>
                              <p className="text-sm text-navy-600">
                                Receive notifications about supplier price changes.
                              </p>
                            </div>
                            <Switch id="price-changes" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-navy-900">Order Notifications</h3>
                        <div className="grid gap-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="order-status">Order Status Updates</Label>
                              <p className="text-sm text-navy-600">Receive notifications when order status changes.</p>
                            </div>
                            <Switch id="order-status" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="delivery">Delivery Notifications</Label>
                              <p className="text-sm text-navy-600">Receive notifications about upcoming deliveries.</p>
                            </div>
                            <Switch id="delivery" defaultChecked />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-navy-900">System Notifications</h3>
                        <div className="grid gap-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="system-updates">System Updates</Label>
                              <p className="text-sm text-navy-600">
                                Receive notifications about system updates and maintenance.
                              </p>
                            </div>
                            <Switch id="system-updates" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="security-alerts">Security Alerts</Label>
                              <p className="text-sm text-navy-600">
                                Receive notifications about security-related events.
                              </p>
                            </div>
                            <Switch id="security-alerts" defaultChecked />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-navy-900">Notification Channels</h3>
                        <div className="grid gap-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="email-notifications">Email</Label>
                              <p className="text-sm text-navy-600">Receive notifications via email.</p>
                            </div>
                            <Switch id="email-notifications" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="push-notifications">Push Notifications</Label>
                              <p className="text-sm text-navy-600">Receive notifications in your browser.</p>
                            </div>
                            <Switch id="push-notifications" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="sms-notifications">SMS</Label>
                              <p className="text-sm text-navy-600">Receive notifications via text message.</p>
                            </div>
                            <Switch id="sms-notifications" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" className="bg-white">
                        Reset to Defaults
                      </Button>
                      <Button type="submit" className="bg-navy-700 hover:bg-navy-800 text-white" disabled={saving}>
                        {saving ? (
                          <>
                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="mr-2 h-4 w-4" />
                            Save Preferences
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </form>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="appearance" className="mt-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Appearance Settings</CardTitle>
                  <CardDescription>Customize the look and feel of your dashboard.</CardDescription>
                </CardHeader>
                {loading ? (
                  <CardContent className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                ) : (
                  <form onSubmit={handleSaveAppearance}>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-navy-900">Theme</h3>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="relative">
                            <input
                              type="radio"
                              name="theme"
                              id="light"
                              value="light"
                              className="peer sr-only"
                              defaultChecked
                            />
                            <label
                              htmlFor="light"
                              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-white p-4 hover:bg-gray-50 hover:border-navy-300 peer-checked:border-navy-700 peer-checked:bg-navy-50"
                            >
                              <div className="mb-3 rounded-md bg-white p-2 shadow-sm border">
                                <div className="h-6 w-full rounded-sm bg-navy-700"></div>
                                <div className="mt-1 h-20 w-full rounded-sm bg-gray-100"></div>
                              </div>
                              <div className="font-medium">Light</div>
                            </label>
                            <CheckCircle className="absolute top-3 right-3 h-5 w-5 text-navy-700 opacity-0 peer-checked:opacity-100" />
                          </div>

                          <div className="relative">
                            <input type="radio" name="theme" id="dark" value="dark" className="peer sr-only" />
                            <label
                              htmlFor="dark"
                              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-white p-4 hover:bg-gray-50 hover:border-navy-300 peer-checked:border-navy-700 peer-checked:bg-navy-50"
                            >
                              <div className="mb-3 rounded-md bg-gray-900 p-2 shadow-sm border">
                                <div className="h-6 w-full rounded-sm bg-navy-700"></div>
                                <div className="mt-1 h-20 w-full rounded-sm bg-gray-800"></div>
                              </div>
                              <div className="font-medium">Dark</div>
                            </label>
                            <CheckCircle className="absolute top-3 right-3 h-5 w-5 text-navy-700 opacity-0 peer-checked:opacity-100" />
                          </div>

                          <div className="relative">
                            <input type="radio" name="theme" id="system" value="system" className="peer sr-only" />
                            <label
                              htmlFor="system"
                              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-white p-4 hover:bg-gray-50 hover:border-navy-300 peer-checked:border-navy-700 peer-checked:bg-navy-50"
                            >
                              <div className="mb-3 rounded-md bg-gradient-to-br from-white to-gray-900 p-2 shadow-sm border">
                                <div className="h-6 w-full rounded-sm bg-navy-700"></div>
                                <div className="mt-1 h-20 w-full rounded-sm bg-gradient-to-r from-gray-100 to-gray-800"></div>
                              </div>
                              <div className="font-medium">System</div>
                            </label>
                            <CheckCircle className="absolute top-3 right-3 h-5 w-5 text-navy-700 opacity-0 peer-checked:opacity-100" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-navy-900">Color Scheme</h3>
                        <div className="grid grid-cols-4 gap-4">
                          <div className="relative">
                            <input
                              type="radio"
                              name="color"
                              id="navy"
                              value="navy"
                              className="peer sr-only"
                              defaultChecked
                            />
                            <label
                              htmlFor="navy"
                              className="flex aspect-square flex-col items-center justify-center rounded-md border-2 border-muted bg-white hover:bg-gray-50 hover:border-navy-300 peer-checked:border-navy-700 peer-checked:bg-navy-50"
                            >
                              <div className="h-10 w-10 rounded-full bg-navy-700"></div>
                              <div className="mt-2 font-medium">Navy</div>
                            </label>
                            <CheckCircle className="absolute top-2 right-2 h-4 w-4 text-navy-700 opacity-0 peer-checked:opacity-100" />
                          </div>

                          <div className="relative">
                            <input type="radio" name="color" id="blue" value="blue" className="peer sr-only" />
                            <label
                              htmlFor="blue"
                              className="flex aspect-square flex-col items-center justify-center rounded-md border-2 border-muted bg-white hover:bg-gray-50 hover:border-navy-300 peer-checked:border-navy-700 peer-checked:bg-navy-50"
                            >
                              <div className="h-10 w-10 rounded-full bg-blue-600"></div>
                              <div className="mt-2 font-medium">Blue</div>
                            </label>
                            <CheckCircle className="absolute top-2 right-2 h-4 w-4 text-navy-700 opacity-0 peer-checked:opacity-100" />
                          </div>

                          <div className="relative">
                            <input type="radio" name="color" id="purple" value="purple" className="peer sr-only" />
                            <label
                              htmlFor="purple"
                              className="flex aspect-square flex-col items-center justify-center rounded-md border-2 border-muted bg-white hover:bg-gray-50 hover:border-navy-300 peer-checked:border-navy-700 peer-checked:bg-navy-50"
                            >
                              <div className="h-10 w-10 rounded-full bg-purple-600"></div>
                              <div className="mt-2 font-medium">Purple</div>
                            </label>
                            <CheckCircle className="absolute top-2 right-2 h-4 w-4 text-navy-700 opacity-0 peer-checked:opacity-100" />
                          </div>

                          <div className="relative">
                            <input type="radio" name="color" id="green" value="green" className="peer sr-only" />
                            <label
                              htmlFor="green"
                              className="flex aspect-square flex-col items-center justify-center rounded-md border-2 border-muted bg-white hover:bg-gray-50 hover:border-navy-300 peer-checked:border-navy-700 peer-checked:bg-navy-50"
                            >
                              <div className="h-10 w-10 rounded-full bg-green-600"></div>
                              <div className="mt-2 font-medium">Green</div>
                            </label>
                            <CheckCircle className="absolute top-2 right-2 h-4 w-4 text-navy-700 opacity-0 peer-checked:opacity-100" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-medium text-navy-900">Font Size</h3>
                            <p className="text-sm text-navy-600">Adjust the size of text throughout the application.</p>
                          </div>
                          <div className="w-1/3">
                            <Slider defaultValue={[50]} max={100} step={1} className="w-full" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-medium text-navy-900">Animations</h3>
                            <p className="text-sm text-navy-600">Enable or disable UI animations.</p>
                          </div>
                          <Switch id="animations" defaultChecked />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-medium text-navy-900">Glass Effect</h3>
                            <p className="text-sm text-navy-600">Enable or disable glass effect on cards.</p>
                          </div>
                          <Switch id="glass-effect" defaultChecked />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" className="bg-white">
                        Reset to Defaults
                      </Button>
                      <Button type="submit" className="bg-navy-700 hover:bg-navy-800 text-white" disabled={saving}>
                        {saving ? (
                          <>
                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="mr-2 h-4 w-4" />
                            Save Appearance
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </form>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="data" className="mt-6 space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Backup & Restore</CardTitle>
                  <CardDescription>Manage your data backups and restoration.</CardDescription>
                </CardHeader>
                {loading ? (
                  <CardContent className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                ) : (
                  <CardContent className="space-y-6">
                    <div className="rounded-lg border p-4 bg-white">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-2">
                          <h3 className="text-lg font-medium text-navy-900">Backup Data</h3>
                          <p className="text-sm text-navy-600">
                            Create a backup of your inventory, suppliers, and orders.
                          </p>
                          <p className="text-xs text-navy-500">Last backup: May 8, 2023 at 10:30 AM</p>
                        </div>
                        <Button
                          onClick={handleBackupData}
                          className="bg-navy-700 hover:bg-navy-800 text-white"
                          disabled={saving}
                        >
                          {saving ? (
                            <>
                              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                              Backing up...
                            </>
                          ) : (
                            <>
                              <Download className="mr-2 h-4 w-4" />
                              Create Backup
                            </>
                          )}
                        </Button>
                      </div>
                    </div>

                    <div className="rounded-lg border p-4 bg-white">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-2">
                          <h3 className="text-lg font-medium text-navy-900">Restore Data</h3>
                          <p className="text-sm text-navy-600">Restore your data from a previous backup.</p>
                          <p className="text-xs text-red-500">Warning: This will overwrite your current data.</p>
                        </div>
                        <Button onClick={handleRestoreData} variant="outline" className="bg-white" disabled={saving}>
                          {saving ? (
                            <>
                              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                              Restoring...
                            </>
                          ) : (
                            <>
                              <Upload className="mr-2 h-4 w-4" />
                              Restore Backup
                            </>
                          )}
                        </Button>
                      </div>
                    </div>

                    <div className="rounded-lg border p-4 bg-white">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-2">
                          <h3 className="text-lg font-medium text-navy-900">Export Data</h3>
                          <p className="text-sm text-navy-600">Export your data in various formats.</p>
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={handleExportData} variant="outline" className="bg-white" disabled={saving}>
                            <FileText className="mr-2 h-4 w-4" />
                            CSV
                          </Button>
                          <Button onClick={handleExportData} variant="outline" className="bg-white" disabled={saving}>
                            <FileText className="mr-2 h-4 w-4" />
                            Excel
                          </Button>
                          <Button onClick={handleExportData} variant="outline" className="bg-white" disabled={saving}>
                            <FileText className="mr-2 h-4 w-4" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border p-4 bg-white">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-2">
                          <h3 className="text-lg font-medium text-navy-900">Import Data</h3>
                          <p className="text-sm text-navy-600">Import data from external sources.</p>
                        </div>
                        <Button onClick={handleImportData} variant="outline" className="bg-white" disabled={saving}>
                          <Upload className="mr-2 h-4 w-4" />
                          Import Data
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900 flex items-center text-red-600">
                    <AlertCircle className="mr-2 h-5 w-5" />
                    Danger Zone
                  </CardTitle>
                  <CardDescription>Actions that can't be undone.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg border border-red-200 p-4 bg-red-50">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="text-lg font-medium text-red-700">Clear All Data</h3>
                        <p className="text-sm text-red-600">
                          This will permanently delete all your inventory, suppliers, and orders.
                        </p>
                        <p className="text-xs text-red-500">Warning: This action cannot be undone.</p>
                      </div>
                      <Button variant="destructive">
                        <Trash className="mr-2 h-4 w-4" />
                        Clear All Data
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="col-span-7 md:col-span-2 space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-navy-900">System Status</CardTitle>
              <CardDescription>Current system performance and status.</CardDescription>
            </CardHeader>
            {loading ? (
              <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-2 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-2 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-2 w-full" />
              </CardContent>
            ) : (
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Database</Label>
                    <Badge className="bg-green-500">Online</Badge>
                  </div>
                  <Progress value={92} className="h-2" />
                  <p className="text-xs text-navy-600">92% available storage</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>API Services</Label>
                    <Badge className="bg-green-500">Online</Badge>
                  </div>
                  <Progress value={100} className="h-2" />
                  <p className="text-xs text-navy-600">All services operational</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Backup System</Label>
                    <Badge className="bg-green-500">Online</Badge>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <p className="text-xs text-navy-600">Next backup in {100 - progress} minutes</p>
                </div>
              </CardContent>
            )}
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-navy-900">Quick Actions</CardTitle>
              <CardDescription>Frequently used settings and actions.</CardDescription>
            </CardHeader>
            {loading ? (
              <CardContent className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </CardContent>
            ) : (
              <CardContent className="space-y-2">
                <Button className="w-full justify-start bg-white hover:bg-gray-50 text-navy-800 border border-gray-200">
                  <Printer className="mr-2 h-4 w-4" />
                  Print Inventory Report
                </Button>
                <Button className="w-full justify-start bg-white hover:bg-gray-50 text-navy-800 border border-gray-200">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Manage Billing
                </Button>
                <Button className="w-full justify-start bg-white hover:bg-gray-50 text-navy-800 border border-gray-200">
                  <BarChart className="mr-2 h-4 w-4" />
                  View Analytics
                </Button>
                <Button className="w-full justify-start bg-white hover:bg-gray-50 text-navy-800 border border-gray-200">
                  <Building className="mr-2 h-4 w-4" />
                  Store Information
                </Button>
                <Button className="w-full justify-start bg-white hover:bg-gray-50 text-navy-800 border border-gray-200">
                  <SettingsIcon className="mr-2 h-4 w-4" />
                  Advanced Settings
                </Button>
              </CardContent>
            )}
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-navy-900">Support</CardTitle>
              <CardDescription>Get help with your account.</CardDescription>
            </CardHeader>
            {loading ? (
              <CardContent className="space-y-4">
                <Skeleton className="h-20 w-full" />
              </CardContent>
            ) : (
              <CardContent className="space-y-4">
                <div className="rounded-lg border p-4 bg-white">
                  <div className="flex items-center gap-4">
                    <div className="bg-navy-100 p-2 rounded-full">
                      <HelpCircle className="h-5 w-5 text-navy-700" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Need help?</p>
                      <p className="text-xs text-navy-600">Our support team is here to help.</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button className="w-full bg-navy-700 hover:bg-navy-800 text-white">Contact Support</Button>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
