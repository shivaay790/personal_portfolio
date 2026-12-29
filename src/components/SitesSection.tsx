import { Card } from '@/components/ui/card';
import { ExternalLink, Globe } from 'lucide-react';

const sites = [
  {
    name: 'Indic Voice Directory',
    url: 'https://voice-ai.shivaaydhondiyal.online/',
    description: "Voice AI tools for Hindi, Tamil, Telugu, Bengali and other Indian languages, compared in one place. It shows which languages each tool covers, what it costs in rupees, and the page that says so.",
  },
  {
    name: 'IEM Price Check',
    url: 'https://iem.shivaaydhondiyal.online/',
    description: "Specs and store prices for budget in-ear monitors under $300, priced for the exact version you need. A setup check tells you what will plug into your phone, laptop or console.",
  },
  {
    name: 'Dough Bench',
    url: 'https://dough.shivaaydhondiyal.online/',
    description: "Pizza and bread dough calculator. Pick a style, a size and when you want to bake, and it works out every ingredient in grams, with the yeast matched to your rise times.",
  },
  {
    name: 'Holo Ledger',
    url: 'https://cards.shivaaydhondiyal.online/',
    description: "English Pokémon card lists by Pokémon and by set, with every printed version. It also finds a card from its printed number and has checklists for each set.",
  },
  {
    name: 'Warehouse Notes',
    url: 'https://warehouse.shivaaydhondiyal.online/',
    description: "An independent guide to Costco hours, holiday closures, food court prices and membership costs, with a date and a source on every fact.",
  },
  {
    name: 'Seed Atlas',
    url: 'https://seeds.shivaaydhondiyal.online/',
    description: "A seed map for Minecraft Java Edition. Enter a world seed to see its biomes, villages, strongholds and ancient cities, right in your browser.",
  },
  {
    name: 'Rollwise',
    url: 'https://rpg.shivaaydhondiyal.online/',
    description: "Free 5e tools for players and DMs: a dice roller that shows the odds, an encounter builder for the 2024 rules, and spells and monsters to look up at the table.",
  },
  {
    name: 'Plug Atlas',
    url: 'https://plugs.shivaaydhondiyal.online/',
    description: "Which travel plug adapter you need, and whether you need a converter too. Plug types and voltage for each country are checked against two sources.",
  },
  {
    name: 'Throw & Lumen',
    url: 'https://projectors.shivaaydhondiyal.online/',
    description: "Finds projectors that fit your room. Every spec comes from the maker's own pages, and the throw calculator shows how big and how bright the picture will be.",
  },
];

const SitesSection = () => {
  return (
    <section id="sites" className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            Sites I've <span className="text-gradient">Built</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Free tools and directories that pull scattered information into one place.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sites.map((site) => (
            <a key={site.url} href={site.url} className="group block">
              <Card className="h-full p-6 bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 card-3d">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Globe size={18} className="text-primary" />
                  </div>
                  <h3 className="font-display font-semibold group-hover:text-primary transition-colors">
                    {site.name}
                  </h3>
                  <ExternalLink size={14} className="ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground">{site.description}</p>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SitesSection;
