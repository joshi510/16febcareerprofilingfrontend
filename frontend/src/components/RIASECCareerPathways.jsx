import React from 'react';
import { motion } from 'framer-motion';

function RIASECCareerPathways({ careerPathways }) {
  if (!careerPathways || !Array.isArray(careerPathways) || careerPathways.length === 0) {
    return null;
  }

  const getRIASECColor = (code) => {
    const colors = {
      R: { bg: 'bg-orange-500', text: 'text-white' },
      I: { bg: 'bg-blue-500', text: 'text-white' },
      A: { bg: 'bg-purple-500', text: 'text-white' },
      S: { bg: 'bg-green-500', text: 'text-white' },
      E: { bg: 'bg-red-500', text: 'text-white' },
      C: { bg: 'bg-slate-500', text: 'text-white' }
    };
    return colors[code] || colors.C;
  };

  const parseRIASECMix = (mix) => {
    if (!mix) return [];
    return mix.split('-').map(code => code.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
    >
      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6">
        Potential Career Pathways
      </h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                COURSE TITLE
              </th>
              <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                RIASEC MIX
              </th>
              <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                PROFESSIONAL PERSONA
              </th>
              <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                CORE TASKS & FOCUS
              </th>
            </tr>
          </thead>
          <tbody>
            {careerPathways.map((pathway, index) => {
              const riasecCodes = parseRIASECMix(pathway.riasecMix);
              return (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {pathway.courseTitle}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {riasecCodes.map((code, idx) => {
                        const color = getRIASECColor(code);
                        return (
                          <span
                            key={idx}
                            className={`${color.bg} ${color.text} w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold`}
                          >
                            {code}
                          </span>
                        );
                      })}
                      {pathway.riasecMix && (
                        <span className="text-sm text-slate-600 dark:text-slate-400 ml-2">
                          {pathway.riasecMix}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      {pathway.professionalPersona}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-slate-700 dark:text-slate-300 text-sm">
                      {pathway.coreTasksFocus}
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default RIASECCareerPathways;

