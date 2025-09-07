import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  MapPin, 
  Clock,
  Users,
  Target,
  Power,
  Eye,
  BarChart3,
  Activity,
  CheckCircle
} from 'lucide-react';

interface PredictionData {
  type: 'weather' | 'crowd' | 'crime' | 'medical';
  location: string;
  probability: number;
  timeframe: string;
  recommendations: string[];
  affectedTourists: number;
}

interface AnomalyPattern {
  pattern: string;
  frequency: number;
  severity: 'low' | 'medium' | 'high';
  locations: string[];
  trend: 'increasing' | 'decreasing' | 'stable';
}

export function AIInsights() {
  const [predictions] = useState<PredictionData[]>([
    {
      type: 'weather',
      location: 'Cherrapunji',
      probability: 0.87,
      timeframe: 'Next 6 hours',
      recommendations: ['Alert tourists in area', 'Recommend indoor activities', 'Prepare emergency shelters'],
      affectedTourists: 23
    },
    {
      type: 'crowd',
      location: 'Kaziranga National Park',
      probability: 0.72,
      timeframe: 'Weekend (2-3 days)',
      recommendations: ['Suggest alternative timing', 'Increase patrol presence', 'Open additional entry points'],
      affectedTourists: 156
    },
    {
      type: 'crime',
      location: 'Shillong Market Area',
      probability: 0.45,
      timeframe: 'Evening hours',
      recommendations: ['Increase police patrol', 'Tourist awareness campaign', 'Improve lighting'],
      affectedTourists: 34
    }
  ]);

  const [anomalyPatterns] = useState<AnomalyPattern[]>([
    {
      pattern: 'Route Deviation',
      frequency: 12,
      severity: 'medium',
      locations: ['Tawang', 'Cherrapunji'],
      trend: 'increasing'
    },
    {
      pattern: 'Communication Loss',
      frequency: 8,
      severity: 'high',
      locations: ['Remote forest areas', 'Mountain trails'],
      trend: 'stable'
    },
    {
      pattern: 'Extended Stays',
      frequency: 15,
      severity: 'low',
      locations: ['Tourist attractions', 'Hotels'],
      trend: 'decreasing'
    }
  ]);

  const [aiMetrics, setAiMetrics] = useState({
    accuracy: 94.3,
    responseTime: 2.1,
    falsePositiveRate: 6.8,
    predictionsToday: 47,
    accuratePredictions: 43
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAiMetrics(prev => ({
        ...prev,
        accuracy: Math.max(90, Math.min(98, prev.accuracy + (Math.random() - 0.5) * 2)),
        responseTime: Math.max(1, Math.min(4, prev.responseTime + (Math.random() - 0.5) * 0.5)),
        falsePositiveRate: Math.max(2, Math.min(12, prev.falsePositiveRate + (Math.random() - 0.5) * 2)),
        predictionsToday: prev.predictionsToday + (Math.random() < 0.3 ? 1 : 0)
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getPredictionColor = (type: string) => {
    switch (type) {
      case 'weather': return 'text-blue-600 bg-blue-100';
      case 'crowd': return 'text-purple-600 bg-purple-100';
      case 'crime': return 'text-red-600 bg-red-100';
      case 'medical': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-amber-600 bg-amber-100';
      case 'low': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="h-4 w-4 text-red-600" />;
      case 'decreasing': return <TrendingUp className="h-4 w-4 text-green-600 rotate-180" />;
      case 'stable': return <Activity className="h-4 w-4 text-blue-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Insights & Analytics</h1>
          <p className="text-gray-600">Machine learning powered predictions and pattern analysis</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Brain className="h-4 w-4" />
            <span>AI Engine Active</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* AI Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900">Model Accuracy</h3>
            <Target className="h-5 w-5 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-green-600 mb-1">
            {aiMetrics.accuracy.toFixed(1)}%
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${aiMetrics.accuracy}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900">Response Time</h3>
            <Clock className="h-5 w-5 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {aiMetrics.responseTime.toFixed(1)}s
          </div>
          <div className="text-sm text-gray-600">Average detection time</div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900">False Positives</h3>
            <AlertTriangle className="h-5 w-5 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-amber-600 mb-1">
            {aiMetrics.falsePositiveRate.toFixed(1)}%
          </div>
          <div className="text-sm text-gray-600">Last 24 hours</div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900">Predictions Today</h3>
            <Power className="h-5 w-5 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-600 mb-1">
            {aiMetrics.predictionsToday}
          </div>
          <div className="text-sm text-gray-600">{aiMetrics.accuratePredictions} accurate</div>
        </div>
      </div>

      {/* Predictive Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Predictive Alerts</h3>
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4 text-gray-600" />
                <span className="text-sm text-gray-600">AI Predictions</span>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {predictions.map((prediction, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${getPredictionColor(prediction.type)}`}>
                        {prediction.type === 'weather' && <AlertTriangle className="h-4 w-4" />}
                        {prediction.type === 'crowd' && <Users className="h-4 w-4" />}
                        {prediction.type === 'crime' && <AlertTriangle className="h-4 w-4" />}
                        {prediction.type === 'medical' && <Activity className="h-4 w-4" />}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 capitalize">{prediction.type} Risk</h4>
                        <p className="text-sm text-gray-600">{prediction.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">
                        {Math.round(prediction.probability * 100)}%
                      </div>
                      <div className="text-xs text-gray-600">{prediction.timeframe}</div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          prediction.probability > 0.7 ? 'bg-red-500' :
                          prediction.probability > 0.5 ? 'bg-amber-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${prediction.probability * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-2">
                    <strong>Affected Tourists:</strong> {prediction.affectedTourists}
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-700">Recommendations:</p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {prediction.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex items-center space-x-1">
                          <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pattern Analysis */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Anomaly Patterns</h3>
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4 text-gray-600" />
                <span className="text-sm text-gray-600">Pattern Analysis</span>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {anomalyPatterns.map((pattern, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">{pattern.pattern}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(pattern.severity)}`}>
                        {pattern.severity.toUpperCase()}
                      </span>
                      {getTrendIcon(pattern.trend)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-gray-600">Frequency (this week)</p>
                      <p className="text-lg font-bold text-gray-900">{pattern.frequency}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Trend</p>
                      <p className="text-sm font-medium capitalize text-gray-700">{pattern.trend}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 mb-1">Common Locations:</p>
                    <div className="flex flex-wrap gap-1">
                      {pattern.locations.map((location, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {location}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Model Performance */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Model Performance Analytics</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <Brain className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Anomaly Detection</h4>
              <p className="text-sm text-gray-600 mb-2">Real-time behavior analysis</p>
              <div className="text-2xl font-bold text-blue-600">97.3%</div>
              <div className="text-sm text-gray-500">Accuracy rate</div>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Risk Prediction</h4>
              <p className="text-sm text-gray-600 mb-2">Proactive threat assessment</p>
              <div className="text-2xl font-bold text-green-600">89.7%</div>
              <div className="text-sm text-gray-500">Prediction accuracy</div>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Alert Validation</h4>
              <p className="text-sm text-gray-600 mb-2">Human-verified outcomes</p>
              <div className="text-2xl font-bold text-purple-600">91.4%</div>
              <div className="text-sm text-gray-500">Validation rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Processing Status */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Real-time Processing Status</h3>
            <div className="flex items-center space-x-2 text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">All Systems Operational</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Data Ingestion</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <p className="text-xs text-gray-500 mt-1">1,247 tourists tracked</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Pattern Analysis</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <p className="text-xs text-gray-500 mt-1">Real-time processing</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Alert Generation</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <p className="text-xs text-gray-500 mt-1">12 active alerts</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Model Updates</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <p className="text-xs text-gray-500 mt-1">Last: 2 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}