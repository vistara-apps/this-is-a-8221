export const emailCampaigns = [
  {
    id: 1,
    subjectLine: "Your cart is lonely (but we can fix that) 🛒",
    previewImageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    category: "Cart Abandonment",
    industry: "E-commerce",
    outcome: "High Conversion",
    analysisSummary: "Uses emotional appeal with humor, clear CTA, and urgency without being pushy.",
    url: "#",
    createdAt: "2024-01-15",
    tags: ["humor", "emotional", "mobile-optimized"]
  },
  {
    id: 2,
    subjectLine: "Welcome to the family! Here's your exclusive gift 🎁",
    previewImageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
    category: "Welcome",
    industry: "Retail",
    outcome: "High Engagement",
    analysisSummary: "Creates immediate value with welcome gift, builds brand loyalty from day one.",
    url: "#",
    createdAt: "2024-01-14",
    tags: ["welcome", "gift", "personalization"]
  },
  {
    id: 3,
    subjectLine: "We miss you! 30% off to come back",
    previewImageUrl: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=400&h=300&fit=crop",
    category: "Re-engagement",
    industry: "Fashion",
    outcome: "Low Churn",
    analysisSummary: "Direct emotional appeal with clear incentive, simple design increases click-through.",
    url: "#",
    createdAt: "2024-01-13",
    tags: ["discount", "emotional", "simple"]
  },
  {
    id: 4,
    subjectLine: "Black Friday Exclusive: 50% Off Everything",
    previewImageUrl: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=400&h=300&fit=crop",
    category: "Promotional",
    industry: "E-commerce",
    outcome: "High Conversion",
    analysisSummary: "Clear value proposition, urgent timing, bold design with strong visual hierarchy.",
    url: "#",
    createdAt: "2024-01-12",
    tags: ["sale", "urgent", "bold-design"]
  },
  {
    id: 5,
    subjectLine: "Your subscription expires tomorrow",
    previewImageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
    category: "Renewal",
    industry: "SaaS",
    outcome: "High Retention",
    analysisSummary: "Clear urgency without panic, easy renewal process, value reminder.",
    url: "#",
    createdAt: "2024-01-11",
    tags: ["renewal", "urgent", "value-focused"]
  },
  {
    id: 6,
    subjectLine: "🎉 You're invited to our VIP sale!",
    previewImageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
    category: "VIP",
    industry: "Luxury",
    outcome: "High Engagement",
    analysisSummary: "Exclusivity creates FOMO, emoji adds visual appeal, clear invitation tone.",
    url: "#",
    createdAt: "2024-01-10",
    tags: ["vip", "exclusive", "luxury"]
  }
]

export const templates = [
  {
    id: 1,
    name: "Modern Newsletter",
    description: "Clean, minimalist newsletter template perfect for content creators and businesses.",
    previewImageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=500&fit=crop",
    htmlContent: `<div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
      <h1 style="color: #1a365d; margin-bottom: 20px;">Your Newsletter Title</h1>
      <p style="color: #4a5568; line-height: 1.6; margin-bottom: 20px;">Welcome to our latest newsletter! Here's what's new...</p>
      <div style="background: #f7fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="color: #2d3748; margin-bottom: 10px;">Featured Article</h2>
        <p style="color: #4a5568; line-height: 1.6;">Article description goes here...</p>
        <a href="#" style="color: #3182ce; text-decoration: none;">Read More →</a>
      </div>
    </div>`,
    tags: ["newsletter", "clean", "modern"]
  },
  {
    id: 2,
    name: "E-commerce Product",
    description: "Product showcase template with clear CTAs and social proof elements.",
    previewImageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=500&fit=crop",
    htmlContent: `<div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; background: white;">
      <div style="text-align: center; padding: 40px 20px;">
        <h1 style="color: #1a202c; margin-bottom: 20px;">New Product Alert!</h1>
        <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop" style="width: 300px; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;" />
        <h2 style="color: #2d3748;">Premium Headphones</h2>
        <p style="color: #4a5568; font-size: 24px; font-weight: bold; margin: 20px 0;">$199.99</p>
        <a href="#" style="background: #3182ce; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block;">Shop Now</a>
      </div>
    </div>`,
    tags: ["ecommerce", "product", "cta"]
  },
  {
    id: 3,
    name: "Welcome Email",
    description: "Warm welcome template for new subscribers with onboarding elements.",
    previewImageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop",
    htmlContent: `<div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center; padding: 40px 20px;">
        <h1 style="margin-bottom: 20px;">Welcome to Our Community! 🎉</h1>
        <p style="font-size: 18px; opacity: 0.9;">We're thrilled to have you on board!</p>
      </div>
      <div style="padding: 40px 20px;">
        <h2 style="color: #2d3748; margin-bottom: 20px;">Get Started in 3 Easy Steps:</h2>
        <div style="margin-bottom: 20px;">
          <h3 style="color: #3182ce;">1. Complete Your Profile</h3>
          <p style="color: #4a5568;">Tell us about yourself to get personalized recommendations.</p>
        </div>
      </div>
    </div>`,
    tags: ["welcome", "onboarding", "community"]
  }
]

export const industryOptions = [
  "All Industries",
  "E-commerce",
  "SaaS",
  "Fashion",
  "Technology",
  "Healthcare",
  "Finance",
  "Education",
  "Real Estate",
  "Food & Beverage",
  "Travel",
  "Fitness",
  "Beauty",
  "Automotive",
  "Non-profit"
]

export const categoryOptions = [
  "All Categories",
  "Welcome",
  "Promotional",
  "Newsletter",
  "Cart Abandonment",
  "Re-engagement",
  "Renewal",
  "VIP",
  "Product Launch",
  "Event Invitation",
  "Survey",
  "Educational",
  "Holiday",
  "Seasonal"
]

export const outcomeOptions = [
  "All Outcomes",
  "High Conversion",
  "High Engagement",
  "Low Churn",
  "High Retention",
  "Brand Awareness",
  "Lead Generation"
]