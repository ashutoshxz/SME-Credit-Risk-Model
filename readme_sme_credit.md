# Indian SME Credit Risk Rating Model 🇮🇳

A comprehensive web-based credit risk assessment tool specifically designed for Indian Small and Medium Enterprises (MSMEs) built with React. This tool aligns with RBI guidelines and incorporates India-specific metrics like CIBIL scores and GST compliance.

## Overview

This application calculates credit ratings for Indian MSMEs using financial ratios, regulatory compliance metrics, and qualitative factors. It provides ratings from AAA (minimal risk) to D (default risk), similar to CRISIL and CARE rating systems used in India.

## Key Features

✅ **India-Specific Metrics**
- CIBIL/Credit Score integration (300-900 scale)
- GST Compliance Rate tracking
- RBI guideline alignment
- Indian Rupee (₹) based calculations

✅ **Comprehensive Assessment**
- Real-time credit rating calculation
- 10 financial and business parameters
- Interactive tooltips for guidance
- Bilingual support considerations

✅ **Professional Output**
- Detailed financial ratio analysis
- Downloadable assessment reports
- Lending suitability recommendations
- Next steps for improvement

✅ **User-Friendly Interface**
- Responsive design for mobile/desktop
- Indian market context examples
- Clear field explanations
- Visual rating display

## How It Works

### 1. Data Input Phase

Users enter the following information:

**Financial Metrics (from ITR/Balance Sheet):**
- Annual Turnover (₹)
- EBITDA (₹)
- Total Assets (₹)
- Current Assets (₹)
- Current Liabilities (₹)
- Total Debt (₹)
- Net Worth/Owner's Capital (₹)

**Business & Compliance Factors:**
- Business Vintage (years since registration)
- Payment Track Record (%)
- CIBIL/Credit Score (300-900)
- GST Compliance Rate (%)
- Industry Risk Profile

### 2. Calculation Process

#### A. Financial Ratios (Automatic Calculation)

The model calculates five critical ratios:

1. **Profitability Margin** = (EBITDA / Revenue) × 100
   - Measures operating efficiency
   - Benchmark: >15% is good

2. **Current Ratio** = Current Assets / Current Liabilities
   - Measures liquidity
   - Benchmark: >1.5 is healthy

3. **Debt-to-Equity Ratio** = Total Debt / Net Worth
   - Measures leverage
   - Benchmark: <1.0 is preferred

4. **Debt Service Coverage Ratio (DSCR)** = EBITDA / (Total Debt × 12%)
   - Measures ability to service debt
   - Uses 12% interest rate (Indian SME lending average)
   - Benchmark: >1.5 is required by most banks

5. **Return on Assets (ROA)** = (EBITDA / Total Assets) × 100
   - Measures asset efficiency
   - Benchmark: >10% is good

#### B. Scoring System (100 Points Total)

| Factor | Weight | Scoring Criteria |
|--------|--------|------------------|
| Profitability | 15 pts | >20%: 15pts, >15%: 12pts, >10%: 9pts |
| Liquidity | 12 pts | >2.0: 12pts, >1.5: 10pts, >1.0: 7pts |
| Leverage | 15 pts | <0.5: 15pts, <1.0: 12pts, <2.0: 9pts |
| DSCR | 13 pts | >2.5: 13pts, >2.0: 10pts, >1.5: 8pts |
| ROA | 10 pts | >15%: 10pts, >10%: 8pts, >5%: 5pts |
| Business Vintage | 10 pts | >10yrs: 10pts, >5yrs: 8pts, >3yrs: 6pts |
| Payment History | 10 pts | >95%: 10pts, >90%: 8pts, >80%: 5pts |
| CIBIL Score | 10 pts | >750: 10pts, >700: 8pts, >650: 5pts |
| GST Compliance | 5 pts | 100%: 5pts, >90%: 4pts, >80%: 2pts |

#### C. Industry Risk Adjustments

Based on Indian market conditions:

- **Low Risk** (+5 points): FMCG, Pharmaceuticals, IT Services
- **Medium Risk** (0 points): Manufacturing, Retail, Logistics
- **High Risk** (-10 points): Real Estate, Hospitality, Textiles
- **Very High Risk** (-15 points): Startups, Trading, Construction

### 3. Credit Rating Assignment

Final scores are mapped to ratings:

| Score Range | Rating | Risk Level | Lending Status |
|-------------|--------|------------|----------------|
| 85-100 | AAA | Minimal Risk | Prime borrower, lowest rates |
| 75-84 | AA | Very Low Risk | Priority sector eligible |
| 65-74 | A | Low Risk | Standard terms |
| 55-64 | BBB | Moderate Risk | May need collateral |
| 45-54 | BB | Moderate-High | Additional guarantees required |
| 35-44 | B | High Risk | Higher interest rates |
| 25-34 | CCC | Very High Risk | Credit enhancement needed |
| 0-24 | D | Default Risk | Restructuring required |

### 4. Output & Recommendations

The system provides:

- **Credit Rating & Score**: Visual display with risk level
- **Financial Analysis**: All calculated ratios with benchmarks
- **Indian Market Metrics**: CIBIL, GST compliance, vintage
- **Lending Suitability**: Recommendations based on rating
- **Next Steps**: Actionable advice for improvement
- **Downloadable Report**: Comprehensive assessment in text format

## Installation & Setup

### Prerequisites
```bash
# Node.js (v14 or higher)
node --version

# npm (comes with Node.js)
npm --version
```

