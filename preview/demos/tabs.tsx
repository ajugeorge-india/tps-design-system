import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {(["default", "line"] as const).map((variant) => (
        <Tabs key={variant} defaultValue="profile" orientation="horizontal">
          <TabsList variant={variant} aria-label={`Account, ${variant}`}>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>
          <TabsContent value="profile">Profile content</TabsContent>
          <TabsContent value="security">Security content</TabsContent>
        </Tabs>
      ))}
      <Tabs defaultValue="profile" orientation="vertical">
        <TabsList aria-label="Account, vertical">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">Profile content</TabsContent>
        <TabsContent value="security">Security content</TabsContent>
      </Tabs>
    </div>
  )
}
