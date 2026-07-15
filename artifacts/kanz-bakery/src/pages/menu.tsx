import { useState } from "react";
import { useListCategories, useListMenuItems } from "@workspace/api-client-react";
import { MenuItemCard } from "@/components/menu-item-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/language";
import menuHeroImg from "@assets/generated_images/bakery/menu_hero.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useLanguage();

  const { data: categories, isLoading: isCategoriesLoading } = useListCategories();
  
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
      <div className="relative py-24 md:py-32 overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={menuHeroImg} 
            alt="Menu showcase" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/60 dark:bg-black/70" />
        </div>
        <motion.div 
          className="container relative z-10 mx-auto px-4 md:px-6 max-w-3xl text-white"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <h1 className="font-serif text-4xl md:text-6xl mb-6">{t('menu_title')}</h1>
          <p className="text-lg md:text-xl text-white/80">
            {t('menu_subtitle')}
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-12">
        <motion.div 
          className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-center mb-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Categories Tab */}
          <div className="w-full md:w-auto overflow-x-auto pb-2 -mb-2 scrollbar-hide">
            {isCategoriesLoading ? (
              <div className="flex space-x-2">
                <Skeleton className="h-10 w-20 rounded-full" />
                <Skeleton className="h-10 w-24 rounded-full" />
                <Skeleton className="h-10 w-32 rounded-full" />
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
                    {t('menu_all')}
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
          <div className="w-full md:w-72 relative shrink-0">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              type="text" 
              placeholder={t('menu_search_placeholder')} 
              className="ps-10 rounded-full bg-card shadow-sm border-border/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </motion.div>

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
          <motion.div 
            className="text-center py-24 bg-card rounded-3xl border border-border/50 shadow-sm"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <p className="text-xl font-serif mb-2">{t('menu_empty')}</p>
            <p className="text-muted-foreground">{t('menu_empty_desc')}</p>
            <Button 
              variant="outline" 
              className="mt-6 rounded-full"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory(0);
              }}
            >
              {t('menu_clear_filters')}
            </Button>
          </motion.div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {filteredItems?.map((item) => (
              <motion.div key={item.id} variants={fadeUp}>
                <MenuItemCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}