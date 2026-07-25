// src/components/FractionPercentBond.jsx
// Fraction↔Percent bond equivalent of the reference's EstimationDiagram.
// Same SVG structure/prop contract/CSS classes, relabelled for
// numerator ÷ denominator × 100 = percent.

export default function FractionPercentBond({ numerator, denominator, percent, missing = 'none', animated = false }) {
  const isMissing = (slot) => missing === slot;
  const display = (val, slot) => isMissing(slot) ? '?' : (slot === 'percent' ? `${val}%` : val);
  const fillFor = (slot) => isMissing(slot) ? '#FFF9C4' : (slot === 'percent' ? '#4A90D9' : '#FF8A50');
  const strokeFor = (slot) => isMissing(slot) ? '#FFB300' : (slot === 'percent' ? '#2E5C8A' : '#E65C00');
  const dashFor = (slot) => isMissing(slot) ? '6 4' : 'none';

  return (
    <svg
      viewBox="0 0 280 230"
      className={`estimation-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Fraction to percent bond: ${numerator} over ${denominator} equals ${percent} percent`}
    >
      {/* Branch lines */}
      <line x1="140" y1="78" x2="75"  y2="152" stroke="#9B8AC4" strokeWidth="3" />
      <line x1="140" y1="78" x2="205" y2="152" stroke="#9B8AC4" strokeWidth="3" />

      {/* Percent — top circle */}
      <circle cx="140" cy="52" r="44" fill={fillFor('percent')} stroke={strokeFor('percent')}
        strokeWidth="3" strokeDasharray={dashFor('percent')} />
      <text x="140" y="59" textAnchor="middle" className="diagram-num">{display(percent, 'percent')}</text>
      <text x="140" y="18" textAnchor="middle" className="diagram-label">Percent</text>

      {/* Numerator — bottom-left */}
      <circle cx="75" cy="178" r="36" fill={fillFor('numerator')} stroke={strokeFor('numerator')}
        strokeWidth="3" strokeDasharray={dashFor('numerator')} />
      <text x="75" y="185" textAnchor="middle" className="diagram-num">{display(numerator, 'numerator')}</text>
      <text x="75" y="224" textAnchor="middle" className="diagram-label">Numerator</text>

      {/* Denominator — bottom-right */}
      <circle cx="205" cy="178" r="36" fill={fillFor('denominator')} stroke={strokeFor('denominator')}
        strokeWidth="3" strokeDasharray={dashFor('denominator')} />
      <text x="205" y="185" textAnchor="middle" className="diagram-num">{display(denominator, 'denominator')}</text>
      <text x="205" y="224" textAnchor="middle" className="diagram-label">Denominator</text>
    </svg>
  );
}
