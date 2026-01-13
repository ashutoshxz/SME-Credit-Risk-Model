import React, { useState } from 'react';
import { AlertCircle, TrendingUp, TrendingDown, Minus, Download, Info } from 'lucide-react';

const SMECreditRiskModel = () => {
  const [formData, setFormData] = useState({
    revenue: '',
    ebitda: '',
    totalAssets: '',
    currentAssets: '',
    currentLiabilities: '',
    totalDebt: '',
    equity: '',
    yearsInBusiness: '',
    industryRisk: 'medium',
    paymentHistory: '90',
    cibilScore: '',
    gstCompliance: '100'
  });

  const [result, setResult] = useState(null);
  const [hoveredField, setHoveredField] = useState(null);

  const fieldInfo = {
    revenue: {
      title: "Annual Turnover",
      description: "Total revenue from business operations in the last financial year as per ITR/GST returns. Include all sales and service income before any deductions.",
      example: "Example: ₹50,00,000 (50 Lakhs)"
    },
    ebitda: {
      title: "EBITDA",
      description: "Earnings Before Interest, Taxes, Depreciation, and Amortization. Operating profit before financial charges. Calculate: Revenue - Operating Expenses (excluding interest, taxes, depreciation).",
      example: "Example: ₹7,50,000 (7.5 Lakhs)"
    },
    totalAssets: {
      title: "Total Assets",
      description: "Sum of all assets as per balance sheet: cash, bank balance, inventory, machinery, property, trade receivables, and investments.",
      example: "Example: ₹80,00,000 (80 Lakhs)"
    },
    currentAssets: {
      title: "Current Assets",
      description: "Assets convertible to cash within one year: cash in hand/bank, trade receivables, inventory, and short-term investments.",
      example: "Example: ₹25,00,000 (25 Lakhs)"
    },
    currentLiabilities: {
      title: "Current Liabilities",
      description: "Obligations due within one year: trade payables, short-term loans, outstanding expenses, TDS/GST payable, and current portion of term loans.",
      example: "Example: ₹15,00,000 (15 Lakhs)"
    },
    totalDebt: {
      title: "Total Debt",
      description: "All borrowings including term loans, working capital loans, cash credit/overdraft, MSME loans (MUDRA, CGTMSE, Stand-Up India), and unsecured loans from NBFCs.",
      example: "Example: ₹30,00,000 (30 Lakhs)"
    },
    equity: {
      title: "Net Worth / Owner's Capital",
      description: "Owner's capital or shareholders' equity. Calculate: Total Assets - Total Liabilities. This is your business net worth as per balance sheet.",
      example: "Example: ₹40,00,000 (40 Lakhs)"
    },
    yearsInBusiness: {
      title: "Business Vintage",
      description: "Number of years since company registration (for Pvt Ltd/LLP) or since commencement of business (for proprietorship/partnership). Round to nearest whole year.",
      example: "Example: 5 years"
    },
    paymentHistory: {
      title: "Payment Track Record",
      description: "Percentage of supplier payments, loan EMIs, and statutory dues (GST, TDS, PF, ESI) paid on time in last 12 months. 100% means all payments made on time.",
      example: "Example: 95 (for 95%)"
    },
    cibilScore: {
      title: "CIBIL / Credit Score",
      description: "Business CIBIL score or promoter's personal CIBIL/Experian/Equifax score (300-900). Higher score indicates better creditworthiness. Check at cibil.com or via bank.",
      example: "Example: 750"
    },
    gstCompliance: {
      title: "GST Compliance Rate",
      description: "Percentage of GSTR-3B and GSTR-1 returns filed on time in last 12 months. Critical for credit assessment. Verify on GST portal.",
      example: "Example: 100 (for 100%)"
    },
    industryRisk: {
      title: "Industry Risk Profile",
      description: "Risk level of your business sector in Indian market. Low: FMCG, Pharmaceuticals, IT/Software. Medium: Manufacturing, Retail, Logistics, Auto Components. High: Real Estate, Hospitality, Textiles. Very High: Startups, Commodity Trading, Construction.",
      example: "Select from dropdown"
    }
  };

  const calculateRatios = (data) => {
    const rev = parseFloat(data.revenue) || 0;
    const ebitda = parseFloat(data.ebitda) || 0;
    const totalAssets = parseFloat(data.totalAssets) || 0;
    const currentAssets = parseFloat(data.currentAssets) || 0;
    const currentLiabilities = parseFloat(data.currentLiabilities) || 0;
    const totalDebt = parseFloat(data.totalDebt) || 0;
    const equity = parseFloat(data.equity) || 0;
    const years = parseFloat(data.yearsInBusiness) || 0;
    const paymentHistory = parseFloat(data.paymentHistory) || 0;
    const cibilScore = parseFloat(data.cibilScore) || 0;
    const gstCompliance = parseFloat(data.gstCompliance) || 0;

    // Financial Ratios (Indian lending context)
    const profitabilityRatio = rev > 0 ? (ebitda / rev) * 100 : 0;
    const currentRatio = currentLiabilities > 0 ? currentAssets / currentLiabilities : 0;
    const debtToEquity = equity > 0 ? totalDebt / equity : 0;
    const debtServiceCoverage = totalDebt > 0 ? ebitda / (totalDebt * 0.12) : 0; // 12% average interest rate in India
    const roa = totalAssets > 0 ? (ebitda / totalAssets) * 100 : 0;

    return {
      profitabilityRatio,
      currentRatio,
      debtToEquity,
      debtServiceCoverage,
      roa,
      years,
      paymentHistory,
      cibilScore,
      gstCompliance
    };
  };

  const scoreFinancials = (ratios) => {
    let score = 0;
    let maxScore = 100;

    // Profitability Score (15 points)
    if (ratios.profitabilityRatio >= 20) score += 15;
    else if (ratios.profitabilityRatio >= 15) score += 12;
    else if (ratios.profitabilityRatio >= 10) score += 9;
    else if (ratios.profitabilityRatio >= 5) score += 6;
    else if (ratios.profitabilityRatio >= 0) score += 3;

    // Liquidity Score (12 points)
    if (ratios.currentRatio >= 2.0) score += 12;
    else if (ratios.currentRatio >= 1.5) score += 10;
    else if (ratios.currentRatio >= 1.0) score += 7;
    else if (ratios.currentRatio >= 0.7) score += 4;

    // Leverage Score (15 points)
    if (ratios.debtToEquity <= 0.5) score += 15;
    else if (ratios.debtToEquity <= 1.0) score += 12;
    else if (ratios.debtToEquity <= 2.0) score += 9;
    else if (ratios.debtToEquity <= 3.0) score += 5;

    // Debt Service Coverage (13 points) - Critical for Indian banks
    if (ratios.debtServiceCoverage >= 2.5) score += 13;
    else if (ratios.debtServiceCoverage >= 2.0) score += 10;
    else if (ratios.debtServiceCoverage >= 1.5) score += 8;
    else if (ratios.debtServiceCoverage >= 1.25) score += 5;
    else if (ratios.debtServiceCoverage >= 1.0) score += 3;

    // ROA Score (10 points)
    if (ratios.roa >= 15) score += 10;
    else if (ratios.roa >= 10) score += 8;
    else if (ratios.roa >= 5) score += 5;
    else if (ratios.roa >= 2) score += 3;

    // Business Vintage (10 points) - Very important in India
    if (ratios.years >= 10) score += 10;
    else if (ratios.years >= 5) score += 8;
    else if (ratios.years >= 3) score += 6;
    else if (ratios.years >= 1) score += 4;

    // Payment History (10 points)
    if (ratios.paymentHistory >= 95) score += 10;
    else if (ratios.paymentHistory >= 90) score += 8;
    else if (ratios.paymentHistory >= 80) score += 5;
    else if (ratios.paymentHistory >= 70) score += 3;

    // CIBIL Score (10 points) - Mandatory for Indian lending
    if (ratios.cibilScore >= 750) score += 10;
    else if (ratios.cibilScore >= 700) score += 8;
    else if (ratios.cibilScore >= 650) score += 5;
    else if (ratios.cibilScore >= 600) score += 3;
    else if (ratios.cibilScore >= 550) score += 1;

    // GST Compliance (5 points) - Unique to Indian context
    if (ratios.gstCompliance >= 100) score += 5;
    else if (ratios.gstCompliance >= 90) score += 4;
    else if (ratios.gstCompliance >= 80) score += 2;
    else if (ratios.gstCompliance >= 70) score += 1;

    return { score, maxScore };
  };

  const adjustForQualitative = (baseScore, industryRisk) => {
    const riskAdjustments = {
      'low': 5,
      'medium': 0,
      'high': -10,
      'very-high': -15
    };

    return baseScore + riskAdjustments[industryRisk];
  };

  const getRating = (finalScore) => {
    if (finalScore >= 85) return { rating: 'AAA', risk: 'Minimal Risk', color: 'text-green-700', bg: 'bg-green-100', icon: TrendingUp };
    if (finalScore >= 75) return { rating: 'AA', risk: 'Very Low Risk', color: 'text-green-600', bg: 'bg-green-50', icon: TrendingUp };
    if (finalScore >= 65) return { rating: 'A', risk: 'Low Risk', color: 'text-blue-600', bg: 'bg-blue-50', icon: TrendingUp };
    if (finalScore >= 55) return { rating: 'BBB', risk: 'Moderate Risk', color: 'text-blue-500', bg: 'bg-blue-50', icon: Minus };
    if (finalScore >= 45) return { rating: 'BB', risk: 'Moderate-High Risk', color: 'text-yellow-600', bg: 'bg-yellow-50', icon: Minus };
    if (finalScore >= 35) return { rating: 'B', risk: 'High Risk', color: 'text-orange-600', bg: 'bg-orange-50', icon: TrendingDown };
    if (finalScore >= 25) return { rating: 'CCC', risk: 'Very High Risk', color: 'text-red-600', bg: 'bg-red-50', icon: TrendingDown };
    return { rating: 'D', risk: 'Default Risk', color: 'text-red-800', bg: 'bg-red-100', icon: AlertCircle };
  };

  const handleSubmit = () => {
    const ratios = calculateRatios(formData);
    const { score, maxScore } = scoreFinancials(ratios);
    const adjustedScore = adjustForQualitative(score, formData.industryRisk);
    const finalScore = Math.max(0, Math.min(100, adjustedScore));
    const ratingInfo = getRating(finalScore);

    setResult({
      ratios,
      score,
      adjustedScore: finalScore,
      maxScore,
      ...ratingInfo
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const formatIndianCurrency = (value) => {
    const num = parseFloat(value || 0);
    return num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
  };

  const exportReport = () => {
    const report = `
SME CREDIT RISK ASSESSMENT REPORT - INDIA
================================================================

Company Financial Data (as per ITR/GST Returns):
- Annual Turnover: ₹${formatIndianCurrency(formData.revenue)}
- EBITDA: ₹${formatIndianCurrency(formData.ebitda)}
- Total Assets: ₹${formatIndianCurrency(formData.totalAssets)}
- Total Debt: ₹${formatIndianCurrency(formData.totalDebt)}
- Net Worth: ₹${formatIndianCurrency(formData.equity)}
- Business Vintage: ${formData.yearsInBusiness} years
- CIBIL Score: ${formData.cibilScore}
- GST Compliance: ${formData.gstCompliance}%

Financial Ratios Analysis:
- Profitability Margin: ${result.ratios.profitabilityRatio.toFixed(2)}%
- Current Ratio: ${result.ratios.currentRatio.toFixed(2)}
- Debt-to-Equity Ratio: ${result.ratios.debtToEquity.toFixed(2)}
- Debt Service Coverage Ratio: ${result.ratios.debtServiceCoverage.toFixed(2)}
- Return on Assets (ROA): ${result.ratios.roa.toFixed(2)}%

Credit Assessment:
- Credit Rating: ${result.rating}
- Risk Level: ${result.risk}
- Credit Score: ${result.adjustedScore.toFixed(0)}/100

Report Generated: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

Note: This rating is indicative and based on RBI/CIBIL guidelines for SME lending.
    `;

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `credit_risk_report_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6 border-t-4 border-orange-500">
          <div className="flex items-center gap-3 mb-2">
            <div className="text-3xl">🇮🇳</div>
            <h1 className="text-3xl font-bold text-slate-800">Indian SME Credit Risk Rating Model</h1>
          </div>
          <p className="text-slate-600 mb-6">Comprehensive credit assessment for Indian MSMEs using RBI guidelines and financial ratios</p>

          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-700 border-b pb-2 flex items-center gap-2">
                  <span className="text-orange-600">📊</span> Financial Metrics
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Annual Turnover (₹)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('revenue')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'revenue' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.revenue.title}</div>
                          <div className="mb-2">{fieldInfo.revenue.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.revenue.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="revenue"
                    value={formData.revenue}
                    onChange={handleChange}
                    placeholder="5000000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    EBITDA (₹)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('ebitda')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'ebitda' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.ebitda.title}</div>
                          <div className="mb-2">{fieldInfo.ebitda.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.ebitda.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="ebitda"
                    value={formData.ebitda}
                    onChange={handleChange}
                    placeholder="750000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Total Assets (₹)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('totalAssets')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'totalAssets' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.totalAssets.title}</div>
                          <div className="mb-2">{fieldInfo.totalAssets.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.totalAssets.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="totalAssets"
                    value={formData.totalAssets}
                    onChange={handleChange}
                    placeholder="8000000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Current Assets (₹)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('currentAssets')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'currentAssets' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.currentAssets.title}</div>
                          <div className="mb-2">{fieldInfo.currentAssets.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.currentAssets.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="currentAssets"
                    value={formData.currentAssets}
                    onChange={handleChange}
                    placeholder="2500000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Current Liabilities (₹)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('currentLiabilities')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'currentLiabilities' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.currentLiabilities.title}</div>
                          <div className="mb-2">{fieldInfo.currentLiabilities.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.currentLiabilities.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="currentLiabilities"
                    value={formData.currentLiabilities}
                    onChange={handleChange}
                    placeholder="1500000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-slate-700 border-b pb-2 flex items-center gap-2">
                  <span className="text-green-600">📈</span> Additional Factors
                </h3>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Total Debt (₹)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('totalDebt')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'totalDebt' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.totalDebt.title}</div>
                          <div className="mb-2">{fieldInfo.totalDebt.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.totalDebt.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="totalDebt"
                    value={formData.totalDebt}
                    onChange={handleChange}
                    placeholder="3000000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Net Worth / Owner's Capital (₹)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('equity')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'equity' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.equity.title}</div>
                          <div className="mb-2">{fieldInfo.equity.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.equity.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="equity"
                    value={formData.equity}
                    onChange={handleChange}
                    placeholder="4000000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Business Vintage (Years)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('yearsInBusiness')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'yearsInBusiness' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.yearsInBusiness.title}</div>
                          <div className="mb-2">{fieldInfo.yearsInBusiness.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.yearsInBusiness.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="yearsInBusiness"
                    value={formData.yearsInBusiness}
                    onChange={handleChange}
                    placeholder="5"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Payment Track Record (%)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('paymentHistory')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'paymentHistory' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.paymentHistory.title}</div>
                          <div className="mb-2">{fieldInfo.paymentHistory.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.paymentHistory.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="paymentHistory"
                    value={formData.paymentHistory}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    placeholder="95"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    CIBIL / Credit Score (300-900)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('cibilScore')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'cibilScore' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.cibilScore.title}</div>
                          <div className="mb-2">{fieldInfo.cibilScore.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.cibilScore.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="cibilScore"
                    value={formData.cibilScore}
                    onChange={handleChange}
                    min="300"
                    max="900"
                    placeholder="750"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    GST Compliance Rate (%)
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('gstCompliance')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'gstCompliance' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.gstCompliance.title}</div>
                          <div className="mb-2">{fieldInfo.gstCompliance.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.gstCompliance.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <input
                    type="number"
                    name="gstCompliance"
                    value={formData.gstCompliance}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    placeholder="100"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                    Industry Risk Profile
                    <div 
                      className="relative group"
                      onMouseEnter={() => setHoveredField('industryRisk')}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Info size={16} className="text-blue-500 cursor-help" />
                      {hoveredField === 'industryRisk' && (
                        <div className="absolute left-0 top-6 z-10 w-80 p-4 bg-slate-900 text-white text-sm rounded-lg shadow-xl">
                          <div className="font-semibold mb-2">{fieldInfo.industryRisk.title}</div>
                          <div className="mb-2">{fieldInfo.industryRisk.description}</div>
                          <div className="text-blue-300 italic">{fieldInfo.industryRisk.example}</div>
                        </div>
                      )}
                    </div>
                  </label>
                  <select
                    name="industryRisk"
                    value={formData.industryRisk}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="low">Low Risk (FMCG, Pharma, IT)</option>
                    <option value="medium">Medium Risk (Manufacturing, Retail)</option>
                    <option value="high">High Risk (Real Estate, Hospitality)</option>
                    <option value="very-high">Very High Risk (Startups, Trading)</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all shadow-md"
            >
              Calculate Credit Rating
            </button>
          </div>
        </div>

        {result && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Credit Assessment Results</h2>
              <button
                onClick={exportReport}
                className="flex items-center gap-2 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
              >
                <Download size={18} />
                Export Report
              </button>
            </div>

            <div className={`${result.bg} ${result.color} p-6 rounded-lg mb-6 border-l-4 ${result.rating === 'AAA' || result.rating === 'AA' ? 'border-green-600' : result.rating === 'A' || result.rating === 'BBB' ? 'border-blue-600' : result.rating === 'BB' || result.rating === 'B' ? 'border-yellow-600' : 'border-red-600'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium opacity-75 mb-1">Credit Rating</div>
                  <div className="text-4xl font-bold">{result.rating}</div>
                  <div className="text-lg mt-1">{result.risk}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium opacity-75 mb-1">Credit Score</div>
                  <div className="text-4xl font-bold">{result.adjustedScore.toFixed(0)}</div>
                  <div className="text-lg mt-1">out of 100</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-slate-50 p-5 rounded-lg">
                <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <span className="text-orange-600">📊</span> Financial Ratios Analysis
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Profitability Margin</span>
                    <span className="font-semibold text-slate-800">{result.ratios.profitabilityRatio.toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Current Ratio</span>
                    <span className="font-semibold text-slate-800">{result.ratios.currentRatio.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Debt-to-Equity Ratio</span>
                    <span className="font-semibold text-slate-800">{result.ratios.debtToEquity.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Debt Service Coverage</span>
                    <span className="font-semibold text-slate-800">{result.ratios.debtServiceCoverage.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Return on Assets (ROA)</span>
                    <span className="font-semibold text-slate-800">{result.ratios.roa.toFixed(2)}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-5 rounded-lg">
                <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <span className="text-green-600">✅</span> Indian Market Metrics
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Business Vintage</span>
                    <span className="font-semibold text-slate-800">{result.ratios.years} years</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">CIBIL Score</span>
                    <span className={`font-semibold ${result.ratios.cibilScore >= 750 ? 'text-green-600' : result.ratios.cibilScore >= 650 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {result.ratios.cibilScore || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">GST Compliance</span>
                    <span className={`font-semibold ${result.ratios.gstCompliance >= 100 ? 'text-green-600' : result.ratios.gstCompliance >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {result.ratios.gstCompliance}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Payment Track Record</span>
                    <span className={`font-semibold ${result.ratios.paymentHistory >= 95 ? 'text-green-600' : result.ratios.paymentHistory >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {result.ratios.paymentHistory}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Industry Risk</span>
                    <span className="font-semibold text-slate-800 capitalize">{formData.industryRisk.replace('-', ' ')}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-5 rounded-lg">
                <h3 className="font-semibold text-slate-700 mb-4">Rating Guidelines</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-green-700">AAA-AA:</span>
                    <span className="text-slate-600">Excellent creditworthiness, minimal risk - Prime borrower</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-blue-600">A-BBB:</span>
                    <span className="text-slate-600">Good to adequate creditworthiness - Standard borrower</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-yellow-600">BB-B:</span>
                    <span className="text-slate-600">Speculative, elevated credit risk - Sub-standard</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-red-600">CCC-D:</span>
                    <span className="text-slate-600">High default risk or in default - Doubtful/Loss</span>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 p-5 rounded-lg">
                <h3 className="font-semibold text-slate-700 mb-4">Lending Suitability</h3>
                <div className="space-y-2 text-sm">
                  {result.adjustedScore >= 75 && (
                    <div className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span className="text-slate-600">Eligible for priority sector lending & MSME schemes</span>
                    </div>
                  )}
                  {result.adjustedScore >= 65 && (
                    <div className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span className="text-slate-600">Suitable for term loans & working capital finance</span>
                    </div>
                  )}
                  {result.adjustedScore >= 55 && (
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span className="text-slate-600">May require collateral or additional guarantees</span>
                    </div>
                  )}
                  {result.adjustedScore < 55 && (
                    <div className="flex items-start gap-2">
                      <span className="text-red-600">!</span>
                      <span className="text-slate-600">Higher interest rates or credit enhancement required</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-slate-50 rounded-lg border-l-4 border-orange-500">
              <h4 className="font-semibold text-slate-700 mb-2">Assessment Notes</h4>
              <p className="text-sm text-slate-600">
                This rating is based on quantitative financial metrics aligned with RBI guidelines and qualitative factors including CIBIL score and GST compliance. 
                The model evaluates profitability, liquidity, leverage, debt service capability, business vintage, and regulatory compliance. 
                Final lending decisions should consider additional factors such as promoter background, market position, cash flow patterns, and sector-specific risks. 
                Interest rates typically range from 9-15% p.a. for SME loans based on risk rating.
              </p>
            </div>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <span>📋</span> Suggested Next Steps
              </h4>
              <ul className="text-sm text-slate-600 space-y-1 ml-6 list-disc">
                <li>Maintain GST compliance and timely return filing</li>
                <li>Improve CIBIL score by ensuring timely loan repayments</li>
                <li>Keep debt-to-equity ratio below 2:1 for better creditworthiness</li>
                <li>Explore MUDRA, CGTMSE, or Stand-Up India schemes if eligible</li>
                <li>Consider applying for MSME Udyam registration benefits</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SMECreditRiskModel;