import { Card } from '@/components/ui/card';
import { ExternalLink, FileText, Github } from 'lucide-react';
import { projectsData, Project } from '@/data/projectData';

const byId = (id: string) => projectsData.find((p) => p.id === id);
const pick = (...ids: string[]) => ids.map(byId).filter((p): p is Project => !!p);

const experience = pick('ai-engineer-stealth', 'ai-research-intern-dtu', 'cotech-intern');
const projects = pick('sih-gov-portal', 'viton', 'crowd-counting', 'ir-image-enhancement', 'mental-health-chatbot', 'hand-gesture', 'seo-forge');
const awards = pick('zervai-datathon', 'package-case-comp', 'sih-grand-finalist', 'apogee-ctf', 'dream-team-hackathon', 'research-forge-hackathon');

const papers = [
  {
    title: 'FlowFake: Liquid Networks for Audio Deepfake Detection',
    venue: 'ICML 2026 Workshop on Machine Learning for Audio, first author',
    body: 'A continuous-time audio architecture evaluated across four datasets and multiple random seeds, with variance reported. The transferable part is the method: you find out where a model degrades before your users do.',
    pdf: '/flowfake.pdf',
  },
  {
    title: 'When Does Disentanglement Enable Compositional Generalization?',
    venue: 'ICML 2026 Workshop on Compositional Learning, joint first author',
    body: 'Neural sequence models learn the pieces of a grammar but fail to recombine them into structures they were not trained on. The paper gives a transfer bound for when that failure goes away, and tests it.',
    pdf: '/compositional-generalization.pdf',
  },
];

const linkClass = 'inline-flex items-center gap-1.5 text-sm text-accent-blue underline underline-offset-4 hover:text-primary transition-colors';

// The chatbot's demo server is offline, and the infrared project's code is in someone else's repository.
const hasDemo = (p: Project) => !!p.demoLink && p.id !== 'mental-health-chatbot';
const hasCode = (p: Project) => !!p.githubLink?.startsWith('https://github.com/shivaay790/');

const ProjectsSection = () => (
  <section id="projects" className="py-20 bg-gradient-to-b from-muted/20 to-background">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
          Work and <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Where I've worked, what I've published, and what I've built.
        </p>
      </div>

      <h3 className="text-2xl font-display font-semibold mb-6">Experience</h3>
      <div className="grid md:grid-cols-3 gap-6 mb-14">
        {experience.map((p) => (
          <Card key={p.id} className="p-6 bg-gradient-card border-border/50">
            <h4 className="text-lg font-semibold">{p.title}</h4>
            <p className="mt-1 text-sm font-mono text-accent-blue">{p.date}</p>
            <p className="mt-3 text-muted-foreground leading-relaxed">{p.fullDescription}</p>
          </Card>
        ))}
      </div>

      <h3 className="text-2xl font-display font-semibold mb-6">Research</h3>
      <div className="grid md:grid-cols-2 gap-6 mb-14">
        {papers.map((p) => (
          <Card key={p.pdf} className="p-6 bg-gradient-card border-border/50">
            <h4 className="text-lg font-semibold">{p.title}</h4>
            <p className="mt-1 text-sm font-mono text-accent-blue">{p.venue}</p>
            <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
            <a href={p.pdf} className={`${linkClass} mt-4`}>
              <FileText size={14} /> Read the paper (PDF)
            </a>
          </Card>
        ))}
      </div>

      <h3 className="text-2xl font-display font-semibold mb-6">Projects</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
        {projects.map((p) => (
          <Card key={p.id} className="p-6 bg-gradient-card border-border/50 flex flex-col">
            <h4 className="text-lg font-semibold">{p.title}</h4>
            <p className="mt-1 text-sm font-mono text-accent-blue">{p.date}</p>
            <p className="mt-3 text-muted-foreground leading-relaxed">{p.fullDescription}</p>
            <p className="mt-3 mb-4 text-sm text-muted-foreground">Built with {p.technologies.join(', ')}.</p>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
              {hasCode(p) && (
                <a href={p.githubLink} className={linkClass} aria-label={`${p.title}: code on GitHub`}>
                  <Github size={14} /> Code
                </a>
              )}
              {hasDemo(p) && (
                <a href={p.demoLink} className={linkClass} aria-label={`${p.title}: live demo`}>
                  <ExternalLink size={14} /> Live demo
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>

      <h3 className="text-2xl font-display font-semibold mb-6">Competitions</h3>
      <ul className="grid md:grid-cols-2 gap-x-10 gap-y-3 text-muted-foreground leading-relaxed list-disc pl-5">
        {awards.map((p) => (
          <li key={p.id}>
            {p.fullDescription} <span className="text-sm font-mono text-accent-blue">{p.date}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ProjectsSection;