### Step 1: Clone the Repository
```bash
git clone https://github.com/YOUR-USERNAME/indian-sme-credit-risk-model.git
cd indian-sme-credit-risk-model
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm start
```

The application will open automatically at `http://localhost:3000`

### Step 4: Build for Production
```bash
npm run build
```

## Technology Stack

- **Frontend Framework**: React.js 18+
- **Styling**: Tailwind CSS (utility-first)
- **Icons**: Lucide React
- **Language**: JavaScript (ES6+)
- **Build Tool**: Create React App

## Use Cases

### For Banks & NBFCs
- Quick credit assessment for SME loan applications
- Standardized evaluation criteria
- Risk-based pricing decisions
- Portfolio monitoring

### For MSMEs
- Self-assessment before applying for loans
- Understanding creditworthiness
- Identifying areas for improvement
- Preparation for lender meetings

### For Credit Analysts
- Preliminary screening tool
- Risk categorization
- Due diligence support
- Comparative analysis

### For Financial Advisors
- Client advisory services
- Business health assessment
- Loan readiness evaluation
- Strategic financial planning

### For Educational Institutions
- Teaching credit analysis
- Case study tool
- Practical financial modeling
- Student projects

## Indian Market Context

### RBI Guidelines Alignment
- Follows RBI's priority sector lending norms
- Aligns with MSME classification criteria
- Incorporates prudential norms for SME lending

### Government Scheme Compatibility
- **MUDRA Loans**: Micro Units Development & Refinance Agency
- **CGTMSE**: Credit Guarantee Trust for Micro and Small Enterprises
- **Stand-Up India**: SC/ST & Women entrepreneurship
- **MSME Udyam**: Registration benefits indicator

### Regulatory Compliance
- GST return filing tracking
- ITR documentation references
- TDS, PF, ESI payment considerations
- Statutory compliance scoring

## Model Limitations

⚠️ **Important Disclaimers:**

1. **Indicative Only**: Ratings are preliminary assessments, not final lending decisions
2. **Quantitative Focus**: Does not fully evaluate management quality, market position, or business model
3. **Industry Generalizations**: Risk categories are broad and may not capture niche sector dynamics
4. **Static Analysis**: Based on historical data, doesn't predict future performance
5. **Single Point Assessment**: Credit monitoring requires periodic re-evaluation
6. **Compliance Verification**: User-provided data is not independently verified

**Professional Use**: This tool should be used alongside:
- Detailed cash flow analysis
- Promoter background checks
- Market research
- Legal due diligence
- Site visits and physical verification
- Industry-specific risk assessment

## Sample Data for Testing

Try these realistic Indian MSME scenarios:

**Scenario 1: Manufacturing Company (Good Rating)**
```
Annual Turnover: ₹5,00,00,000
EBITDA: ₹75,00,000
Total Assets: ₹8,00,00,000
Current Assets: ₹2,50,00,000
Current Liabilities: ₹1,50,00,000
Total Debt: ₹3,00,00,000
Net Worth: ₹4,00,00,000
Business Vintage: 8 years
Payment Track Record: 95%
CIBIL Score: 760
GST Compliance: 100%
Industry: Medium Risk
Expected Rating: A or AA
```

**Scenario 2: Retail Business (Moderate Rating)**
```
Annual Turnover: ₹2,00,00,000
EBITDA: ₹20,00,000
Total Assets: ₹3,00,00,000
Current Assets: ₹1,00,00,000
Current Liabilities: ₹80,00,000
Total Debt: ₹1,50,00,000
Net Worth: ₹1,20,00,000
Business Vintage: 4 years
Payment Track Record: 88%
CIBIL Score: 680
GST Compliance: 92%
Industry: Medium Risk
Expected Rating: BBB
```

## Project Structure

```
indian-sme-credit-risk-model/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js              # Main component with credit model
│   ├── App.css             # Minimal styling
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies
├── README.md              # This file
└── .gitignore             # Git ignore rules
```

## Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm run build
# Drag & drop 'build' folder to netlify.com/drop
```

### Option 3: GitHub Pages
```bash
npm install --save-dev gh-pages

# Add to package.json:
"homepage": "https://YOUR-USERNAME.github.io/indian-sme-credit-risk-model",
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

npm run deploy
```

## Contributing

Contributions are welcome! Areas for improvement:

- Additional industry categories
- Regional language support
- Export to PDF format
- Historical data tracking
- Comparison with industry benchmarks
- Integration with GST/CIBIL APIs
- Machine learning enhancements

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Future Enhancements

**Planned Features:**
- PDF report generation
- Multi-user comparison
- Time-series analysis
- API integration with CIBIL/GST
- Regional language support (Hindi, Tamil, etc.)
- Mobile app version
- Cloud storage for reports
- Benchmark comparison tool

## License

MIT License - Free to use and modify for commercial and non-commercial purposes.

Created as a specialized financial analysis tool for the Indian MSME ecosystem.

## Acknowledgments

- RBI Guidelines for SME Lending
- CIBIL Scoring Methodology
- CRISIL/CARE Rating Systems
- Indian Banking Industry Best Practices

---

**Disclaimer**: This tool provides indicative credit ratings based on submitted data. It is designed for preliminary assessment purposes only. Professional credit decisions should incorporate comprehensive due diligence, verification of information, and expert judgment. The creators assume no liability for lending decisions made based on this tool's output.

**Note for Indian MSMEs**: Always ensure your GST compliance is up to date and maintain a good CIBIL score (>700) for better access to credit facilities. Consider registering on the Udyam portal for MSME benefits.