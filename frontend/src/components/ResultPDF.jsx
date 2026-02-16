import React from 'react';

function ResultPDF({ interpretation, counsellorNote, user, riasecReport }) {
  const styles = {
    container: {
      backgroundColor: '#ffffff',
      color: '#1e293b',
      padding: '50px',
      fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
      fontSize: '13px',
      lineHeight: '1.7',
      maxWidth: '800px',
      margin: '0 auto'
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#ffffff',
      padding: '30px',
      borderRadius: '12px',
      marginBottom: '40px',
      boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#ffffff',
      marginBottom: '20px',
      letterSpacing: '-0.5px'
    },
    subtitle: {
      fontSize: '14px',
      color: '#f1f5f9',
      marginBottom: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    section: {
      marginBottom: '35px',
      pageBreakInside: 'auto',
      breakInside: 'auto'
    },
    sectionTitle: {
      fontSize: '26px',
      fontWeight: 'bold',
      color: '#1e293b',
      marginBottom: '25px',
      paddingBottom: '12px',
      borderBottom: '3px solid #667eea',
      letterSpacing: '-0.3px'
    },
    scoreBox: {
      border: '1px solid #000000',
      padding: '20px',
      marginBottom: '20px',
      backgroundColor: '#ffffff'
    },
    scoreValue: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#000000',
      textAlign: 'center',
      marginBottom: '10px'
    },
    scoreLabel: {
      fontSize: '14px',
      color: '#333333',
      textAlign: 'center'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '20px',
      marginBottom: '20px'
    },
    gridTwo: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
      marginBottom: '20px'
    },
    card: {
      border: 'none',
      borderRadius: '12px',
      padding: '25px',
      backgroundColor: '#f8fafc',
      marginBottom: '20px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
      borderLeft: '4px solid #667eea'
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#1e293b',
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    list: {
      listStyle: 'disc',
      paddingLeft: '20px',
      marginTop: '10px'
    },
    listItem: {
      marginBottom: '8px',
      color: '#000000'
    },
    text: {
      color: '#000000',
      marginBottom: '10px'
    },
    bold: {
      fontWeight: 'bold',
      color: '#000000'
    },
    table: {
      width: '100%',
      borderCollapse: 'separate',
      borderSpacing: '0',
      marginBottom: '20px',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
    },
    tableHeader: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#ffffff',
      padding: '14px',
      textAlign: 'left',
      fontWeight: '600',
      fontSize: '13px',
      letterSpacing: '0.3px'
    },
    tableCell: {
      borderBottom: '1px solid #e2e8f0',
      padding: '14px',
      color: '#334155',
      backgroundColor: '#ffffff'
    },
    noteBox: {
      border: '1px solid #000000',
      padding: '15px',
      backgroundColor: '#ffffff',
      marginTop: '10px'
    },
    disclaimer: {
      border: '1px solid #cccccc',
      padding: '15px',
      backgroundColor: '#f9f9f9',
      marginTop: '20px',
      fontSize: '11px',
      color: '#333333'
    },
    infoTable: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    infoLabel: {
      padding: '8px 12px',
      borderBottom: '1px solid #e5e5e5',
      fontWeight: 'bold',
      color: '#000000',
      verticalAlign: 'top'
    },
    infoValue: {
      padding: '8px 12px',
      borderBottom: '1px solid #e5e5e5',
      color: '#000000'
    }
  };

  return (
    <div id="result-pdf" style={styles.container}>
      {/* Header with Student Info */}
      <div style={styles.header}>
        <h1 style={styles.title}>Career Assessment Report</h1>
        <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          {user?.full_name && (
            <p style={styles.subtitle}>
              <span style={{ fontWeight: '600' }}>👤 Student:</span> {user.full_name}
            </p>
          )}
          {user?.email && (
            <p style={styles.subtitle}>
              <span style={{ fontWeight: '600' }}>📧 Email:</span> {user.email}
            </p>
          )}
          <p style={styles.subtitle}>
            <span style={{ fontWeight: '600' }}>📅 Date:</span> {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
          {interpretation?.overall_percentage !== undefined && (
            <p style={styles.subtitle}>
              <span style={{ fontWeight: '600' }}>📊 Score:</span> {interpretation.overall_percentage.toFixed(1)}%
            </p>
          )}
        </div>
      </div>

      {/* Score Summary */}
      {interpretation && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>📊 Assessment Score</h2>
          <div style={styles.scoreBox}>
            <div style={styles.scoreValue}>{interpretation.overall_percentage?.toFixed(1) || '0.0'}%</div>
            <div style={styles.scoreLabel}>Overall Performance</div>
          </div>
        </div>
      )}

      {/* RIASEC Profile Section */}
      {riasecReport && riasecReport.riasecProfile && (
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>🎯 Your RIASEC Career Profile</h2>
        
        {/* Decision Risk */}
        {riasecReport.riasecProfile.decisionRisk && (
          <div style={{
            ...styles.card,
            background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
            borderLeft: '4px solid #0ea5e9'
          }}>
            <h3 style={styles.cardTitle}>
              <span style={{ fontSize: '20px' }}>⚖️</span> Decision Risk Assessment
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <p style={{ ...styles.text, marginBottom: '5px', color: '#64748b', fontSize: '12px' }}>Risk Level</p>
                <p style={{ ...styles.text, fontSize: '18px', fontWeight: 'bold', color: '#0ea5e9' }}>
                  {riasecReport.riasecProfile.decisionRisk.level}
                </p>
              </div>
              <div>
                <p style={{ ...styles.text, marginBottom: '5px', color: '#64748b', fontSize: '12px' }}>Stability</p>
                <p style={{ ...styles.text, fontSize: '18px', fontWeight: 'bold', color: '#0ea5e9' }}>
                  {riasecReport.riasecProfile.decisionRisk.stability}
                </p>
              </div>
            </div>
            {riasecReport.riasecProfile.decisionRisk.insight && (
              <p style={{ ...styles.text, fontStyle: 'italic', color: '#475569', padding: '12px', backgroundColor: '#ffffff', borderRadius: '6px' }}>
                {riasecReport.riasecProfile.decisionRisk.insight}
              </p>
            )}
          </div>
        )}

        {/* Top Qualities */}
        {riasecReport.riasecProfile.topQualities && riasecReport.riasecProfile.topQualities.length > 0 && (
          <div style={{
            ...styles.card,
            background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
            borderLeft: '4px solid #f59e0b'
          }}>
            <h3 style={styles.cardTitle}>
              <span style={{ fontSize: '20px' }}>✨</span> Top Qualities
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {riasecReport.riasecProfile.topQualities.map((quality, idx) => (
                <div key={idx} style={{
                  padding: '12px',
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid #fde68a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span style={{ fontSize: '18px' }}>⭐</span>
                  <span style={{ ...styles.text, margin: 0, fontWeight: '500' }}>{quality}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top Traits with Scores */}
        {riasecReport.riasecProfile.topTraits && riasecReport.riasecProfile.topTraits.length > 0 && (
          <div style={{
            ...styles.card,
            background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
            borderLeft: '4px solid #8b5cf6'
          }}>
            <h3 style={styles.cardTitle}>
              <span style={{ fontSize: '20px' }}>🏆</span> Top Traits
            </h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.tableHeader}>Rank</th>
                  <th style={styles.tableHeader}>Trait</th>
                  <th style={styles.tableHeader}>Label</th>
                  <th style={styles.tableHeader}>Score</th>
                </tr>
              </thead>
              <tbody>
                {riasecReport.riasecProfile.topTraits.map((trait, idx) => (
                  <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                    <td style={{ ...styles.tableCell, textAlign: 'center', fontWeight: 'bold', color: '#8b5cf6' }}>
                      #{idx + 1}
                    </td>
                    <td style={{ ...styles.tableCell, fontWeight: 'bold', fontSize: '16px' }}>{trait.code}</td>
                    <td style={styles.tableCell}>{trait.label}</td>
                    <td style={{ ...styles.tableCell, fontWeight: 'bold', color: '#8b5cf6', fontSize: '16px' }}>
                      {trait.score}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* All RIASEC Dimensions with Scores */}
        {riasecReport.dimensions && riasecReport.dimensions.length > 0 && (
          <div style={{
            ...styles.card,
            background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
            borderLeft: '4px solid #22c55e'
          }}>
            <h3 style={styles.cardTitle}>
              <span style={{ fontSize: '20px' }}>📊</span> Complete RIASEC Dimension Scores
            </h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.tableHeader}>Code</th>
                  <th style={styles.tableHeader}>Dimension</th>
                  <th style={styles.tableHeader}>Score</th>
                  <th style={styles.tableHeader}>Match Level</th>
                </tr>
              </thead>
              <tbody>
                {riasecReport.dimensions.map((dimension, idx) => {
                  const getScoreColor = (score) => {
                    if (score >= 75) return '#22c55e';
                    if (score >= 50) return '#f59e0b';
                    return '#ef4444';
                  };
                  return (
                    <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                      <td style={{ ...styles.tableCell, fontWeight: 'bold', fontSize: '16px', color: '#1e293b' }}>
                        {dimension.code}
                      </td>
                      <td style={styles.tableCell}>{dimension.title || dimension.code}</td>
                      <td style={{ ...styles.tableCell, fontWeight: 'bold', color: getScoreColor(dimension.score), fontSize: '16px' }}>
                        {dimension.score}%
                      </td>
                      <td style={styles.tableCell}>
                        <span style={{
                          padding: '4px 12px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          fontWeight: '600',
                          backgroundColor: dimension.matchLevel === 'HIGH MATCH' ? '#dcfce7' : 
                                          dimension.matchLevel === 'MODERATE MATCH' ? '#fef3c7' : '#fee2e2',
                          color: dimension.matchLevel === 'HIGH MATCH' ? '#166534' : 
                                dimension.matchLevel === 'MODERATE MATCH' ? '#92400e' : '#991b1b'
                        }}>
                          {dimension.matchLevel || 'N/A'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Career Pathways */}
        {riasecReport.careerPathways && riasecReport.careerPathways.length > 0 && (
          <div style={{
            ...styles.card,
            background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
            borderLeft: '4px solid #ef4444'
          }}>
            <h3 style={styles.cardTitle}>
              <span style={{ fontSize: '20px' }}>🚀</span> Recommended IT Career Pathways
            </h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.tableHeader}>Course Title</th>
                  <th style={styles.tableHeader}>RIASEC Mix</th>
                  <th style={styles.tableHeader}>Professional Persona</th>
                </tr>
              </thead>
              <tbody>
                {riasecReport.careerPathways.map((pathway, idx) => (
                  <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                    <td style={{ ...styles.tableCell, fontWeight: '600', color: '#1e293b' }}>
                      {pathway.courseTitle}
                    </td>
                    <td style={styles.tableCell}>
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        backgroundColor: '#f1f5f9',
                        fontFamily: 'monospace',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {pathway.riasecMix}
                      </span>
                    </td>
                    <td style={{ ...styles.tableCell, fontStyle: 'italic', color: '#64748b' }}>
                      {pathway.professionalPersona}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      )}

      {/* Counsellor Notes */}
      {counsellorNote && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>💬 Counsellor's Expert Notes</h2>
          <div style={{
            ...styles.card,
            background: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)',
            borderLeft: '4px solid #9333ea'
          }}>
            <div style={{ marginBottom: '10px', fontSize: '12px', color: '#64748b' }}>
              By {counsellorNote.counsellor_name || 'Counsellor'} • {new Date(counsellorNote.created_at || new Date()).toLocaleDateString()}
            </div>
            <p style={{ ...styles.text, whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
              {counsellorNote.notes}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResultPDF;

