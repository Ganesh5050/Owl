import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroCheetah from "@/assets/hero-cheetah.jpg";
import heroOwl from "@/assets/hero-owl.png";
import {
  Code2,
  Zap,
  Brain,
  Network,
  Search,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useTheme } from "next-themes";

const Index = () => {
  const { theme } = useTheme();
  const features = [
    {
      icon: <Search className="w-8 h-8 text-accent" />,
      title: "Deep Research",
      description:
        "Instantly access and understand your entire codebase with advanced context awareness and intelligent code navigation.",
    },
    {
      icon: <Code2 className="w-8 h-8 text-accent" />,
      title: "Plan Mode",
      description:
        "Strategic project planning with AI-powered insights that help you architect solutions before you code.",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-accent" />,
      title: "Vibe Debugging",
      description:
        "Intuitive debugging that understands not just what's broken, but why it's broken and how to fix it elegantly.",
    },
  ];

  const capabilities = [
    {
      icon: <Brain className="w-6 h-6 text-primary" />,
      title: "Context Engine",
      description: "Real-time, persistent awareness of your workspace, edits and frameworks.",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      title: "Semantic Memories",
      description: "Deep code understanding & lightning-fast retrieval for intelligent editing.",
    },
    {
      icon: <Network className="w-6 h-6 text-primary" />,
      title: "Knowledge Graph",
      description: "Unreal Engine style visual relationships. Interactive node-based visualization that links related functions, classes, components, modules, and files together at every level for a truly connected knowledge graph.",
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "Owl Mode",
      description: "Writes and reads code at 2000 tokens per second - blazing fast like a cheetah.",
    },
    {
      icon: <Network className="w-6 h-6 text-primary" />,
      title: "Parallel Execution",
      description: "An army of agents working with separation of concerns and shared context. Multiple AI agents collaborate simultaneously, each with distinct responsibilities, to handle complex development workflows efficiently.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden min-h-screen flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-10"
          style={{ backgroundImage: `url(${theme === 'dark' ? heroOwl : heroCheetah})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/3 via-background/1 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-block animate-fade-in delay-100">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-accent via-secondary to-accent rounded-full opacity-75 group-hover:opacity-100 blur animate-pulse-border"></div>
                <span className="relative px-4 py-2 bg-card backdrop-blur-sm rounded-full text-sm font-medium border border-accent/30 inline-block">
                  Try it for free
                </span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight animate-fade-in delay-200">
              Ship code at{" "}
              <span className="text-accent">Owl speed</span> with AI precision
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in delay-300">
              Owl AI accelerates your workflow with real-time context and semantic
              understanding of your entire codebase.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-400">
              <Button variant="hero" size="lg" className="gap-2" onClick={() => window.location.href = '/product'}>
                Get Started <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => window.location.href = '/documentation'}>
                View Documentation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Owl Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-section-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Not just another coding agent.{" "}
              <span className="text-accent">Owl AI dives deeper</span> to solve real
              software challenges.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`border-border hover:shadow-lg transition-all duration-300 card-hover-lift animate-scale-in delay-${(index + 1) * 100}`}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-section-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-accent">Owl AI</span> makes coding simple
            </h2>
            <p className="text-xl text-muted-foreground">
              Unlock real-time context and deep semantic search to build software at
              lightning speed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {capabilities.map((capability, index) => (
              <Card
                key={index}
                className={`border-border bg-card/50 backdrop-blur-sm hover:bg-card transition-all duration-300 card-hover-lift animate-slide-up delay-${(index + 1) * 100}`}
              >
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    {capability.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{capability.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {capability.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-section-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Unlock More AI Coding Capabilities for{" "}
              <span className="text-accent italic">Developers</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Full of power. Free from noise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Always the Best Model */}
            <Card className="border-border hover:shadow-lg transition-all duration-300 card-hover-lift animate-scale-in delay-100">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
                  <Zap className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Always the Best Model</h3>
                <p className="text-muted-foreground text-sm">
                  Auto-selects the optimal model. More productivity. Fewer decisions.
                </p>
              </CardContent>
            </Card>

            {/* Tab It, Get It */}
            <Card className="border-border hover:shadow-lg transition-all duration-300 card-hover-lift animate-scale-in delay-200">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
                  <Code2 className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Tab It, Get It</h3>
                <p className="text-muted-foreground text-sm">
                  Context-aware completions and smart next-edit suggestions.
                </p>
              </CardContent>
            </Card>

            {/* Comprehensive Context */}
            <Card className="border-border hover:shadow-lg transition-all duration-300 card-hover-lift animate-slide-up delay-100">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
                  <Brain className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Comprehensive Context</h3>
                <p className="text-muted-foreground text-sm">
                  Images, code, directories, and more.
                </p>
              </CardContent>
            </Card>

            {/* "Wikilize" Your Codebase */}
            <Card className="border-border hover:shadow-lg transition-all duration-300 card-hover-lift animate-slide-up delay-200">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
                  <Search className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">"Wikilize" Your Codebase</h3>
                <p className="text-muted-foreground text-sm">
                  Uncovers architecture and design.
                </p>
              </CardContent>
            </Card>

            {/* Memory and Rules */}
            <Card className="border-border hover:shadow-lg transition-all duration-300 card-hover-lift animate-slide-up delay-300">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
                  <Brain className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Memory and Rules</h3>
                <p className="text-muted-foreground text-sm">
                  Learns from you and works in your way.
                </p>
              </CardContent>
            </Card>

            {/* Inline Chat */}
            <Card className="border-border hover:shadow-lg transition-all duration-300 card-hover-lift animate-scale-in delay-300">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
                  <Sparkles className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Inline Chat</h3>
                <p className="text-muted-foreground text-sm">
                  Chat or refactor code inline, without context switching.
                </p>
              </CardContent>
            </Card>

            {/* MCP */}
            <Card className="border-border hover:shadow-lg transition-all duration-300 card-hover-lift animate-scale-in delay-400 md:col-span-3">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
                  <Network className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">MCP</h3>
                <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                  Extend capabilities with powerful tools from the MCP ecosystem.
                </p>
                <div className="flex flex-wrap justify-center items-center gap-3 pt-6">
                  {/* MCP Tool Icons Placeholder */}
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                    <span className="text-xs font-semibold">📊</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                    <span className="text-xs font-semibold">🔧</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                    <span className="text-xs font-semibold">📁</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center">
                    <span className="text-xs font-semibold">⚡</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                    <span className="text-xs font-semibold">🎨</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                    <span className="text-xs font-semibold">🔍</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/20 flex items-center justify-center">
                    <span className="text-xs font-semibold">💡</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/20 flex items-center justify-center">
                    <span className="text-xs font-semibold">🚀</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Concepts Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-section-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              The Key Concepts Behind
            </h2>
            <p className="text-xl text-muted-foreground">
              Three concepts that guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 card-hover-lift animate-scale-in delay-100">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-semibold">Enhanced Context Engineering</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our advanced context engine combines deep codebase analysis with adaptive memory, delivering smarter AI that truly evolves with you.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 card-hover-lift animate-scale-in delay-200">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                  <Search className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-semibold">Knowledge Visibility</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Make your codebase truly understandable - for both humans and AI. Clear visibility reduces hallucinations and improves alignment.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 card-hover-lift animate-scale-in delay-300">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent via-secondary to-primary flex items-center justify-center">
                  <Code2 className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-semibold">Spec-Driven Development</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Start by writing specs to clarify requirements. Then delegate implementation - stay in control while AI automates execution.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-section-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Integrates with your Dev tools
            </h2>
            <p className="text-lg text-muted-foreground">Coming Soon</p>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-70 animate-fade-in delay-200">
            <div className="text-4xl font-bold text-muted-foreground">VS Code</div>
            <div className="text-4xl font-bold text-muted-foreground">Figma</div>
            <div className="text-4xl font-bold text-muted-foreground">Notion</div>
            <div className="text-4xl font-bold text-muted-foreground">Vercel</div>
            <div className="text-4xl font-bold text-muted-foreground">Linear</div>
            <div className="text-4xl font-bold text-muted-foreground">Framer</div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-section-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              The Developer's Choice <span className="text-accent">Worldwide</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Real feedback from developers who've made Owl AI their daily coding partner
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border bg-background hover:shadow-xl transition-all duration-300 card-hover-lift animate-slide-up delay-100">
              <CardContent className="p-8 space-y-6">
                <p className="text-muted-foreground leading-relaxed italic">
                  "Owl AI has completely transformed how I write code. The context understanding is incredible - it feels like having a senior developer pair programming with me 24/7."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold">
                    SC
                  </div>
                  <div>
                    <div className="font-semibold">Sarah Chen</div>
                    <div className="text-sm text-muted-foreground">Senior Developer</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-background hover:shadow-xl transition-all duration-300 card-hover-lift animate-slide-up delay-200">
              <CardContent className="p-8 space-y-6">
                <p className="text-muted-foreground leading-relaxed italic">
                  "The speed and accuracy of Owl AI is unmatched. I've tried other AI coding assistants, but none come close to the intelligent suggestions and contextual awareness."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white font-bold">
                    MR
                  </div>
                  <div>
                    <div className="font-semibold">Marcus Rodriguez</div>
                    <div className="text-sm text-muted-foreground">Tech Lead</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-background hover:shadow-xl transition-all duration-300 card-hover-lift animate-slide-up delay-300">
              <CardContent className="p-8 space-y-6">
                <p className="text-muted-foreground leading-relaxed italic">
                  "What impressed me most is how Owl AI understands my entire codebase. It suggests solutions that actually fit my project's architecture and coding patterns."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                    EJ
                  </div>
                  <div>
                    <div className="font-semibold">Emily Johnson</div>
                    <div className="text-sm text-muted-foreground">Full Stack Engineer</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-background hover:shadow-xl transition-all duration-300 card-hover-lift animate-slide-up delay-100">
              <CardContent className="p-8 space-y-6">
                <p className="text-muted-foreground leading-relaxed italic">
                  "Owl AI's parallel agent system is a game-changer. It handles complex refactoring tasks that would take me hours to complete manually. Absolutely revolutionary."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold">
                    DK
                  </div>
                  <div>
                    <div className="font-semibold">David Kim</div>
                    <div className="text-sm text-muted-foreground">Software Architect</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-background hover:shadow-xl transition-all duration-300 card-hover-lift animate-slide-up delay-200">
              <CardContent className="p-8 space-y-6">
                <p className="text-muted-foreground leading-relaxed italic">
                  "The real-time code intelligence is phenomenal. Owl AI catches potential issues before they become problems and suggests optimizations I wouldn't have thought of."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white font-bold">
                    LT
                  </div>
                  <div>
                    <div className="font-semibold">Lisa Thompson</div>
                    <div className="text-sm text-muted-foreground">Frontend Developer</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-background hover:shadow-xl transition-all duration-300 card-hover-lift animate-slide-up delay-300">
              <CardContent className="p-8 space-y-6">
                <p className="text-muted-foreground leading-relaxed italic">
                  "Integration with our existing workflow was seamless. Owl AI adapts to our team's coding standards and helps maintain consistency across our entire codebase."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                    AP
                  </div>
                  <div>
                    <div className="font-semibold">Alex Parker</div>
                    <div className="text-sm text-muted-foreground">DevOps Engineer</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center animate-section-fade">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to turbo-charge your development?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Leverage Owl AI to write, refactor and understand code faster than ever before.
          </p>
          <Button variant="secondary" size="lg" className="gap-2" onClick={() => window.location.href = '/signup'}>
            Coming Soon
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
