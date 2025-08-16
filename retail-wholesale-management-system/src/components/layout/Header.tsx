import React from "react";
import { Button } from "@/components/ui/button";
import { Plus, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Sidebar from "./Sidebar";

const Header = () => {
  return (
    <header className="p-4 border-b flex justify-between items-center">
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <Sidebar />
          </SheetContent>
        </Sheet>
        <h1 className="text-xl font-bold">Amal Shop L77</h1>
      </div>
      <Button>
        <Plus className="mr-2 h-4 w-4" /> Add New
      </Button>
    </header>
  );
};

export default Header;
