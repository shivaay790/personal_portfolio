import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Brain, Code2, Database, Rocket, Cpu, Lightbulb } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import YggdrasilTree from './YggdrasilTree';

const SkillBubble = ({ skill, icon: Icon, level }: { skill: string, icon: any, level: number }) => (
  <div className="relative group">
    <Card className="p-4 bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 card-3d">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon size={20} className="text-primary" />
        </div>
        <div className="flex-1">
          <div className="font-medium">{skill}</div>
          <div className="w-full bg-muted rounded-full h-2 mt-2">
            <div 
              className="bg-gradient-primary h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${level}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  </div>
);


const AboutSection = () => {
  // The tree is an animated map of the entries that ProjectsSection lists as text, so it is drawn in the browser only.
  const [showTree, setShowTree] = useState(false);
  useEffect(() => setShowTree(true), []);

  const skills = [
    { skill: "Python", icon: Code2, level: 95 },
    { skill: "ML/DL Architecture", icon: Brain, level: 90 },
    { skill: "C++", icon: Cpu, level: 88 },
    { skill: "C", icon: Cpu, level: 82 },
    { skill: "MySQL", icon: Database, level: 80 },
    { skill: "HTML/CSS/JS", icon: Code2, level: 85 },
    { skill: "TSX / JSX", icon: Code2, level: 84 },
    { skill: "React", icon: Code2, level: 86 },
  ];


  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm passionate about creating intelligent solutions that make a difference. 
            My journey combines technical expertise with creative problem-solving.
          </p>
          <div className="mt-8 max-w-3xl mx-auto text-left text-lg text-muted-foreground leading-relaxed space-y-4">
            <p>
              I'm Shivaay Dhondiyal, an AI and software engineer in New Delhi, India. I went to school at Delhi
              Private School in Dubai and started my B.Tech in Computer Science at Delhi Technological University
              in August 2024.
            </p>
            <p>
              At the end of 2025 I worked at a healthcare startup on voice agents for hospitals. I built the speech
              workflows and the analytics layer over more than a million calls a month. Automation went from roughly
              35% to more than 60%, and backend integration errors dropped by 40%.
            </p>
            <p>
              I also do research. Two of my papers were accepted at ICML 2026 workshops: one on detecting fake audio
              with small liquid networks, and one on when a model can recombine what it has learned. Both are
              linked further down this page.
            </p>
            <p>
              The rest of my time goes into free websites that pull scattered facts into one place, like which plug
              adapter fits which country, or which projector fits which room. And I take on part-time{' '}
              <Link to="/consulting" className="text-accent-blue underline underline-offset-4 hover:text-primary">
                consulting for voice AI teams
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-display font-semibold mb-8 text-center">
            Technical <span className="text-accent-blue">Skills</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={skill.skill}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <SkillBubble {...skill} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Yggdrasil Tree Section - Full screen height and width */}
      {showTree && <div id="journey" className="w-full h-screen relative overflow-hidden">
        <div className="absolute top-12 left-0 w-full z-20 pointer-events-none">
          <h3 className="text-2xl font-display font-semibold text-center drop-shadow-lg">
            My <span className="text-accent-pink">Journey</span>
          </h3>
        </div>
        <YggdrasilTree />
      </div>}

      {/* Journey Legend - The terminology moved here */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { label: 'Roots', color: 'hsl(var(--accent-blue))' },
            { label: 'Learning', color: 'hsl(var(--primary))' },
            { label: 'Advanced', color: 'hsl(var(--accent-pink))' },
            { label: 'Research', color: 'hsl(var(--accent-blue-light))' },
            { label: 'Achievements', color: 'hsl(var(--accent-gold, 45, 100%, 50%))' },
            { label: 'Professional', color: 'hsl(var(--accent-cyan, 180, 100%, 50%))' }
          ].map(phase => (
            <div key={phase.label} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/30 border border-border/50">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: phase.color }} />
              <span className="text-sm font-medium">{phase.label}</span>
            </div>
          ))}
        </div>

        {/* Fun Facts */}
        <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
          <Card className="p-6 text-center bg-gradient-card border-border/50">
            <Rocket className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-accent-blue">50+</div>
            <div className="text-muted-foreground">Projects Built</div>
          </Card>
          
          <Card className="p-6 text-center bg-gradient-card border-border/50">
            <Brain className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-accent-pink">10+</div>
            <div className="text-muted-foreground">AI Models Trained</div>
          </Card>
          
          <Card className="p-6 text-center bg-gradient-card border-border/50">
            <Lightbulb className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-primary">∞</div>
            <div className="text-muted-foreground">Ideas Generated</div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;