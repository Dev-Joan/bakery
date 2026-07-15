import { useState } from "react";
import { useListCategories, useListMenuItems } from "@workspace/api-client-react";
import { MenuItemCard } from "@/components/menu-item-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "react-day-picker";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: categories, isLoading: isCategoriesLoading } = useListCategories();
  
  // Create an 'All' option or undefined for categoryId
  const categoryId = selectedCategory === 0 ? undefined : selectedCategory;
  
  const { data: menuItems, isLoading: isMenuLoading } = useListMenuItems({ 
    categoryId 
  });

  const filteredItems = menuItems?.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border/50 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h1 className="font-serif text-4xl md:text-6xl mb-6">Our Menu</h1>
          <p className="text-lg text-muted-foreground">
            Browse our selection of artisan breads, delicate pastries, and robust coffee. 
            Everything is made fresh daily in our ovens.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-12">
        <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-center mb-10">
          {/* Categories Tab */}
          <div className="w-full md:w-auto overflow-x-auto pb-2 -mb-2 scrollbar-hide">
            {isCategoriesLoading ? (
              <div className="flex space-x-2">
                <Skeleton className="h-10 w-20" />
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-32" />
              </div>
            ) : (
              <Tabs 
                defaultValue="0" 
                onValueChange={(val) => setSelectedCategory(Number(val))}
                className="w-full"
              >
                <TabsList className="bg-transparent h-auto p-0 flex space-x-2 w-max">
                  <TabsTrigger 
                    value="0"
                    className="rounded-full px-5 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-border data-[state=active]:border-primary"
                  >
                    All Items
                  </TabsTrigger>
                  {categories?.map((cat) => (
                    <TabsTrigger 
                      key={cat.id} 
                      value={cat.id.toString()}
                      className="rounded-full px-5 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-border data-[state=active]:border-primary whitespace-nowrap"
                    >
                      {cat.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            )}
          </div>

          {/* Search */}
          <div className="w-full md:w-72 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              type="text" 
              placeholder="Search menu..." 
              className="pl-10 rounded-full bg-card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Menu Grid */}
        {isMenuLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col space-y-4">
                <Skeleton className="aspect-[4/3] rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <div className="flex justify-between mt-4">
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-8 w-20 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredItems?.length === 0 ? (
          <div className="text-center py-24 bg-card rounded-3xl border border-border/50">
            <p className="text-xl font-serif mb-2">No items found</p>
            <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
            <Button 
              variant="outline" 
              className="mt-6 rounded-full"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory(0);
              }}
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems?.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
