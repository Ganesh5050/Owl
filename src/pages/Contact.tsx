import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Mail, Book, HelpCircle } from "lucide-react";

const Support = () => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! Our team will get back to you within 24 hours.');
  };

  const supportOptions = [
    {
      icon: <MessageCircle className="w-8 h-8 text-accent" />,
      title: "Live Chat",
      description: "Chat with our support team in real-time during business hours.",
      action: "Start Chat",
      onClick: () => alert('Live chat will open shortly. Our team is available Mon-Fri, 9 AM - 5 PM EST.'),
    },
    {
      icon: <Mail className="w-8 h-8 text-secondary" />,
      title: "Email Support",
      description: "Send us an email and we'll get back to you within 24 hours.",
      action: "Send Email",
      onClick: () => window.location.href = 'mailto:support@cheetahai.co',
    },
    {
      icon: <Book className="w-8 h-8 text-accent" />,
      title: "Documentation",
      description: "Browse our comprehensive docs and guides.",
      action: "View Docs",
      onClick: () => window.location.href = '/documentation',
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-secondary" />,
      title: "FAQ",
      description: "Find quick answers to common questions.",
      action: "View FAQ",
      onClick: () => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold">
              How can we <span className="text-accent">help</span> you?
            </h1>
            <p className="text-xl text-muted-foreground">
              Our support team is here to assist you with any questions or issues.
            </p>
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {supportOptions.map((option, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-lg transition-all duration-300 hover-scale"
              >
                <CardContent className="p-6 space-y-4 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto">
                    {option.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{option.title}</h3>
                  <p className="text-muted-foreground text-sm">{option.description}</p>
                  <Button variant="outline" className="w-full" onClick={option.onClick}>
                    {option.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card className="border-border">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-center">Send us a message</h2>
                <form className="space-y-6" onSubmit={handleFormSubmit}>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Name</label>
                    <Input placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <Input type="email" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Subject</label>
                    <Input placeholder="How can we help?" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Message</label>
                    <Textarea
                      placeholder="Tell us more about your question or issue..."
                      rows={6}
                    />
                  </div>
                  <Button variant="hero" className="w-full" size="lg">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Common Questions
            </h2>
            <div className="space-y-4">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    How do I get started with Owl AI?
                  </h3>
                  <p className="text-muted-foreground">
                    Simply sign up for a free account and follow our quick start guide in
                    the documentation section.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    What IDEs does Owl AI support?
                  </h3>
                  <p className="text-muted-foreground">
                    We support VS Code, IntelliJ IDEA, PyCharm, and other major IDEs
                    through our plugin system.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    Is my code data secure?
                  </h3>
                  <p className="text-muted-foreground">
                    Yes, we use industry-standard encryption and never store your code on
                    our servers unless explicitly requested.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Support;
