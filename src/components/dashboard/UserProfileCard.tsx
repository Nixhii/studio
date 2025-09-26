"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Edit, Save } from "lucide-react";

const initialUser = {
  name: "Jane Doe",
  contact: "jane.doe@example.com",
  address: "123 Safety Lane, Secureville, 12345",
};

export function UserProfileCard() {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState(initialUser);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setUser((prev) => ({ ...prev, [id]: value }));
  };
  
  return (
    <Card className="shadow-lg">
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="space-y-1.5">
          <CardTitle className="font-headline flex items-center gap-2">
            <User /> My Profile
          </CardTitle>
          <CardDescription>Your personal information.</CardDescription>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? <Save className="h-5 w-5" /> : <Edit className="h-5 w-5" />}
          <span className="sr-only">{isEditing ? "Save Profile" : "Edit Profile"}</span>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          {isEditing ? (
            <Input id="name" value={user.name} onChange={handleInputChange} />
          ) : (
            <p className="text-sm p-2 h-10 flex items-center">{user.name}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact">Contact</Label>
          {isEditing ? (
            <Input id="contact" value={user.contact} onChange={handleInputChange} />
          ) : (
            <p className="text-sm p-2 h-10 flex items-center">{user.contact}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          {isEditing ? (
            <Input id="address" value={user.address} onChange={handleInputChange} />
          ) : (
            <p className="text-sm p-2 h-10 flex items-center">{user.address}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
