import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for trying out Owl AI",
      features: [
        "Up to 100 AI completions/month",
        "Basic code analysis",
        "Community support",
        "Single workspace",
        "Standard models",
      ],
      cta: "Get Started",
      highlighted: false,
      action: () => window.location.href = '/contact',
    },
    {
      name: "Pro",
      price: "$29",
      period: "per month",
      description: "For professional developers",
      features: [
        "Unlimited AI completions",
        "Advanced code analysis",
        "Priority support",
        "Unlimited workspaces",
        "Premium AI models",
        "Knowledge Graph access",
        "Parallel execution",
        "Custom integrations",
      ],
      cta: "Start Free Trial",
      highlighted: true,
      action: () => window.location.href = '/contact',
    },
    {
      name: "Team",
      price: "$99",
      period: "per month",
      description: "For development teams",
      features: [
        "Everything in Pro",
        "Up to 10 team members",
        "Shared workspaces",
        "Team analytics",
        "SSO & advanced security",
        "Dedicated support",
        "Custom training",
        "API access",
      ],
      cta: "Contact Sales",
      action: () => window.location.href = '/contact',
      highlighted: false,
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
              Simple, transparent <span className="text-accent">pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Choose the perfect plan for your needs. Always know what you'll pay.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-border transition-all duration-300 hover-scale ${
                  plan.highlighted
                    ? "border-2 border-accent shadow-xl scale-105"
                    : ""
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-8 pt-12">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">/{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Button
                    variant={plan.highlighted ? "hero" : "outline"}
                    className="w-full"
                    size="lg"
                    onClick={plan.action}
                  >
                    {plan.cta}
                  </Button>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    Can I change plans at any time?
                  </h3>
                  <p className="text-muted-foreground">
                    Yes, you can upgrade or downgrade your plan at any time. Changes take
                    effect immediately.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    What payment methods do you accept?
                  </h3>
                  <p className="text-muted-foreground">
                    We accept all major credit cards, PayPal, and can invoice for annual
                    Team plans.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    Is there a free trial for paid plans?
                  </h3>
                  <p className="text-muted-foreground">
                    Yes, we offer a 14-day free trial for the Pro plan. No credit card
                    required.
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

export default Pricing;
