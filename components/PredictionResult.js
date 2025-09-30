'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Target, Zap, Shield, Users, DollarSign, FileText } from 'lucide-react';

export default function PredictionResult({ prediction }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getRiskLevel = (probability) => {
    if (probability >= 0.8) return { level: 'Critical', color: 'danger', icon: AlertTriangle };
    if (probability >= 0.6) return { level: 'High', color: 'warning', icon: AlertTriangle };
    if (probability >= 0.4) return { level: 'Medium', color: 'warning', icon: Target };
    return { level: 'Low', color: 'success', icon: CheckCircle };
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.9) return 'success';
    if (confidence >= 0.7) return 'warning';
    return 'danger';
  };

  const riskLevel = getRiskLevel(prediction.churn_probability);
  const confidenceColor = getConfidenceColor(prediction.confidence_score);

  return (
    <div className={`space-y-6 animate-fade-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Main Prediction Card */}
      <div className="card-interactive">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 bg-gradient-${riskLevel.color} rounded-xl flex items-center justify-center shadow-medium`}>
              <riskLevel.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Churn Prediction</h3>
              <p className="text-sm text-gray-500">AI-powered analysis result</p>
            </div>
          </div>
          <div className={`badge-${riskLevel.color} text-sm font-semibold px-3 py-1`}>
            {riskLevel.level} Risk
          </div>
        </div>

        {/* Probability Display */}
        <div className="text-center mb-6">
          <div className="relative inline-block">
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center shadow-medium">
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient">
                  {(prediction.churn_probability * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-500">Churn Probability</div>
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center shadow-medium animate-pulse-slow">
              {prediction.predicted_churn === 'Yes' ? (
                <TrendingUp className="w-4 h-4 text-white" />
              ) : (
                <TrendingDown className="w-4 h-4 text-white" />
              )}
            </div>
          </div>
        </div>

        {/* Prediction Details */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="card-glass p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-primary-500" />
              <span className="font-semibold text-gray-700">Prediction</span>
            </div>
            <div className={`text-lg font-bold ${
              prediction.predicted_churn === 'Yes' ? 'text-danger-600' : 'text-success-600'
            }`}>
              {prediction.predicted_churn === 'Yes' ? 'Likely to Churn' : 'Likely to Stay'}
            </div>
          </div>

          <div className="card-glass p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-warning-500" />
              <span className="font-semibold text-gray-700">Confidence</span>
            </div>
            <div className={`text-lg font-bold text-${confidenceColor}-600`}>
              {(prediction.confidence_score * 100).toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Model Accuracy */}
        <div className="bg-gradient-primary rounded-xl p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4" />
            <span className="font-semibold">Model Accuracy</span>
          </div>
          <div className="text-lg font-bold">
            {(prediction.model_accuracy * 100).toFixed(1)}%
          </div>
          <div className="text-sm opacity-90">
            Based on Random Forest algorithm
          </div>
        </div>
      </div>

      {/* Risk Factors */}
      {prediction.risk_factors && prediction.risk_factors.length > 0 && (
        <div className="card-interactive">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-danger rounded-xl flex items-center justify-center shadow-medium">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Risk Factors</h3>
              <p className="text-sm text-gray-500">Key factors contributing to churn risk</p>
            </div>
          </div>
          
          <div className="space-y-3">
            {prediction.risk_factors.map((factor, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-200 hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse-slow"></div>
                <span className="text-sm text-red-700 font-medium">{factor}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {prediction.recommendations && prediction.recommendations.length > 0 && (
        <div className="card-interactive">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-success rounded-xl flex items-center justify-center shadow-medium">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Recommendations</h3>
              <p className="text-sm text-gray-500">Actionable strategies to retain customer</p>
            </div>
          </div>
          
          <div className="space-y-3">
            {prediction.recommendations.map((recommendation, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-200 hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-700 font-medium">{recommendation}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="card-interactive">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid md:grid-cols-4 gap-3">
          <button className="btn-primary btn-animated flex items-center justify-center gap-2 py-3">
            <Users className="w-4 h-4" />
            Contact Customer
          </button>
          <button className="btn-warning btn-animated flex items-center justify-center gap-2 py-3">
            <DollarSign className="w-4 h-4" />
            Offer Discount
          </button>
          <button className="btn-success btn-animated flex items-center justify-center gap-2 py-3">
            <Shield className="w-4 h-4" />
            Upgrade Service
          </button>
          <button 
            className="btn-secondary btn-animated flex items-center justify-center gap-2 py-3"
            onClick={() => {
              // Create CSV content for this prediction
              const headers = ['Field', 'Value'];
              const rows = [
                ['Prediction Date', new Date(prediction.timestamp).toLocaleString()],
                ['Churn Probability', prediction.probability ? prediction.probability.toFixed(4) : 'N/A'],
                ['Prediction', prediction.prediction],
                ['Risk Level', prediction.probability ? getRiskLevel(prediction.probability).level : 'Unknown']
              ];
              
              // Add customer data
              rows.push(['', '']);
              rows.push(['Customer Data', '']);
              if (prediction.customer) {
                Object.entries(prediction.customer).forEach(([key, value]) => {
                  rows.push([key, value]);
                });
              } else {
                rows.push(['No customer data available', '']);
              }
              
              // Add risk factors
              if (prediction.risk_factors && prediction.risk_factors.length > 0) {
                rows.push(['', '']);
                rows.push(['Risk Factors', '']);
                prediction.risk_factors.forEach(factor => {
                  rows.push([factor, '']);
                });
              }
              
              // Add recommendations
              if (prediction.recommendations && prediction.recommendations.length > 0) {
                rows.push(['', '']);
                rows.push(['Recommendations', '']);
                prediction.recommendations.forEach(rec => {
                  rows.push([rec, '']);
                });
              } else {
                rows.push(['', '']);
                rows.push(['Recommendations', '']);
                rows.push(['No recommendations available', '']);
              }
              
              // Convert to CSV
              const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
              
              // Create download link
              const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
              const url = URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.setAttribute('href', url);
              link.setAttribute('download', 'churn_prediction_report.csv');
              link.style.visibility = 'hidden';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
          >
            <FileText className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Timestamp */}
      <div className="text-center text-sm text-gray-500">
        Analysis completed at {new Date(prediction.timestamp).toLocaleString()}
      </div>
    </div>
  );
}