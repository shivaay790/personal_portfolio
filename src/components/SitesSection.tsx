import { Card } from '@/components/ui/card';
import { ExternalLink, Globe } from 'lucide-react';

const sites = [
  {
    name: 'Indic Voice Directory',
    url: 'https://voice-ai.shivaaydhondiyal.online/',
    description: 'Voice AI tools for Indian languages, compared in one place.',
  },
  {
    name: 'IEM Price Check',
    url: 'https://iem.shivaaydhondiyal.online/',
    description: 'Specs and store prices for budget in-ear monitors under $300.',
  },
  {
    name: 'Dough Bench',
    url: 'https://dough.shivaaydhondiyal.online/',
    description: 'Pizza and bread dough calculator: yeast by time and temperature.',
  },
  {
    name: 'Holo Ledger',
    url: 'https://cards.shivaaydhondiyal.online/',
    description: 'English Pokémon card lists by Pokémon and by set, with every printed version.',
  },
  {
    name: 'Warehouse Notes',
    url: 'https://warehouse.shivaaydhondiyal.online/',
    description: 'A guide to Costco hours, holidays and food court prices.',
  },
  {
    name: 'Seed Atlas',
    url: 'https://seeds.shivaaydhondiyal.online/',
    description: 'Minecraft seed map and tools for Java edition.',
  },
  {
    name: 'Rollwise',
    url: 'https://rpg.shivaaydhondiyal.online/',
    description: 'Free 5e tools: dice odds, encounter builder, spells and monsters.',
  },
  {
    name: 'Plug Atlas',
    url: 'https://plugs.shivaaydhondiyal.online/',
    description: 'Which travel plug adapter you need, with plugs and voltage by country.',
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
