export type ProjectCategory =
  | "All"
  | "Data Analytics"
  | "AI & Security"
  | "Web Apps"
  | "Python";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
  /** Add your GitHub repo or live demo URLs here when ready */
  githubUrl?: string;
  demoUrl?: string;
  outcomeNote: string;
}

export interface DashboardPagePreview {
  id: "executive" | "sales" | "customer";
  label: string;
  pageNumber: string;
  purpose: string;
  kpis: { title: string; focus: string; visualType: string }[];
  visuals: { title: string; description: string; layout: string }[];
  slicers: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: "sky" | "emerald" | "violet" | "amber" | "slate";
  items: { name: string; detail?: string }[];
}

export interface SqlSnippet {
  id: string;
  label: string;
  topic: string;
  description: string;
  code: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  scoreLabel: string;
  highlights?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  /** Paste your real certificate URL here to enable the "View certificate" link */
  url?: string;
}

export const RESUME = {
  name: "VADDE UDAY KUMAR",
  displayName: "Vadde Uday Kumar",
  role: "Data Analyst",
  tagline: "SQL, Excel, Power BI, Python",
  location: "Hyderabad, India",
  phone: "+91-9515436531",
  phoneHref: "tel:+919515436531",
  email: "udaykumarvadde582@gmail.com",
  emailHref: "mailto:udaykumarvadde582@gmail.com",
  linkedinDisplay: "linkedin.com/in/udaykumar-vadde",
  linkedinUrl: "https://linkedin.com/in/udaykumar-vadde",
  githubDisplay: "github.com/uday22671",
  githubUrl: "https://github.com/uday22671",
  summary:
    "Computer Science and Engineering graduate seeking a Data Analyst role, with skills in SQL, Microsoft Excel, Power BI and Python (Pandas, NumPy). Built a 3-page Power BI report covering sales, profitability and customer analytics. Able to turn raw data into clear dashboards and reports that support data-driven decisions.",
  availability: "Open to Data Analyst Opportunities",
  heroHighlights: [
    { label: "Graduation", value: "2026", sublabel: "B.Tech CSE · GNITC" },
    { label: "B.Tech CGPA", value: "7.80/10", sublabel: "Computer Science" },
    { label: "Power BI Report", value: "3 Pages", sublabel: "Superstore Analytics" },
    { label: "Certifications", value: "3", sublabel: "SQL · Python · Gemini" },
  ],
  skillGroups: [
    {
      id: "databases",
      title: "Databases",
      subtitle: "SQL querying & analytical transformations",
      accent: "sky",
      items: [
        { name: "SQL Querying", detail: "SELECT, filtering & sorting" },
        { name: "Joins & Aggregations", detail: "INNER, LEFT, GROUP BY, HAVING" },
        { name: "Subqueries", detail: "Nested & correlated logic" },
        { name: "Window Functions", detail: "RANK, ROW_NUMBER, LAG/LEAD" },
      ],
    },
    {
      id: "visualization",
      title: "Data Visualization",
      subtitle: "Interactive BI reporting & KPI storytelling",
      accent: "emerald",
      items: [
        { name: "Power BI", detail: "3-page interactive reports" },
        { name: "DAX", detail: "Calculated measures & KPIs" },
        { name: "Data Modeling", detail: "Clean tables & relationships" },
        { name: "Executive Dashboards", detail: "KPI cards & drill visuals" },
      ],
    },
    {
      id: "spreadsheets",
      title: "Spreadsheets",
      subtitle: "Rapid exploration, pivots & ad-hoc reporting",
      accent: "amber",
      items: [
        { name: "Microsoft Excel", detail: "Structured analysis workbooks" },
        { name: "VLOOKUP & Lookups", detail: "Cross-sheet data matching" },
        { name: "Pivot Tables & Charts", detail: "Multi-dimensional summaries" },
        { name: "Conditional Formatting", detail: "Visual anomaly cues" },
        { name: "Google Sheets", detail: "Collaborative reporting" },
      ],
    },
    {
      id: "programming",
      title: "Programming",
      subtitle: "Data manipulation & scripting workflows",
      accent: "violet",
      items: [
        { name: "Python", detail: "Clean analysis scripts" },
        { name: "Pandas", detail: "DataFrames, cleaning & grouping" },
        { name: "NumPy", detail: "Numerical arrays & operations" },
        { name: "Basic Data Analysis", detail: "Summary stats & exploration" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Workflow",
      subtitle: "Version control & development environment",
      accent: "slate",
      items: [
        { name: "VS Code", detail: "Python, SQL & web authoring" },
        { name: "GitHub", detail: "Repositories & version control" },
      ],
    },
  ] satisfies SkillGroup[],
  superstorePages: [
    {
      id: "executive",
      label: "Executive Overview",
      pageNumber: "Page 01",
      purpose:
        "High-level snapshot designed for quick leadership check-ins across overall sales, profitability, and core performance metrics.",
      kpis: [
        { title: "Sales KPI Card", focus: "Headline sales summary", visualType: "Card" },
        { title: "Profitability KPI Card", focus: "Overall profit view", visualType: "Card" },
        { title: "Customer KPI Card", focus: "Customer base snapshot", visualType: "Card" },
        { title: "Order Overview Card", focus: "Activity tracking slot", visualType: "Card" },
      ],
      visuals: [
        {
          title: "Summary KPI Strip",
          description: "Top-row cards highlighting core sales, profitability, and customer figures at a glance.",
          layout: "4-column metric bar",
        },
        {
          title: "Executive Trend Visual",
          description: "Comparative view structured to track overall business performance across reporting views.",
          layout: "Primary trend panel",
        },
        {
          title: "Category Snapshot",
          description: "Breakdown visual communicating where top contributions come from without clutter.",
          layout: "Compact bar chart",
        },
      ],
      slicers: ["Reporting Period", "Product Category", "Region"],
    },
    {
      id: "sales",
      label: "Sales & Profitability",
      pageNumber: "Page 02",
      purpose:
        "Dedicated deep dive connecting top-line sales performance directly with profitability drivers using structured Power BI visuals and DAX.",
      kpis: [
        { title: "Sales Breakdown", focus: "Revenue contribution view", visualType: "Bar / Column" },
        { title: "Profitability Lens", focus: "Profit vs. sales alignment", visualType: "Comparison" },
        { title: "Variance Context", focus: "Relative performance cues", visualType: "Conditional" },
      ],
      visuals: [
        {
          title: "Sales vs. Profitability Comparison",
          description: "Side-by-side analytical layout distinguishing high-sales lines from strong-margin performers.",
          layout: "Dual analytical chart",
        },
        {
          title: "Segment & Product Breakdown",
          description: "Ranked visual supporting decision-making on which categories need attention.",
          layout: "Horizontal ranked bars",
        },
        {
          title: "Detailed Summary Matrix",
          description: "Clean tabular breakdown formatted with visual cues for fast scanning.",
          layout: "Structured matrix",
        },
      ],
      slicers: ["Category", "Sub-Category", "Segment"],
    },
    {
      id: "customer",
      label: "Customer Analytics",
      pageNumber: "Page 03",
      purpose:
        "Customer-focused report page examining buyer contribution, segment mix, and key customer metrics through interactive KPI cards and visuals.",
      kpis: [
        { title: "Customer Metrics", focus: "Core buyer indicators", visualType: "Card" },
        { title: "Segment Mix", focus: "Grouped customer view", visualType: "Donut / Bar" },
        { title: "Contribution Ranking", focus: "Top customer breakdown", visualType: "Ranked Table" },
      ],
      visuals: [
        {
          title: "Customer Segment Overview",
          description: "Clear visual comparison across customer groups to highlight engagement and contribution.",
          layout: "Segmented chart",
        },
        {
          title: "Top Customer Insights",
          description: "Sorted view showcasing key customer contributors for focused follow-up.",
          layout: "Sortable table",
        },
        {
          title: "Regional Customer Distribution",
          description: "Geographic context complementing the sales and executive views.",
          layout: "Distribution visual",
        },
      ],
      slicers: ["Customer Segment", "Region", "Time Period"],
    },
  ] satisfies DashboardPagePreview[],
  projects: [
    {
      id: "superstore-dashboard",
      title: "Superstore Sales Dashboard",
      subtitle: "Power BI",
      badge: "Featured Analytics",
      category: "Data Analytics",
      featured: true,
      summary:
        "Interactive 3-page Power BI report built on Superstore sales data, transforming raw records into executive-ready dashboards across sales, profitability, and customer analytics.",
      highlights: [
        "Built an interactive 3-page Power BI report on Superstore sales data.",
        "Designed Executive Overview, Sales & Profitability and Customer Analytics pages.",
        "Presented sales, profitability and customer metrics through KPI cards and visuals.",
      ],
      tags: ["Power BI", "DAX", "Data Modeling", "KPI Cards", "Data Visualization"],
      outcomeNote:
        "Structured for clear executive storytelling across three connected report pages with interactive slicers and KPI cards.",
    },
    {
      id: "privacy-homomorphic-encryption",
      title: "Privacy Preservation in Cloud Using Homomorphic Encryption",
      subtitle: "Major Project",
      badge: "Major Project",
      category: "AI & Security",
      summary:
        "Federated learning system combining BFV homomorphic encryption and DREL quantization to protect sensitive data privacy during cloud model sharing.",
      highlights: [
        "Built a federated learning system using BFV homomorphic encryption and DREL quantization to protect data privacy during cloud model sharing.",
        "Performed computations directly on encrypted data, avoiding decryption of sensitive information.",
      ],
      tags: ["Federated Learning", "BFV Encryption", "DREL Quantization", "Cloud Privacy"],
      outcomeNote:
        "Focused on privacy-first computation so cloud-shared models can aggregate updates without exposing raw sensitive records.",
    },
    {
      id: "virtual-classroom",
      title: "Real-Time Virtual Classroom",
      subtitle: "Live Collaboration",
      badge: "Collaborative App",
      category: "Web Apps",
      summary:
        "Live virtual classroom enabling teachers and students to interact, share screens, and collaborate seamlessly in real time.",
      highlights: [
        "Built a live virtual classroom where teachers and students interact, share screens and collaborate in real time.",
      ],
      tags: ["Real-Time Collaboration", "Screen Sharing", "Interactive Classroom"],
      outcomeNote:
        "Designed around smooth teacher-student communication and live classroom participation.",
    },
    {
      id: "image-morphing-python",
      title: "Image Morphing Using Python",
      subtitle: "Mini Project",
      badge: "Mini Project",
      category: "Python",
      summary:
        "Python tool that smoothly blends one image into another for animation sequences and visual effects workflows.",
      highlights: [
        "Created a Python tool that smoothly blends one image into another for animation and visual effects.",
      ],
      tags: ["Python", "Image Processing", "Animation", "Visual Effects"],
      outcomeNote:
        "Demonstrates practical Python scripting for smooth visual transitions and image manipulation.",
    },
  ] satisfies ProjectItem[],
  sqlSnippets: [
    {
      id: "joins",
      label: "Joins & Aggregations",
      topic: "GROUP BY · HAVING",
      description: "Summarizes sales and profit across categories by joining orders and product dimensions.",
      code: `-- Category sales and profitability summary
SELECT
    p.category,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(o.sales)               AS total_sales,
    SUM(o.profit)              AS total_profit
FROM orders AS o
INNER JOIN products AS p
    ON o.product_id = p.product_id
GROUP BY p.category
HAVING SUM(o.sales) > 0
ORDER BY total_profit DESC;`,
    },
    {
      id: "window",
      label: "Window Functions",
      topic: "RANK · OVER (PARTITION BY)",
      description: "Ranks customers within each region by sales contribution without collapsing rows.",
      code: `-- Top customers per region using window functions
SELECT
    region,
    customer_name,
    customer_sales,
    RANK() OVER (
        PARTITION BY region
        ORDER BY customer_sales DESC
    ) AS regional_rank
FROM (
    SELECT
        region,
        customer_name,
        SUM(sales) AS customer_sales
    FROM orders
    GROUP BY region, customer_name
) AS regional_totals
ORDER BY region, regional_rank;`,
    },
    {
      id: "subquery",
      label: "Subqueries",
      topic: "WHERE · AVG()",
      description: "Filters segments performing above the overall average order value using a scalar subquery.",
      code: `-- Orders above the overall average sales value
SELECT
    order_id,
    customer_segment,
    sales,
    profit
FROM orders
WHERE sales > (
    SELECT AVG(sales)
    FROM orders
)
ORDER BY sales DESC;`,
    },
  ] satisfies SqlSnippet[],
  education: [
    {
      degree: "B.Tech, Computer Science and Engineering",
      institution: "Guru Nanak Institutions Technical Campus",
      location: "Hyderabad",
      period: "2026",
      score: "7.80 / 10",
      scoreLabel: "CGPA",
      highlights: "Core focus on Computer Science fundamentals, data analytics workflows, and applied projects.",
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Sri Chaitanya Junior College",
      location: "Khammam",
      period: "2020 – 2022",
      score: "60%",
      scoreLabel: "Score",
    },
    {
      degree: "Secondary School Certificate",
      institution: "New Era High School",
      location: "Telangana",
      period: "2019 – 2020",
      score: "9.7 / 10",
      scoreLabel: "CGPA",
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      id: "sql-cert",
      title: "SQL Skills for Data Beginners",
      issuer: "SQL Certification",
      focus: "Querying, filtering, joins, aggregations, and analytical basics",
      url: "",
    },
    {
      id: "python-cert",
      title: "Python Certificate",
      issuer: "Python Certification",
      focus: "Python fundamentals, data manipulation, and analysis scripts",
      url: "",
    },
    {
      id: "gemini-academy",
      title: "Gemini Academy",
      issuer: "Gemini Academy",
      focus: "AI productivity, structured analysis, and modern digital workflows",
      url: "",
    },
  ] satisfies CertificationItem[],
} as const;
