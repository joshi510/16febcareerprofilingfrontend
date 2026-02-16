import React from 'react';
import { motion } from 'framer-motion';

function RIASECDimensionCard({ dimension }) {
  if (!dimension) return null;

  const getDimensionColor = (code) => {
    const colors = {
      R: {
        bg: 'bg-orange-50 dark:bg-orange-900/20',
        border: 'border-orange-200 dark:border-orange-800',
        text: 'text-orange-700 dark:text-orange-300',
        badge: 'bg-orange-500',
        progress: 'bg-orange-500',
        icon: '🔧'
      },
      I: {
        bg: 'bg-blue-50 dark:bg-blue-900/20',
        border: 'border-blue-200 dark:border-blue-800',
        text: 'text-blue-700 dark:text-blue-300',
        badge: 'bg-blue-500',
        progress: 'bg-blue-500',
        icon: '🔬'
      },
      A: {
        bg: 'bg-purple-50 dark:bg-purple-900/20',
        border: 'border-purple-200 dark:border-purple-800',
        text: 'text-purple-700 dark:text-purple-300',
        badge: 'bg-purple-500',
        progress: 'bg-purple-500',
        icon: '🎨'
      },
      S: {
        bg: 'bg-green-50 dark:bg-green-900/20',
        border: 'border-green-200 dark:border-green-800',
        text: 'text-green-700 dark:text-green-300',
        badge: 'bg-green-500',
        progress: 'bg-green-500',
        icon: '👥'
      },
      E: {
        bg: 'bg-red-50 dark:bg-red-900/20',
        border: 'border-red-200 dark:border-red-800',
        text: 'text-red-700 dark:text-red-300',
        badge: 'bg-red-500',
        progress: 'bg-red-500',
        icon: '📢'
      },
      C: {
        bg: 'bg-slate-50 dark:bg-slate-800',
        border: 'border-slate-200 dark:border-slate-700',
        text: 'text-slate-700 dark:text-slate-300',
        badge: 'bg-slate-500',
        progress: 'bg-slate-500',
        icon: '📁'
      }
    };
    return colors[code] || colors.C;
  };

  const getMatchLevelColor = (matchLevel) => {
    if (matchLevel === 'HIGH MATCH') {
      return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700';
    } else if (matchLevel === 'MODERATE MATCH') {
      return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700';
    } else {
      return 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600';
    }
  };

  const colors = getDimensionColor(dimension.code);
  const score = Math.round(dimension.score || 0);
  const matchLevelColor = getMatchLevelColor(dimension.matchLevel);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${colors.bg} ${colors.border} border rounded-xl p-6 mb-6`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{colors.icon}</span>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {dimension.title}
            </h3>
            {dimension.calculationInsight && (
              <p className="text-sm text-slate-600 dark:text-slate-400 italic mt-1">
                Calculation Insight: {dimension.calculationInsight}
              </p>
            )}
          </div>
        </div>
        <div className="text-right">
          <div className={`inline-block px-3 py-1 rounded-lg border text-sm font-semibold ${matchLevelColor}`}>
            {dimension.matchLevel || 'MODERATE MATCH'}
          </div>
        </div>
      </div>

      {/* Tagline and Score */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-slate-700 dark:text-slate-300 font-medium">
            {dimension.tagline || `${dimension.title} tasks.`}
          </p>
          <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {score}%
          </span>
        </div>
        {/* Progress Bar */}
        <div className="relative w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 1, delay: 0.2 }}
            className={`absolute left-0 top-0 h-full ${colors.progress}`}
          />
        </div>
      </div>

      {/* Personalized Analysis */}
      {dimension.personalizedAnalysis && (
        <div className={`${colors.border} border-l-4 pl-4 mb-4`}>
          <h4 className={`text-sm font-bold uppercase mb-2 ${colors.text}`}>
            PERSONALIZED ANALYSIS
          </h4>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            {dimension.personalizedAnalysis}
          </p>
        </div>
      )}

      {/* Core Strengths and Potential Challenges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Core Strengths */}
        {dimension.coreStrengths && dimension.coreStrengths.length > 0 && (
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
              Core Strengths
            </h4>
            <ul className="space-y-1">
              {dimension.coreStrengths.map((strength, index) => (
                <li key={index} className="text-slate-700 dark:text-slate-300 text-sm flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Potential Challenges */}
        {dimension.potentialChallenges && dimension.potentialChallenges.length > 0 && (
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
              Potential Challenges
            </h4>
            <ul className="space-y-1">
              {dimension.potentialChallenges.map((challenge, index) => (
                <li key={index} className="text-slate-700 dark:text-slate-300 text-sm flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Work-Style Preferences */}
      {dimension.workStylePreferences && (
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
            Work-Style Preferences
          </h4>
          <p className="text-slate-700 dark:text-slate-300 text-sm">
            {dimension.workStylePreferences}
          </p>
        </div>
      )}
    </motion.div>
  );
}

export default RIASECDimensionCard;

